---
sidebar_position: 2
sidebar_label: Common API tasks
---

# Common API tasks

These examples use a shell and `curl`. The commands with `jq` use it to extract fields from JSON. Each sends your [API key](./authentication.md) from the `AIRFRAMES_API_KEY` environment variable; a **Read-only** key is enough.

## Get recent messages

```bash
curl -fsS -H "X-API-Key: $AIRFRAMES_API_KEY" \
  'https://api.airframes.io/v1/messages?labels=H1&limit=5'
```

Expect an array with the newest ingestion ID first. For a different filter, try `icao=a1b2c3` for a hex address, `station_ids=11,22` for station IDs or `flight_id=123456` for one flight. Substitute IDs from your own results. A flight number such as `UAL123` belongs in [search](#search-the-archive) as `callsign:UAL123`.

### Read the next page

Save the upper bound before the first page so new arrivals don't move the window. This Bash example uses `jq` and reads up to two pages. The one-hour window stays fixed for both.

```bash
api=https://api.airframes.io/v1
until_utc=$(jq -nr 'now | todateiso8601')
since_utc=$(jq -nr 'now - 3600 | todateiso8601')
paging=()
for page in 1 2; do
  rows=$(curl -fsSG "$api/messages" -H "X-API-Key: $AIRFRAMES_API_KEY" \
    --data-urlencode "since=$since_utc" --data-urlencode "until=$until_utc" \
    --data-urlencode "limit=10" \
    "${paging[@]}") || break
  printf '%s\n' "$rows" | jq '.[] | {id, label}'
  cursor=$(printf '%s\n' "$rows" | jq -r '.[-1].id // empty')
  [ -n "$cursor" ] || break
  paging=(--data-urlencode "before_id=$cursor")
done
```

To keep paging, use the last row's `id` as `before_id`. Stop at an empty page. `before_id` takes precedence over `offset`. The list defaults to 100 messages and accepts at most 100 per page.

`since` and `until` refer to archive time (`created_at`). A message received late may have an earlier radio timestamp. Use either a fixed interval or a relative `timeframe` in a list request.

## Search the archive

Use `POST /v1/messages/search` for a callsign or a combination of filters. This is a read operation, so a Read-only key can use it.

```bash
curl -fsS 'https://api.airframes.io/v1/messages/search' \
  -H "X-API-Key: $AIRFRAMES_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"q":"label:H1","timeframe":"last-hour","limit":10}'
```

| Response field | What to do with it |
| --- | --- |
| `messages` | Read the matches. The default page size is 50 and the maximum is 100. |
| `next_before_id` | Send this number as `before_id` in the next JSON body. Stop when it is `null`. |
| `window` | Copy `window.since` and `window.until` into the next request as top-level fields in place of `timeframe`. |
| `query` and `q` | The structured expression and its text form. If you send both, `query` takes precedence. |
| `took_ms` | Search time in milliseconds. |

### Count matches without downloading them

```bash
curl -fsS 'https://api.airframes.io/v1/messages/search/stats' \
  -H "X-API-Key: $AIRFRAMES_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"q":"label:H1","timeframe":"last-hour"}'
```

Read `count` and check `estimated` before reporting an exact total. `buckets` breaks results down by time (`t`), total and source (`by_source`). For a chart of the same results, reuse the search window and filter. Omit `limit` and `before_id` from stats.

- Use `GET /v1/messages/search/fields` to discover supported fields, operators and limits.
- Try `GET /v1/messages/search/suggest?field=callsign&q=UAL` for suggested values.
- Keep each search within [your plan's history](./pricing.md) and at most 93 days. Text searches over seven days also need a narrowing filter such as a tail, label or station. For `422`, shorten the interval or narrow the query.

## Draw a flight track

Choose a recent flight and use its numeric `id`. The following block needs `jq`. The live cache has its own identifiers, so start with `/flights` for this example.

```bash
api=https://api.airframes.io/v1
key="X-API-Key: $AIRFRAMES_API_KEY"
flight_id=$(curl -fsS -H "$key" "$api/flights?limit=1" | jq -r '.[0].id // empty')
if [ -n "$flight_id" ]; then
  curl -fsS -H "$key" "$api/flights/$flight_id/positions"
  curl -fsS -H "$key" "$api/flights/$flight_id?include=positions,paint"
fi
```

The first request inside the block returns a position array. Without `hours`, a flight heard within the last 48 hours uses that window. Older flights use their own lifetime. Add `?hours=6` for the last six hours ending now. For a historical track, leave `hours` off.

An empty array can also mean the query degraded. The five-second position cache is shared across time windows for a flight. A wider cached response can be trimmed by timestamp. If an earlier, narrower request left out positions you need, wait for the cache to expire and retry the wider request.

The second request returns flight details with inline `positions`. Use that **same array** for any `paintRuns`. Starting at each zero-based `index`, apply its `paint` until the next change. A null paint clears it. Missing runs mean unknown history. Avoid carrying the aircraft's current paint backward over old positions.

## Find reviewed ATC calls

To find calls where a controller or pilot discussed holding short, filter [ATC Highlights](/docs/platform/atc#highlights) by `hold_short`. This request covers the last seven days.

```bash
curl -fsS -H "X-API-Key: $AIRFRAMES_API_KEY" \
  'https://api.airframes.io/v1/atc/transmissions/highlights?hours=168&tag=hold_short&limit=10' | \
  jq '.data[] | {id, startedAt, frequencyId, tags: .highlight.tags, reasons: .highlight.reasons}'
```

Use `highlight.tags` for staff-reviewed content. A call can have a tag with no other ranking reason. For example, `tag=go_around` asks for reviewed go-arounds, while `reason=go_around` can also match an automatic transcript detection.

Combine one tag with `region` or `reason` to narrow the results. The API applies the filters before limiting each frequency to three calls. An empty `data` array is valid. Remove a filter or widen `hours` up to 168. Check the [API reference](/api-reference) for the accepted tag values.

## Get live flights

```bash
curl -fsS -H "X-API-Key: $AIRFRAMES_API_KEY" \
  'https://api.airframes.io/v1/flights/live?withPosition=true&limit=10'
```

[Create a read-only key](./authentication.md) first. The endpoint defaults to 5,000 rows and clamps `limit` to 1–15,000. Ask for a small number while testing. For continuous message updates, see [streaming subscriptions](./streaming.md).

Next, [look up airport services, ATC channels, hangars and moments](./changes.md).
