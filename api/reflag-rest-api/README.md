---
description: Introduction to Reflag Management API
---

# Management API

## What is the Management API?

The Reflag Management API allows developers to programmatically interact with their Reflag accounts.

Use HTTP requests to create and update flags, manage users and companies, and grant flag access from your backend or back-office tools, in any language.

{% hint style="info" %}
Use the [Runtime API](../public-api/) and runtime SDKs to evaluate flags and track activity. Use the Management API to manage entities and change targeting. Application backends can use both, for example to create a user, grant flag access, and then evaluate that flag.
{% endhint %}

## Authentication

To begin, generate a new [API key](../api-access.md) from your Reflag app settings. An API key is associated with a specific app and is usable across all environments. It comes with designated scopes that define its capabilities.

Pass API keys to the Reflag Management API through the `Authorization` header using the `Bearer` scheme.

## API key permissions

Each key belongs to one app and works across **all its environments, including production**. You can't limit a key to staging. Give each integration its own key and select only the scopes it needs.

| Scope | What it allows |
| --- | --- |
| `read` | Read app data, including flags and targeting. The key creation dialog always includes this scope. |
| `create:flag` | Create flags. If the starting stage enables targeting in production, you also need `write:flag:targeting`. |
| `write:flag` | Edit a flag's `name`, `description`, `ownerUserId`, and `permanent` status. Making a flag temporary can make it eligible for automatic archiving. |
| `write:flag:targeting` | Change targeting, including setting a Boolean flag to everyone or no one and adding or removing specific user or company assignments. Also archive or unarchive flags (`isArchived`), change visibility (`secret`), and change a Boolean flag's stage (`stageId`). |
| `write:entities` | Create, update, and **delete** users and companies. Assigning flags to them requires `write:flag:targeting` separately. |

{% hint style="warning" %}
A key with `write:flag:targeting` can make a server-only flag available to client SDKs by setting `secret` to `false`. It can also archive a flag across all environments. Review existing keys with this scope, even if you only use them for individual assignments.
{% endhint %}

For example, to rename a flag, select `write:flag` and send only `name` to `PATCH /apps/{appId}/flags/{flagId}`. To rename and archive it in one request, select both `write:flag` and `write:flag:targeting`. Every field you send needs its scope, even if the value hasn't changed. If a scope is missing, the API returns `403` and applies none of the changes.

When updating an existing flag:

* To clear an owner, send `ownerUserId: null`, not an empty string.
* Changing `stageId` doesn't apply the stage's targeting rules.
* Neither flag scope allows you to delete flags or edit opt-in settings.

Starter includes `read` and `create:flag`. When Starter limits apply, choose a starting stage with no targeting enabled in any environment. A scope marked **inactive** isn't available on your current plan.

To change a key's scopes, create a replacement, switch your integration to it, then delete the old key.

## Use Cases

This section covers a few simple use cases for the Reflag Management API.

### Toggling Flags

The Management API enables customers to integrate their back-office systems with Reflag's flag targeting. By using our API, you can quickly provide access to specific flags for a company or user directly from your systems.

Enable the existing `new-checkout-flow` flag for an existing `acme-corp` company.
Set `APP_ID`, `ENV_ID`, and `REFLAG_API_KEY` to your app ID, environment ID, and
Management API key:

```sh
curl --fail-with-body \
  --request PATCH \
  "https://app.reflag.com/api/apps/${APP_ID}/envs/${ENV_ID}/companies/acme-corp/flags" \
  --header "Authorization: Bearer ${REFLAG_API_KEY}" \
  --header "Content-Type: application/json" \
  --data '{
    "updates": [
      { "flagKey": "new-checkout-flow", "specificTargetValue": true }
    ],
    "changeDescription": "Enabled new checkout flow for Acme Corp in prod"
  }'
```

For users, send a PATCH request to
`/apps/{appId}/envs/{envId}/users/{userId}/flags` with the same body format.
Set `specificTargetValue` to `null` to remove specific targeting;
other targeting rules may still enable the flag.

### Create a user and immediately enable a flag

Use a synchronous Management API upsert when a new user must be available to a
subsequent targeting request. Runtime tracking ingestion is asynchronous, so
sending a tracking event is not a substitute for awaiting this upsert.

The flag must already exist. Your Management API key needs `write:entities` to
upsert the user and `write:flag:targeting` to enable the flag. See
[Management API Access](../api-access.md#management-api-access).

First, send a PUT request to create or update the user. Once it succeeds, send a
PATCH request to enable the flag. The `&&` below runs the targeting request only
if the upsert succeeds:

```sh
curl --fail-with-body \
  --request PUT \
  "https://app.reflag.com/api/apps/${APP_ID}/envs/${ENV_ID}/users/user-123" \
  --header "Authorization: Bearer ${REFLAG_API_KEY}" \
  --header "Content-Type: application/json" \
  --data '{ "name": "Jane Doe" }' &&
curl --fail-with-body \
  --request PATCH \
  "https://app.reflag.com/api/apps/${APP_ID}/envs/${ENV_ID}/users/user-123/flags" \
  --header "Authorization: Bearer ${REFLAG_API_KEY}" \
  --header "Content-Type: application/json" \
  --data '{
    "updates": [
      { "flagKey": "new-checkout-flow", "specificTargetValue": true }
    ]
  }'
```

A successful PUT response means the user is available to the targeting request;
no delay or polling is needed between these two calls. These are separate
operations: if the targeting request fails, the user remains created.

Flag configuration propagation to runtime SDKs is separate. The PATCH response
includes `flagStateVersion`, the environment version containing the completed
targeting change. It does not mean every SDK has already received that version.

For companies, use the same sequence with
`PUT /apps/{appId}/envs/{envId}/companies/{companyId}` followed by
`PATCH /apps/{appId}/envs/{envId}/companies/{companyId}/flags`.

#### Automating TypeScript Type Generation with Reflag CLI in CI/CD

To automate TypeScript type generation in your CI/CD pipeline, use the Reflag CLI.

1. First, ensure the Reflag CLI is installed and set up in your project.
2. Second, store the API key in the environment (e.g, action secrets within GitHub).

To use the tool in your CI/CD pipeline, simply invoke it as follows:

```sh
# Invoke directly if the environment contains the REFLAG_API_KEY:
npx reflag flags types

# Manually specify the key if not in the environment or using a different name:
npx reflag flags types --api-key ${REFLAG_CI_KEY}
```

## Further Documentation <a href="#install-the-sdk" id="install-the-sdk"></a>

For a comprehensive overview of the available Reflag Management API endpoints, refer to the [API Reference](reflag-api-reference.md) section.
