---
description: Use Reflag feature flags in Python applications.
---

# Reflag Python SDK

Typed, server-side Boolean and JSON feature flags.

Remote config is not supported by this SDK. Use multivariate flags for configuration
values instead.

## Installation

Install from PyPI:

```bash
pip install reflag
```

## Support

- Python **3.11+**, including tested Python **3.14**.
- Works with synchronous and async applications, including FastAPI.

## Getting started

Set your server-side secret key:

```bash
export REFLAG_SECRET_KEY="your-server-secret-key"
```

Create **one client per application worker** and reuse it across requests. Initialize
it at startup and close it at shutdown. The `with` block below represents that
application lifetime, not a single request.

```python
from reflag import Client

with Client() as client:
    flags = client.bind(
        {
            "user": {"id": "user-123"},
            "company": {"id": "company-123"},
        }
    )

    # Boolean flag, with False as the fallback.
    enabled = flags.get_flag("my-flag")

    # JSON flag, with an object as the fallback.
    settings = flags.get_flag("settings", default={"theme": "light"})
```

Use `client.bind(...)` for each request's user/company context; it reuses the
underlying client.

Initialization loads flag definitions. Subsequent flag reads are local and in-memory.

### Async applications

Use `AsyncClient` with `async with` in your application's lifespan. Flag reads remain
synchronous: call `flags.get_flag(...)` without `await`. See the [FastAPI example](#fastapi)
for a complete web application.

### Telemetry

Context and flag-check telemetry is enabled by default. To disable it for a bound
context, use `client.bind(context, telemetry=False)`.

Keep your secret key on the server, never in browser code.

## FastAPI

Install the SDK and web server, then set your server-side secret key:

```bash
pip install reflag fastapi uvicorn
export REFLAG_SECRET_KEY="your-server-secret-key"
```

Create `app.py`:

```python
from collections.abc import AsyncIterator
from contextlib import asynccontextmanager

from fastapi import FastAPI, Request

from reflag import AsyncClient


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncIterator[None]:
    # One shared client per worker, initialized at startup and closed at shutdown.
    async with AsyncClient() as client:
        app.state.reflag = client
        yield


app = FastAPI(lifespan=lifespan)


@app.get("/companies/{company_id}/dashboard")
async def dashboard(company_id: str, request: Request) -> dict[str, object]:
    client: AsyncClient = request.app.state.reflag
    flags = client.bind({"company": {"id": company_id}})

    # Boolean flag; defaults to False.
    enabled = flags.get_flag("new-dashboard")

    # JSON flag with an object fallback.
    settings = flags.get_flag("dashboard-settings", default={"theme": "light"})

    return {
        "dashboard": "new" if enabled else "classic",
        "settings": settings,
    }
```

The shared client keeps flag definitions up to date. Flag reads are local and
synchronous, so `get_flag()` does not need `await`.
