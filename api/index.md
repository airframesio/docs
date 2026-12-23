---
sidebar_position: 1
---

# API overview

Every request needs an Airframes API key. [Create one](https://app.airframes.io/user/settings/api-keys) (**Read-only** is enough to read data), keep it in an environment variable named `AIRFRAMES_API_KEY`, then try this request. It gets up to three recent messages with the label `H1`.

```bash
curl -fsS -H "X-API-Key: $AIRFRAMES_API_KEY" \
  'https://api.airframes.io/v1/messages?labels=H1&limit=3'
```

Expect a JSON array. An empty array means there were no matches in the window. Try removing `labels=H1&` to see messages of any label. To check your remaining quota, add `-i` to the command.

<div className="af-cards">
  <a className="af-card" href="/api/examples"><strong>Common API tasks</strong><span>Page through messages, search the archive or draw a flight track.</span></a>
  <a className="af-card" href="/api/changes"><strong>What's changed</strong><span>Check an existing integration and explore new endpoints.</span></a>
  <a className="af-card" href="/api-reference"><strong>Interactive reference</strong><span>Filter operations by tag and try a request.</span></a>
  <a className="af-card" href="/api/openapi.yaml"><strong>OpenAPI specification</strong><span>Download the machine-readable reference for your tools.</span></a>
</div>

## Authentication & Access

Send your [API key](./authentication.md) with every request. Requests without one get `401` with the error `api_key_required`. Your key's plan sets the limits and how far back you can read. Browsing Airframes and feeding receiver data need no key. Check [limits and access](./pricing.md) before scheduling a job.

## Available Endpoints

Use `https://api.airframes.io/v1` as the base URL. The paths below are relative to it. When using the [OpenAPI file](/api/openapi.yaml), its paths already include `/v1`.

| I want to… | Start here |
| --- | --- |
| Read recent messages or search the archive | [Message list and search](./examples.md#search-the-archive), `/messages/search/fields` |
| Plot an aircraft's track or paint scheme | [Flight detail and positions](./examples.md#draw-a-flight-track), `/airframes`, `/airlines` |
| Look up airports, navigation and ground services | `/airports`, [FBO directory](./changes.md#find-ground-services), `/fixes`, `/airways`, `/route-plans` |
| Find a radio channel or a transmission | [ATC channel metadata](./changes.md#resolve-atc-channels), `/atc/facilities`, `/atc/transmissions` |
| Show community content | [Hangars, moments and link previews](./changes.md#browse-hangars) |
| Follow stations and network activity | `/stations`, `/stations/{id}/activity`, `/stats`, leaderboards and patches |
| Work with decoded reports | `/faults`, `/atis`, `/clearances`, `/weather-observations` |
| Explore other domains | Filter the [reference](/api-reference) for Marine, Sonde, Military or Space |
| Receive updates without polling | [Station feeds](./realtime.md) or [streaming subscriptions](./streaming.md) |

## Conventions

- Use ISO 8601 timestamps with a timezone, such as UTC (`Z`). For message searches the archive clock determines which records match.
- Follow each operation's pagination rules. A message list uses `before_id`, a hangar list uses `offset` and moments return a `next` object.
- Check the status before parsing. Most responses use JSON. Card endpoints return PNG images, and a conditional request with `If-None-Match` can return `304` with no body when an ETag is available.
- Keep the `X-Request-ID` response header for [support](./contact.md). See [handling errors and rate limits](./authentication.md#rate-limit-headers) for retry guidance.
