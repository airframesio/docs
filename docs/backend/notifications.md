---
sidebar_position: 2
title: Decoding and delivery
description: What happens after a message is stored - decoding into flight events and datasets, live delivery to apps and the API, alerts and stats.
---

# Decoding and delivery

When the [aggregator](/docs/backend/aggregator) stores a message, it announces it on the platform's message bus. Several services listen.

## Decoding

The event decoder reads each message's text, which is usually airline shorthand, and turns what it finds into data:

- **Flight events** on the flight it belongs to: OUT, OFF, ON and IN, estimates and schedules, gates, positions, diversions, loadsheets, faults, CPDLC clearances and handoffs, datalink switches and more ([the full list](/docs/platform/decoded-data#flight-events)).
- **Flight details**: actual, estimated and scheduled times, origin and destination, gates, and the next leg of a through flight.
- **Datasets** of their own: [route plans](/docs/platform/decoded-data#route-plans) with every version, [aircraft faults](/docs/platform/decoded-data#aircraft-faults) with their evidence, [weather observations](/docs/feeding/weather-observations), CPDLC messages, D-ATIS and clearances, loadsheets and military missions.

For example, `FPN/RI:DA:KLAX:AA:KJFK..` becomes a flight plan from Los Angeles to New York, with each fix placed on the map. The same decoding rules are open source in [acars-decoder-typescript](https://github.com/airframesio/acars-decoder-typescript) and in [xng](/docs/xng), and all of them share test messages.

## Live delivery

The API streams messages and events to the web app, Desktop, Mobile, Globe and the Airport Board over WebSocket as they arrive, usually within a second or two of the feeder hearing them. The same streams are open to you through the [API](/docs/platform/data-access): your own stations always, the rest of the network on paid plans.

## Everything else

- **Stations**: health, last heard per mode, and [outage alerts](/docs/feeding/your-station#outage-alerts) by email, push or webhook when one goes quiet.
- **Community**: leaderboards, streaks and [patches](/docs/feeding/your-station#stats-leaderboard-and-patches), and Feeder Pro eligibility.
- **Enrichment**: aircraft types, operators, photos and reference data (airports, fixes and airways, airlines) kept up to date from public sources.
- **Coverage**: where each station hears, shown on the [coverage map](https://coverage.airframes.io).
