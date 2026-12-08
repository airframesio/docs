---
sidebar_position: 1
title: What is Airframes?
description: Airframes is an open network that collects aircraft datalink messages, ATC audio, ships and weather balloons from volunteer receivers worldwide, decodes them, and makes them available to everyone.
---

# What is Airframes?

[Airframes](https://airframes.io) is an open network of volunteer radio receivers. Feeders around the world receive what aircraft, ships, weather balloons and air traffic controllers send over the air; Airframes collects it, decodes it, and makes it available to everyone through the web, apps, maps and an API.

Most flight trackers follow ADS-B, which says where an aircraft is. Airframes collects what aircraft **say**: the datalink messages between aircraft, airlines and air traffic control, carried over VHF, HF and satellite links. From those it builds a picture no position feed gives: departure and arrival times, gates, delays, routes and clearances, positions over oceans, weather measured in flight, and the controller-pilot messages themselves.

## What the network collects

| | What | From |
|---|---|---|
| **Aircraft datalinks** | ACARS messages, CPDLC clearances, ADS-C positions, logons | [VHF ACARS](/docs/feeding/acars), [VDL2](/docs/feeding/vdl2), [HFDL](/docs/feeding/hfdl), [Inmarsat](/docs/feeding/inmarsat-aero), [Iridium](/docs/feeding/iridium) |
| **ATC audio** | Live tower, ground, approach and center audio, with captions | [ATC feeders](/docs/feeding/atc) |
| **Ships** | AIS positions, vessels and voyages; STD-C safety broadcasts | [AIS](/docs/feeding/ais), [STD-C](/docs/feeding/inmarsat-std-c) |
| **Weather balloons** | Radiosonde flights with temperature, humidity and pressure profiles | [Radiosondes](/docs/feeding/radiosondes), plus SondeHub |
| **Weather in flight** | Winds and temperatures reported by aircraft | [Weather observations](/docs/feeding/weather-observations), decoded from ACARS |
| **More** | Emergency beacons, maritime and coastal broadcasts, APRS, pagers, mesh networks | [More xng modes](/docs/feeding/other-modes) |

Airframes does **not** ingest ADS-B; it partners with ADS-B networks instead (see [ADS-B and UAT](/docs/feeding/adsb)).

## What it turns that into

Every message is decoded on Airframes into structured events:

- **Flight times**: Out, Off, On and In (OOOI), scheduled and estimated times, delays.
- **Gates and stands**, terminals and baggage claims.
- **Positions** from datalink reports, ADS-C contracts and weather observations, filling gaps where there is no ADS-B.
- **Route plans** from FMS flight plans, departure and oceanic clearances and CPDLC, kept as versions with what changed.
- **CPDLC and ADS-C**: clearances, handoffs and connects, decoded from both FANS-1/A and ATN.
- **D-ATIS** airport information and departure clearances.
- **Aircraft faults**: warnings and failures the aircraft reported, live and in the post-flight report, with a searchable fault history per aircraft.
- **Weather observations**: winds and temperatures measured in flight, around half a million a day.
- **Loadsheets, maintenance and engine reports**, **diversions**, **military mission messages**, datalink switches between VHF, SATCOM and HF.

## Where you find it

- **[app.airframes.io](https://app.airframes.io)**: messages, flights, aircraft, airlines, airports, stations, faults, route plans, fixes and airways, military, space.
- **[ATC](https://atc.airframes.io)**: listen live, with captions, recorded calls, likes and highlights.
- **[Desktop and Mobile](https://app.airframes.io/desktop)**: native apps for macOS, Windows, Linux, iOS and Android.
- **[Globe](https://globe.airframes.io)**: aircraft, ships and balloons on a 3D globe.
- **[Airport Board](https://board.airframes.io)**: departures and arrivals for any airport.
- **[API](/api)**: REST, WebSocket and MQTT.

## How to take part

Feed. All you need is an SDR, an antenna and a small computer. Start with [Getting started](/docs/getting_started). Every station adds coverage nobody else has, earns patches (and, if it keeps feeding, Feeder Pro), and keeps its own data.

Airframes is open and unfiltered: data from feeders isn't hidden or edited on behalf of governments or companies. It is run with the community on [Discord](https://discord.gg/airframes) and the [forum](https://community.airframes.io).
