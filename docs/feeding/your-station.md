---
sidebar_position: 7
title: Your station
description: Claim your Airframes station, check that it is feeding, read its stats, get outage alerts, earn patches and Feeder Pro.
---

# Your station

Every feed lands on a **station**: your receiver as Airframes sees it, with its messages, stats and history.

## Claim it

A station you set up with [Airwaves OS](/docs/aros/introduction), the [installer](/docs/feeding/installer) or `xng atc login` is put on your account when you sign in. Otherwise:

1. Sign in on [app.airframes.io](https://app.airframes.io) (create a free account if you don't have one).
2. Open [app.airframes.io/myip](https://app.airframes.io/myip) **from the same network as the station**. It lists the stations seen from your public address.
3. Press **Claim** on yours.

To add a station from somewhere else, or one that isn't listed, ask on [Discord](https://discord.gg/airframes).

## Check it's feeding

- **Station page**: [app.airframes.io/stations](https://app.airframes.io/stations), search for your ident. It shows messages per mode over time, last heard, frequencies, the aircraft and airports heard, and range.
- **Installer**: `curl -sSL https://install.airframes.sh/installer | bash -s -- status` shows when Airframes last heard each feed.
- **xng**: `xng status` lists each radio and how many messages it decoded. With the QUIC feed, the gateway reports each feed's health too.
- **Airwaves OS**: the Overview and Feed Airframes pages show each feed's state.

## Edit it

From your station page (signed in), edit its name and description, the system it runs on, its location (latitude, longitude, altitude and nearest airport; shown rounded on public pages) and its equipment (SDR, filter, antenna). Location matters: it is how coverage and range are worked out.

## Outage alerts

Airframes watches claimed stations and tells you when an active one goes quiet, by email, browser notification or webhook. Turn alerts on and choose how in [Settings → Notifications](https://app.airframes.io/user/settings/notifications). Planned downtime? Each alert has a link to pause alerts for that station.

## Stats, leaderboard and patches

- The [leaderboard](https://app.airframes.io/leaderboard) ranks stations by messages, aircraft, airlines and more, with streaks and rank changes.
- **Patches** are earned automatically from what your station hears and how long it keeps feeding: first contacts, distant aircraft, long streaks, rare catches, and more. They are never taken away. Browse them at [app.airframes.io/patches](https://app.airframes.io/patches) and pin your favorites on your profile.

## Feeder Pro

Stations that feed consistently earn the **Feeder Pro** plan for their owner, free: more history, search and API access. The [eligibility page](https://app.airframes.io/feeder-pro) shows your active days over the last 30 and what you need to keep it.

## Your data

Your own stations' data is always available to you on every plan, and never counts against plan limits: live over [WebSocket and MQTT](/api/streaming), and in the [API](/api).
