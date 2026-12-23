---
description: Use Reflag feature flags in .NET applications.
---

# Reflag .NET SDK

.NET server SDK for [Reflag](https://reflag.com).

## Installation

Install the `Reflag.RuntimeSDK` package:

```bash
dotnet add package Reflag.RuntimeSDK
```

Or add the package reference directly:

```xml
<ItemGroup>
  <PackageReference Include="Reflag.RuntimeSDK" Version="0.5.0" />
</ItemGroup>
```

## Basic usage

Set `REFLAG_SECRET_KEY` in your environment, then create one long-lived `ReflagClient`, initialize it once, and reuse it for flag evaluation and tracking.

```bash
export REFLAG_SECRET_KEY=your-secret-key
```

```csharp
using Reflag;

await using var client = new ReflagClient();
await client.InitializeAsync();

var context = new
{
    User = new
    {
        Id = "user-123",
        Email = "ada@example.com",
    },
    Company = new
    {
        Id = "company-456",
        Name = "Acme",
        Plan = "enterprise",
    },
    Other = new
    {
        Device = "Desktop",
    },
};

var enabled = client.GetFlag("new-dashboard", context);

if (enabled)
{
    // flag-gated code
}
```

Flag reads and `BindClient(...)` accept a typed `ReflagContext`, an anonymous object, or nested dictionaries. Well-known fields like `Id`, `Name`, `Email`, and `Avatar` are mapped directly; additional fields become attributes. `ReflagContext.From(...)` does the same conversion if you need a `ReflagContext`.

If you evaluate multiple flags for the same context, for example in middleware or request-scoped helpers, bind that context once and reuse the bound client:

```csharp
var bound = client.BindClient(context);

var newDashboardEnabled = bound.GetFlag("new-dashboard");
var betaSearchEnabled = bound.GetFlag("beta-search");
```

In ASP.NET Core apps, prefer `AddReflag(...)` so initialization and shutdown flushing happen through the host lifecycle:

```csharp
using Reflag;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddReflag(new ReflagClientOptions());
```

## Multivariate flags

Pass a default value to `GetFlag(...)` to read a multivariate flag as a string, number or .NET type:

```csharp
var model = client.GetFlag("model", context, new ModelConfig("small", 1000));
var theme = client.GetFlag("theme", context, "light");
var limit = client.GetFlag("upload-limit-mb", context, 10);

// Arbitrary JSON: JsonElement, JsonNode or object.
var raw = client.GetFlag<JsonNode?>("model", context, null);

// Bound clients support the same reads.
var boundModel = client.BindClient(context).GetFlag("model", new ModelConfig("small", 1000));

public sealed record ModelConfig(string Name, int MaxTokens);
```

The default is used when no value is available or its type does not match. Type mismatches log a warning. JSON `null` is returned for `JsonElement`, `JsonNode` and `object`; other types get the default.

`GetFlags(context)` returns every flag's JSON value (`null` when no value is available) and registers a check for each one.

## High performance flag targeting

`InitializeAsync()` fetches the current flag definitions from Reflag.
After that, `GetFlag(...)`, `GetFlags(...)` and `GetFlagsForBootstrap(...)` evaluate flags locally against the in-memory cached definitions, so ordinary flag reads do not need a network round trip after initialization completes.

The SDK keeps definitions fresh in the background using push sync by default. You can switch to polling mode instead.
It also batches tracking-related events and applies internal dedupe/rate limiting to optimize tracking traffic.

### Array-valued context

Context attributes can contain native arrays, for example:

```csharp
var context = ReflagContext.From(new
{
    User = new { Id = "user-123", Roles = new[] { "admin", "editor" } },
});
```

For array fields:

- `ANY_OF` / `NOT_ANY_OF` test intersection with the comparison values.
- `CONTAINS` / `NOT_CONTAINS` test exact, case-sensitive element membership.
- `IS` matches exactly one matching element; `IS_NOT` is its inverse.
- `SET` means non-empty; `NOT_SET` means empty.

Primitive elements are normalized to strings (null becomes `""`); composite elements are JSON-encoded. JSON-looking strings remain scalar strings. Scalar operator behavior is unchanged.

Numeric, date, boolean, percentage-rollout, and percentage-distribution operators do not support arrays.

### Failed evaluations

If a targeting rule can't be evaluated, for example because a required context field is missing or has the wrong type, the SDK treats that rule as not matching, logs a warning, and reports the failure to Reflag. You can view failed evaluations in the Reflag app.

## Fallback provider

`FlagsFallbackProvider` is a reliability feature for startup fallback and outage recovery.
It lets the SDK save the last successfully fetched flag definitions to durable storage, so a future process can still initialize if Reflag is temporarily unavailable during startup.

If you do not configure a fallback provider, the SDK still uses live definitions and keeps the latest successful copy in memory for the lifetime of the process. A fallback provider only adds durable storage for that snapshot.

Reflag remains the source of truth. In the normal case, the SDK fetches live definitions and then saves an updated snapshot through the fallback provider. The fallback copy is only used when that initial live fetch is unavailable.

Built-in providers:

- `ReflagFallbackProviders.Static(...)`
- `ReflagFallbackProviders.File(...)`

Providers that need a storage SDK ship as separate packages, so `Reflag.RuntimeSDK` itself does not depend on any of them. Install the package for the store you use, for example `dotnet add package Reflag.RuntimeSDK.Redis`:

| Package | Provider | Storage SDK |
| --- | --- | --- |
| `Reflag.RuntimeSDK.AzureBlob` | `AzureBlobFallbackProvider.Create(...)` | `Azure.Storage.Blobs` |
| `Reflag.RuntimeSDK.Redis` | `RedisFallbackProvider.Create(...)` | `StackExchange.Redis` |
| `Reflag.RuntimeSDK.S3` | `S3FallbackProvider.Create(...)` | `AWSSDK.S3` |
| `Reflag.RuntimeSDK.Gcs` | `GcsFallbackProvider.Create(...)` | `Google.Cloud.Storage.V1` |

Static fallbacks can contain Boolean or JSON values:

```csharp
var client = new ReflagClient(new ReflagClientOptions
{
    FlagsFallbackProvider = ReflagFallbackProviders.Static(new Dictionary<string, object?>
    {
        ["demo-flag"] = true,
        ["model"] = new { name = "small", maxTokens = 1000 },
    }),
});
```

File fallback example:

```csharp
var client = new ReflagClient(new ReflagClientOptions
{
    FlagsFallbackProvider = ReflagFallbackProviders.File(new FileFallbackProviderOptions
    {
        Directory = Path.Combine(AppContext.BaseDirectory, ".reflag"),
    }),
});
```

Redis fallback example, using the `Reflag.RuntimeSDK.Redis` package:

```csharp
var client = new ReflagClient(new ReflagClientOptions
{
    FlagsFallbackProvider = RedisFallbackProvider.Create(new RedisFallbackProviderOptions
    {
        ConnectionMultiplexer = connectionMultiplexer,
    }),
});
```

The file and Redis providers use `flagStateVersion` to prevent older snapshots from
replacing newer ones. The Redis provider needs `EVAL`, `GET`, and `SET` permissions to
compare and write in one operation.

## Bootstrapping client-side applications

If you are serializing flags into another runtime or handing them off to a client application, use `GetFlagsForBootstrap(...)`.
It returns JSON-serializable flag data together with the context used for evaluation, which bootstrap flows need.
Pass it to a v2 Browser, React, Vue or React Native SDK. Generating bootstrap data does not register flag checks.

```csharp
var bootstrapped = client.GetFlagsForBootstrap(new ReflagContext
{
    User = new ReflagUserContext
    {
        Id = "user-123",
        Name = "Ada",
        Email = "ada@example.com",
    },
    Company = new ReflagCompanyContext
    {
        Id = "company-456",
        Name = "Acme",
    },
    Other = new Dictionary<string, object?>
    {
        ["Device"] = "Desktop",
    },
});

var json = System.Text.Json.JsonSerializer.Serialize(bootstrapped);
```

Bound client usage is often a little cleaner:

```csharp
var bound = client.BindClient(new ReflagContext
{
    User = new ReflagUserContext { Id = "user-123" },
    Company = new ReflagCompanyContext { Id = "company-456" },
});

var bootstrapped = bound.GetFlagsForBootstrap();
```

The result includes the full context you pass in, so every user, company and other attribute in it is visible to the client. Bootstrap with a context that contains only what the client may see.

## Configuring

The .NET SDK is configured through:

1. constructor options
2. environment variables

Constructor options take precedence over environment variables.

Supported environment variables today:

- `REFLAG_SECRET_KEY`
- `REFLAG_API_BASE_URL`
- `REFLAG_OFFLINE`
- `REFLAG_FLAGS_ENABLED`
- `REFLAG_FLAGS_DISABLED`

`REFLAG_FLAGS_ENABLED` and `REFLAG_FLAGS_DISABLED` are comma-separated lists.

Example:

```bash
export REFLAG_SECRET_KEY=your-secret-key
export REFLAG_API_BASE_URL=https://front.reflag.com
export REFLAG_FLAGS_ENABLED=demo-flag
export REFLAG_FLAGS_DISABLED=new-dashboard
```

Constructor options:

| Option | Type | Notes | Env var |
| --- | --- | --- | --- |
| `SecretKey` | `string?` | Required unless `Offline == true` | `REFLAG_SECRET_KEY` |
| `ApiBaseUrl` | `Uri?` | Absolute URI | `REFLAG_API_BASE_URL` |
| `Logger` | `ILogger?` | Defaults to the host's `ILoggerFactory` with `AddReflag(...)`, otherwise no logging | - |
| `HttpClient` | `HttpClient?` | Customize the built-in HTTP transport used for requests and push sync | - |
| `FlagsFallbackProvider` | `IFlagsFallbackProvider?` | Ignored in offline mode | - |
| `FetchTimeout` | `TimeSpan?` | Default `10s` | - |
| `FlagsFetchRetries` | `int?` | Default `3` | - |
| `Batch` | `ReflagBatchOptions?` | Max size, interval, shutdown flush | - |
| `FlagOverrides` | `IReadOnlyDictionary<string, bool>?` | Base Boolean overrides | `REFLAG_FLAGS_ENABLED`, `REFLAG_FLAGS_DISABLED` |
| `FlagOverridesFactory` | `Func<ReflagContext, IReadOnlyDictionary<string, bool>>?` | Context-dependent Boolean overrides | - |
| `JsonFlagOverrides` | `IReadOnlyDictionary<string, object?>?` | Base JSON overrides, captured at construction | - |
| `JsonFlagOverridesFactory` | `Func<ReflagContext, IReadOnlyDictionary<string, object?>>?` | Context-dependent JSON overrides | - |
| `Offline` | `bool?` | Disables network I/O | `REFLAG_OFFLINE` |
| `FlagsSyncMode` | `ReflagFlagsSyncMode?` | Default is `Push` | - |
| `FlagsPushUrl` | `Uri?` | Override the push-sync SSE endpoint (`/sse/server`) | - |

Specify at most one of `FlagOverrides`, `FlagOverridesFactory`, `JsonFlagOverrides`, or `JsonFlagOverridesFactory`.

## Overrides and tests

```csharp
await using var client = new ReflagClient(new ReflagClientOptions
{
    Offline = true,
    FlagOverrides = new Dictionary<string, bool> { ["new-editor"] = true },
});
await client.InitializeAsync();

client.SetFlagOverrides(new Dictionary<string, bool> { ["new-dashboard"] = true });

using (client.PushFlagOverrides(context => new Dictionary<string, bool>
{
    ["smart-summaries"] = context.Company?.Id == "qa",
}))
{
    // the pushed layer applies until it is disposed
}

client.ClearFlagOverrides();
```

Multivariate flags take JSON values through `JsonFlagOverrides` or the `Dictionary<string, object?>` overloads:

```csharp
client.SetFlagOverrides(new Dictionary<string, object?>
{
    ["model"] = "quick",
    ["limits"] = new { maxItems = 5 },
});
```

Pushed layers win over base overrides and are removed independently by disposing them. Overrides apply **after evaluation**, so overriding a flag does not change the results of other flags that depend on it. `REFLAG_FLAGS_ENABLED` and `REFLAG_FLAGS_DISABLED` also set base overrides. Offline mode does not fetch, load a fallback provider, or send tracking events. In ASP.NET Core tests, get `ReflagClient` from the test host's services; see `examples/Reflag.MinimalApiExample.Tests/ExampleAppTests.cs`.

## Using with ASP.NET Core

A natural .NET integration is registering the SDK in ASP.NET Core DI and resolving `ReflagClient` in endpoints or services:

```csharp
using Reflag;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddReflag(new ReflagClientOptions
{
    SecretKey = builder.Configuration["REFLAG_SECRET_KEY"],
});

var app = builder.Build();

app.MapGet("/flags/{key}", (string key, ReflagClient reflag) =>
{
    var enabled = reflag.GetFlag(key, new ReflagContext
    {
        User = new ReflagUserContext { Id = "user-123" },
    });

    return Results.Ok(new { key, enabled });
});
```

See also:

- `examples/Reflag.MinimalApiExample/Program.cs`
- `examples/Reflag.MinimalApiExample/ReflagMinimalApiExampleApp.cs`

## Disable tracking

Most applications should leave telemetry enabled.
Disabling it is mainly useful for cases where you are evaluating flags on behalf of another user or company without wanting that activity to be recorded in Reflag, such as support/admin impersonation flows, internal previews, or diagnostic tooling.

Use `ReflagTelemetryOptions` to disable automatic telemetry for a bound client or a specific read call.

```csharp
var bound = client.BindClient(
    new ReflagContext
    {
        User = new ReflagUserContext { Id = "user-123" },
        Company = new ReflagCompanyContext { Id = "company-456" },
    },
    new ReflagTelemetryOptions
    {
        EnableTelemetry = false,
    });

var enabled = bound.GetFlag("new-dashboard");
await bound.TrackAsync("opened-dashboard"); // no-op when telemetry is disabled
```

You can also pass telemetry options directly to `GetFlag(...)` or `GetFlagsForBootstrap(...)`:

```csharp
var enabled = client.GetFlag(
    "new-dashboard",
    new ReflagContext
    {
        User = new ReflagUserContext { Id = "user-123" },
    },
    new ReflagTelemetryOptions
    {
        EnableTelemetry = false,
    });
```

Calling `UpdateUserAsync(...)`, `UpdateCompanyAsync(...)`, or `TrackAsync(...)` directly on the root client still sends data when you call those methods explicitly.

## Flushing

The SDK batches tracking-related events.

You can flush manually:

```csharp
await client.FlushAsync();
```

By default, the SDK also attempts to flush on shutdown:

- `AddReflag(...)` flushes during hosted-service shutdown
- `DisposeAsync()` tries to flush before tearing down the client

The SDK does not intercept termination signals or terminate the process. Applications own shutdown; drain in-flight work and await `FlushAsync()` in custom shutdown hooks when not using the host lifecycle.

This behavior is controlled by `Batch.FlushOnExit`:

```csharp
var client = new ReflagClient(new ReflagClientOptions
{
    SecretKey = Environment.GetEnvironmentVariable("REFLAG_SECRET_KEY"),
    Batch = new ReflagBatchOptions
    {
        FlushOnExit = false,
    },
});
```

## Tracking custom events and setting custom attributes

The SDK supports:

- `UpdateUserAsync(...)`
- `UpdateCompanyAsync(...)`
- `TrackAsync(...)`
- `ReflagBoundClient.TrackAsync(...)`

Example with the root client:

```csharp
await client.UpdateUserAsync("user-123", new ReflagTrackOptions
{
    Attributes = new Dictionary<string, object?>
    {
        ["name"] = "Ada",
        ["plan"] = "pro",
    },
    Active = true,
});

await client.UpdateCompanyAsync("company-456", new ReflagCompanyTrackOptions
{
    UserId = "user-123",
    Attributes = new Dictionary<string, object?>
    {
        ["name"] = "Acme",
        ["tier"] = "enterprise",
    },
    Active = true,
});

await client.TrackAsync("user-123", "checkout-started", new ReflagEventTrackOptions
{
    CompanyId = "company-456",
    Attributes = new Dictionary<string, object?>
    {
        ["cartValue"] = 199,
    },
    Active = true,
});
```

And with a bound client:

```csharp
var bound = client.BindClient(new ReflagContext
{
    User = new ReflagUserContext
    {
        Id = "user-123",
        Name = "Ada",
        Email = "ada@example.com",
    },
    Company = new ReflagCompanyContext
    {
        Id = "company-456",
        Name = "Acme",
    },
});

await bound.TrackAsync("checkout-started", new ReflagEventTrackOptions
{
    Attributes = new Dictionary<string, object?>
    {
        ["cartValue"] = 199,
    },
    Active = true,
});
```

Useful conventional attributes include:

- `name`
- `email`
- `avatar`

Attributes are modeled as `IReadOnlyDictionary<string, object?>` and serialized as JSON, so nested attribute values are supported.

## Managing `Last seen`

Use `Active` to control whether an update or telemetry event should count as activity in Reflag and update `Last seen`.

Examples:

```csharp
await client.UpdateUserAsync("user-123", new ReflagTrackOptions
{
    Attributes = new Dictionary<string, object?>
    {
        ["name"] = "Ada",
    },
    Active = true,
});

await client.UpdateCompanyAsync("company-456", new ReflagCompanyTrackOptions
{
    Attributes = new Dictionary<string, object?>
    {
        ["name"] = "Acme",
    },
    Active = false,
});
```

For automatic context sync triggered by `BindClient(...)`, `GetFlag(...)`, and `GetFlagsForBootstrap(...)`, use `ReflagTelemetryOptions.Active`:

```csharp
var bound = client.BindClient(
    new ReflagContext
    {
        User = new ReflagUserContext { Id = "user-123" },
        Company = new ReflagCompanyContext { Id = "company-456" },
    },
    new ReflagTelemetryOptions
    {
        Active = false,
    });
```

## Remote config

Remote config is not supported by this SDK. Use [multivariate flags](#multivariate-flags) for configuration values instead.

## Upgrading from 0.4.x

The Azure Blob, Redis, S3 and GCS fallback providers moved out of `Reflag.RuntimeSDK` into their own packages, so the core package no longer depends on `Azure.Storage.Blobs`, `StackExchange.Redis`, `AWSSDK.S3` or `Google.Cloud.Storage.V1`. If you use one of them, add its package and change the call. Storage keys and the snapshot format are unchanged.

| Before | After | Package |
| --- | --- | --- |
| `ReflagFallbackProviders.AzureBlob(...)` | `AzureBlobFallbackProvider.Create(...)` | `Reflag.RuntimeSDK.AzureBlob` |
| `ReflagFallbackProviders.Redis(...)` | `RedisFallbackProvider.Create(...)` | `Reflag.RuntimeSDK.Redis` |
| `ReflagFallbackProviders.S3(...)` | `S3FallbackProvider.Create(...)` | `Reflag.RuntimeSDK.S3` |
| `ReflagFallbackProviders.Gcs(...)` | `GcsFallbackProvider.Create(...)` | `Reflag.RuntimeSDK.Gcs` |

The options classes keep their names and properties but now live in the provider assemblies, so recompile applications and libraries that use these providers. If your code used one of the storage SDKs only because `Reflag.RuntimeSDK` brought it in, reference that SDK directly.

## Upgrading from 0.2.x to 0.3.0

- **Definitions:** `GetFlagDefinitions()` now returns a collection with `.Flags` and `.Segments`. Definitions use variants and rules instead of `Targeting`; `FlagTargetingDefinition` and `FlagTargetingRuleDefinition` are removed.
- **Raw results:** `RawReflagFlag.Key` becomes `FlagKey`, and `Value` changes from `bool` to `JsonElement?`. `TargetingVersion` is replaced by `SourceVersionId`; rule results and diagnostics are available in `RuleResults` and `Errors`.
- **Bootstrap:** Upgrade the client SDK that reads the bootstrap data to v2 at the same time as the server.
- **Fallback snapshots:** Snapshots from 0.2.x are ignored. Allow a successful live fetch to populate the new cache before relying on outage startup. Custom providers must preserve complete schema-2 snapshots, including segments.

## License

MIT. See [LICENSE](https://github.com/reflagcom/dotnet-sdk/blob/7b5e9e0bfb02ea8595a65f8fa82d778fdfbb8720/LICENSE).
