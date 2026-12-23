---
sidebar_position: 3
sidebar_label: API changes
---

# API changes

ATC Highlights now supports an optional [staff tag filter](./examples.md#find-reviewed-atc-calls). The server still uses **`/v1`**.

The earlier reference update through release **0.134.5** added **22 operations on 16 paths**, updated four existing operations and removed none.

Start with the migration table if you already have a client. Every path on this page is relative to `https://api.airframes.io/v1`.

## Check an existing client

| Operation | Change to check |
| --- | --- |
| `GET /atc/transmissions/highlights` | Use `tag` to filter by reviewed content. Read `highlight.tags` separately from `highlight.reasons`. Either array can be empty. [ATC example](./examples.md#find-reviewed-atc-calls) |
| `GET /flights/{id}/positions` | Without `hours`, recently heard flights use the last 48 hours. Older flights use their own lifetime. A supplied `hours` counts back from now. In a regenerated SDK, pass a positive integer such as `6` in place of the string `"6"`. The URL stays `?hours=6`. [Track example](./examples.md#draw-a-flight-track) |
| `GET /flights/{id}` | Add `include=positions` for an inline trail or `include=positions,paint` for optional changes in paint along that trail. The default response omits positions. |
| `GET /messages` | Use archive time, preserve the upper bound and page by descending ingestion ID with `before_id`. Check for `403` when the interval exceeds plan history. [Paging example](./examples.md#read-the-next-page) |
| `POST /messages/search` | Check the history window before searching. Send `next_before_id` back as `before_id`. [Search and counts](./examples.md#search-the-archive) |

### Flight and aircraft fields

Live flight data can include `blocked`, `airlineIata`, `paintLabel` and `paintRuns`. Allow missing values. When `blocked` is true, suppress aircraft-specific paint. Use `paintLabel` for the current position only.

Use `paintRuns` with the track in the same response. The live `trail` can carry up to 64 changes, while stored flight `positions` can carry up to 2,048. Both omit the timeline above 2,048 samples.

Flight detail can include `appearance` based on the actual departure time. Lookups at `/airframes/{id}`, `/airframes/tail/{tail}` and `/airframes/icao/{icao}` use the current date. A missing assignment means the paint is unknown. An assignment with `artwork: "unavailable"` still has a label.

### Generated clients

Download the [OpenAPI specification](/api/openapi.yaml) and regenerate in a branch. Some operation names such as `findAll` were shared by multiple resources. The reference now qualifies those names with the HTTP method and route so generated clients can distinguish them. Check generated method names, optional fields and nullable values before updating callers. The HTTP paths stay the same.

## Find ground services

**`GET /airports/{ident}/fbo-directory`** gives a partial directory of fixed-base operators (FBOs). Use the canonical OurAirports identifier.

```bash
curl -fsS 'https://api.airframes.io/v1/airports/KSFO/fbo-directory'
```

- `coverage: "unknown"` with an empty `sites` array leaves the airport's FBO status unknown.
- `coverage: "partial"` means the results include documented sites. Read each site's `services`, `unavailable` and `source` together. An unlisted service is unknown.
- At the evidence review date, both service arrays can be cleared while the site remains listed. Check `source.checked_on` and `source.review_by`. Confirm current availability with the operator.
- An invalid ident can return `400`. A disabled directory returns `404`.

## Resolve ATC channels

**`GET /atc/channel-metadata`** resolves 1–50 comma-separated frequency keys in a single request. Take the keys from `GET /atc/frequencies` in `data[].id`. A frequency in MHz alone is insufficient.

```bash
curl -fsSG 'https://api.airframes.io/v1/atc/channel-metadata' -H "X-API-Key: $AIRFRAMES_API_KEY" \
  --data-urlencode 'ids=airport:KSFO:TWR:120500'
```

Join each entry in `frequencies` to the entry in `facilities` whose `id` equals the frequency's `facilityId`. Unknown or retired keys can be omitted. Match by ID to preserve the caller's channel order. An invalid batch returns `400`.

## Browse hangars

```bash
curl -fsS -H "X-API-Key: $AIRFRAMES_API_KEY" 'https://api.airframes.io/v1/hangars?sort=popular&limit=3'
```

| Operation | Use |
| --- | --- |
| `GET /hangars` | Browse public hangars. Sort by `recent` (default), `popular` or `largest`. Filter by `q` and page using `limit` (default 24, maximum 60) and `offset`. Read `hangars` and `total`. |
| `GET /hangars/{username}` | Use `owner.username` from a list result. Public and unlisted hangars can be opened directly. Private ones are owner-only. Opening someone else's hangar counts a view. An item with `fictional: true` is a custom aircraft. |
| `PUT /hangars/{username}/like` | Like someone else's hangar. No body required. |
| `DELETE /hangars/{username}/like` | Remove your like. Both actions return `liked` and `likes`. |

Both like operations require authentication. Your own hangar returns `400` for these actions. A private or missing hangar can return `404`.

## Work with moments

A moment links a flight, message, event or ATC call to context around a specific time. Browse first. Empty results are valid.

```bash
curl -fsS -H "X-API-Key: $AIRFRAMES_API_KEY" 'https://api.airframes.io/v1/moments?sort=new&limit=5'
```

| Read operation | Use |
| --- | --- |
| `GET /moments` | Read `moments` and `next`. Apply `next.before` as `before` for `sort=new` or `next.page` as `page` for `top` and `trending`. Stop on `null`. Keep filters unchanged. For page-based results, stop at page 50 even if `next` suggests another page. Higher values clamp to 50. |
| `GET /moments/tags` | Find tags with `prefix` and `limit`. The default is 20 and the maximum is 50. Each entry has a tag and a moment count. |
| `GET /moments/lookup` | Pass up to 100 comma-separated `subjects` such as `message:123,flight:456`. Results are keyed by subject. A flight can have a count and a top moment. |
| `GET /moments/{id}` | Read the subject, track, calls, events and messages within 15 minutes either side. This counts a view. Check `transcripts_available`. Hidden or unknown moments can return `404` and removed ones `410`. |
| `GET /moments/{id}/preview` | Retrieve lightweight JSON for a link without counting a view. |
| `GET /moments/{id}/card.png` | Retrieve a 1200 × 630 PNG. |

### Change a moment

These calls change real data. Use an [authenticated client](./authentication.md#choosing-a-scope) and an ID you intend to share. A **subject ID** in `ref` identifies the original record. A **moment ID** in the path comes from the returned moment.

| Write operation | Body and effect |
| --- | --- |
| `POST /moments` | Send `kind` and `ref`. Optional fields include `at` for a flight, `title` (120 characters), `note` (500), `tags` (up to eight) and `source`. Read `created` and `moment`. Repeating an existing subject can like it and add your tags. |
| `PATCH /moments/{id}` | Update your own `title` or `note`. |
| `DELETE /moments/{id}` | Remove a moment you created. |
| `PUT /moments/{id}/like` | Like it. An optional body can include `source`. Liking an ATC call moment also likes the call. |
| `DELETE /moments/{id}/like` | Remove your like. |
| `PUT /moments/{id}/tags/{tag}` | Add a tag. Use lowercase words joined by dashes, 2–32 characters. |
| `DELETE /moments/{id}/tags/{tag}` | Remove your contribution to that tag. |
| `POST /moments/{id}/flag` | Report someone else's moment with `reason` (`spam`, `wrong`, `offensive`, `privacy` or `other`) and an optional `note`. |

This sample body for `POST /moments` uses an illustrative message ID.

```json
{
  "kind": "message",
  "ref": "123456",
  "title": "Approach weather update",
  "tags": ["weather"],
  "source": "api"
}
```

For `flight`, `message` and `event`, use a numeric ID as a string. For `atc_call`, use the transmission ID beginning with `tx_`.

## Preview an app link

Use an app path such as `/airports/EGLL` as `path`. Exclude the domain and the API prefix.

```bash
curl -fsSG 'https://api.airframes.io/v1/og/preview' \
  --data-urlencode 'path=/airports/EGLL'
```

| Operation | Result |
| --- | --- |
| `GET /og/preview` | JSON including `title`, `description`, `url`, `image_url` and image dimensions. |
| `GET /og/card.png` | PNG bytes for the same `path`. Save to a file or display as an image. |

An unresolved detail can fall back to a section preview. Use the resource's own endpoint to confirm it exists. Invalid paths can return `400` and unavailable previews `404`.
