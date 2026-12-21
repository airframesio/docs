---
sidebar_position: 10
title: "API and streaming"
description: "Get Airframes data programmatically with the REST API, live WebSocket and MQTT streaming, and free access to your own stations' data."
---

# API and streaming

Use the [public REST API](/api) for lookups and history, or subscribe to a stream for new messages as they arrive.

## REST API

The API covers flights (with events, positions, route plans and [aircraft faults](/docs/platform/decoded-data#aircraft-faults)), messages (with their decoded fields and joined multi-block text), aircraft, airlines, airports and their charts, fixes and airways, stations and their stats, leaderboards and patches, ships, radiosondes (including [weather profiles](/docs/platform/sondes#weather-profile-sounding)), weather observations, loadsheets, D-ATIS and clearances, military missions, space, and ATC (frequencies, transcripts, [recorded calls and highlights](/docs/platform/atc#highlights)). Endpoints are documented under `/v1` in the [API reference](/api-reference).

[Try a public request](/api) without a key or [create a key](https://app.airframes.io/user/settings/api-keys) for account access. See [authentication](/api/authentication) and [plan limits](/api/pricing). The [examples](/api/examples) show how to page through results and draw flight tracks. For the FBO directory, ATC channel metadata, moments, hangars and link previews, see [API changes](/api/changes).

## Live streaming

Messages can be streamed as they arrive, filtered to what you care about (stations, aircraft, flights, airlines, labels, message types, regions):

- **WebSocket** (Socket.IO at `wss://ws.airframes.io`) on paid plans and Feeder Pro
- **MQTT** for Business and Enterprise plans, rolling out: the [streaming guide](/api/streaming#mqtt) publishes the host when it opens
- the **whole network firehose** on Enterprise

Streams carry more than messages: flight events such as new [aircraft faults](/docs/platform/decoded-data#aircraft-faults) arrive on the flight's subscription too.

**Your own stations are always free.** On every plan, including Free, you can stream your own stations' messages, and it never counts against your plan. See [Streaming subscriptions](/api/streaming) and [Realtime](/api/realtime).

## Your station's raw data

Feeding with xng? Its dashboard and local APIs give you everything your station decodes, without going through Airframes at all. See [xng dashboard and APIs](/docs/xng/dashboard). Desktop's [Receiver page](/docs/platform/desktop-mobile#your-own-receivers) shows the output of any decoder on your network.

## Licensing and attribution

Data you get from Airframes comes with terms: see [Data licensing and attribution](/api/licensing). Radiosonde data from SondeHub is CC BY-SA 2.0 and must credit SondeHub.

## Feeding is a different door

This page is about getting data out. To send data in (UDP, TCP, HTTP and the QUIC feed gateway), see the [Ingest reference](/docs/feeding/ingest).
