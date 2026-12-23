---
sidebar_position: 4
---

# Authentication

Every request to the API needs an Airframes API key. Requests without a valid key get `401` (see [requests without a key](#requests-without-a-key)). Browsing Airframes and feeding receiver data need no key.

## Obtaining an API Key

1. Sign in and open [Settings → API Keys](https://app.airframes.io/user/settings/api-keys).
2. Choose **New Key**, name the integration and select **Read-only** for ordinary GET requests.
3. Select **Generate Key**. Copy the value now. It appears only once.
4. Store it in your server's secrets or a local environment variable named `AIRFRAMES_API_KEY`. Keep it out of URLs, public code, browser bundles and support requests.

### Example request

Send one of the following headers over HTTPS with every request. The two commands are alternatives. Both request one live flight, which also tests whether the key is accepted.

```bash
curl -i -H "Authorization: Bearer $AIRFRAMES_API_KEY" \
  'https://api.airframes.io/v1/flights/live?limit=1'
```

```bash
curl -i -H "X-API-Key: $AIRFRAMES_API_KEY" \
  'https://api.airframes.io/v1/flights/live?limit=1'
```

### Choosing a scope

**Full access** permits changes on your account. Keep a separate key for clients that need it. A scoped key generally needs full access for `POST`, `PUT`, `PATCH` and `DELETE` unless the operation declares another scope. `POST /messages/search` and `POST /messages/search/stats` only read data, so a **Read-only** key can use them.

If a key is exposed, revoke it in [API Keys](https://app.airframes.io/user/settings/api-keys), create a replacement and update the client.

## Rate limits

[See the plan table](./pricing.md) for account limits and how far back you can search. Each key on the same account draws from the same minute, hour and day allowances. The few routes that need no key (below) use a per-IP, per-endpoint limit. Some routes have their own limits.

### Rate limit headers

```http
RateLimit-Policy: minute;q=200;w=60, hour;q=5000;w=3600, day;q=50000;w=86400
RateLimit: minute;a=187;w=42, hour;a=4812;w=1242, day;a=38317;w=40242
```

In this example, 187 requests remain in the current minute and it resets in 42 seconds. Check all three windows. A client can run out of daily requests while still having room in the current minute.

| Header | How to read it |
| --- | --- |
| `RateLimit-Policy` | `q` is the quota and `w` is the full window in seconds. |
| `RateLimit` | `a` is the available count and `w` is seconds left until reset. |
| `X-RateLimit-Limit` and `X-RateLimit-Remaining` | Daily quota and balance for a metered API key. Routes called without a key show a minute limit. |
| `X-RateLimit-Reset` | For the API key's daily allowance, a Unix timestamp in seconds. |
| `Retry-After` | On `429`, wait this many seconds before retrying. |

Some responses omit these headers. Avoid relying on a fixed delay. For a polling job, pace requests against the tightest window and add a little random delay when retrying.

```js
function nextDelaySeconds(response) {
  const retry = Number(response.headers.get('Retry-After'));
  let delay = response.status === 429 ? (retry || 60) : 0;
  for (const item of (response.headers.get('RateLimit') || '').split(',')) {
    const left = Number(/;a=(\d+)/.exec(item)?.[1]);
    const seconds = Number(/;w=(\d+)/.exec(item)?.[1]);
    if (left >= 0 && seconds >= 0) {
      delay = Math.max(delay, seconds / Math.max(1, left));
    }
  }
  return Math.ceil(delay);
}
```

## Requests without a key

A request without a valid key gets this response:

```http
HTTP/1.1 401 Unauthorized
WWW-Authenticate: ApiKey realm="api.airframes.io", header="X-API-Key"

{"statusCode":401,"error":"api_key_required","message":"An API key is required. ..."}
```

`error` is `invalid_api_key` when a key was sent but is not valid. These need no key:

- Airframes sites and apps for people browsing them, and receivers, feeders and Airwaves OS devices sending data
- Sign-in, health checks and the API reference
- Link previews and share pictures (`/og/*`, moment cards, patch art)
- The ATC frequency directory (`GET /atc/frequencies`, `GET /atc/facilities`) and fixes and airways

## When a request fails

| HTTP status | What to check |
| --- | --- |
| `400` | Check the parameter name, ID format, window and search expression. |
| `401` | `api_key_required`: send your key in `X-API-Key`. `invalid_api_key`: the key was revoked or mistyped. Other `401`s: the endpoint needs you signed in. |
| `403` | Check the key scope, ownership, plan and requested history. Read the error message before changing credentials. |
| `404` | Confirm the resource is public and the feature is available. |
| `422` on search | Narrow the time range or add a specific filter. |
| `429` | Wait for `Retry-After`. Avoid repeated retries while the same window is exhausted. |

Still stuck? [Send a redacted example](./contact.md) with the response status and `X-Request-ID`.
