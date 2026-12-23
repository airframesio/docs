---
sidebar_position: 1
slug: /platform
title: "The Airframes platform"
description: "Everything the Airframes network's data powers, from the web app and ATC to Desktop, Mobile, Globe, Board and the API."
---

# The Airframes platform

Everything feeders send ends up in one place and is shown in several. This section covers each of them: what it shows, where the data comes from, and what you need (most of it is free, and some features need a paid plan or [Feeder Pro](https://app.airframes.io/feeder-pro), which you earn by feeding).

<div className="af-cards">
  <a className="af-card" href="/docs/using-airframes"><strong>Web app</strong><span>app.airframes.io: messages, flights, aircraft, airports, stations, leaderboards and your account.</span></a>
  <a className="af-card" href="/docs/platform/decoded-data"><strong>Decoded data</strong><span>What Airframes reads out of each message: flight events, positions, route plans, CPDLC, gates, weather and more.</span></a>
  <a className="af-card" href="/docs/platform/atc"><strong>ATC</strong><span>atc.airframes.io: live tower, approach and center audio with captions, a scanner, recorded calls, likes, highlights and flight follow.</span></a>
  <a className="af-card" href="/docs/platform/sondes"><strong>Radiosondes</strong><span>Weather balloon flights: tracks, burst and landing, and the weather profile they measured.</span></a>
  <a className="af-card" href="/docs/platform/marine"><strong>Ships</strong><span>AIS vessels and voyages, from feeders and open national sources.</span></a>
  <a className="af-card" href="/docs/platform/desktop-mobile"><strong>Desktop and Mobile</strong><span>Native apps for macOS, Windows, Linux, iPhone, Apple Watch and Android.</span></a>
  <a className="af-card" href="/docs/platform/globe"><strong>Globe</strong><span>globe.airframes.io: aircraft, ships, balloons and stations on a 3D globe.</span></a>
  <a className="af-card" href="/docs/platform/board"><strong>Airport Board</strong><span>board.airframes.io: a split-flap departures and arrivals board for any airport.</span></a>
  <a className="af-card" href="/docs/platform/data-access"><strong>API and streaming</strong><span>REST, WebSocket and MQTT access to the same data, including your own stations for free.</span></a>
</div>

## Where the data comes from

| Data | Comes from | Shown in |
|------|------------|----------|
| ACARS, VDL2, HFDL, Inmarsat and Iridium messages | Feeders ([how to feed](/docs/feeding/how)) | Web app, Desktop, Mobile, API |
| Flights, flight events, positions, route plans | Decoded from those messages ([decoded data](/docs/platform/decoded-data)) | Web app, Desktop, Mobile, Globe, Board, API |
| ATC audio and captions | Feeders running xng airband ([feed ATC](/docs/feeding/atc)) | ATC site, Desktop, Mobile |
| Ships | Feeders running AIS ([feed AIS](/docs/feeding/ais)) and open national AIS sources | Desktop, Mobile, Globe, API |
| Radiosondes | Feeders ([feed sondes](/docs/feeding/radiosondes)) and [SondeHub](https://sondehub.org) | Desktop, Mobile, Globe, API |
| Airports, fixes, airways, airlines, aircraft | Public reference data (FAA NASR, OurAirports and others) | Everywhere |

Airframes does not ingest ADS-B. Aircraft positions come from what aircraft report over datalink (position reports, ADS-C, weather observations), which is why Airframes can follow flights over oceans and poles where ADS-B receivers can't. If you run an ADS-B receiver, see [ADS-B and UAT](/docs/feeding/adsb) for the partner networks it can feed, and [ADSB.world](https://adsb.world/) to compare every ADS-B network.

## Accounts and plans

One Airframes account signs you in everywhere: the web app, ATC, Desktop, Mobile, Globe and Board, with email and password, Google, GitHub or Discord. Many things work without an account; signing in adds your stations, watchlist and alerts. Plans are on the [pricing page](https://app.airframes.io/pricing). Feeders who keep a station online earn [Feeder Pro](/docs/feeding/your-station#feeder-pro), which includes the paid features.
