---
sidebar_position: 5
sidebar_label: Plans and limits
---

# Plans and limits

The REST API applies all three request limits to the account. The history column applies to the message list, search and search statistics. It describes how far back the window can start.

| Access | Per minute | Per hour | Per UTC day | Message history |
| --- | ---: | ---: | ---: | ---: |
| Free API key | 10 | 100 | 500 | 7 days |
| Feeder Pro | 200 | 5,000 | 50,000 | 90 days |
| Pro | 200 | 5,000 | 50,000 | 90 days |
| Business | 500 | 25,000 | 250,000 | 365 days |

**Every request needs an API key.** A [Free key](./authentication.md) is enough to start. The few routes that need no key (sign-in, link previews, the ATC frequency directory) allow 60 requests per minute per client IP and endpoint. Check the [response headers](./authentication.md#rate-limit-headers) for the request you made.

**Custom and Enterprise** accounts follow their agreements. The standard message history cutoff does not apply to those plans. Each individual [search](./examples.md#search-the-archive) still spans at most 93 days. For longer periods, split the work into smaller windows and page through each one.

## Choosing a plan

For occasional lookups, [create a key](./authentication.md) and check your usage. A job running once a minute makes 1,440 requests a day, which exceeds the Free daily quota. If you need a continuous flow of messages, see [streaming subscriptions](./streaming.md). Your own stations have a separate streaming allowance.

See [current plans and prices](https://app.airframes.io/upgrade) for account options. For higher volume or commercial use, review [licensing and attribution](./licensing.md) and [contact the API team](./contact.md).
