---
sidebar_position: 1
title: The aggregator
description: How Airframes receives feeds - the ingests on feed.airframes.io, the QUIC feed gateway, deduplication, stations, aircraft and flights.
---

# The aggregator

For most feeders the aggregator is a black box: messages go in at `feed.airframes.io` and show up on the website seconds later. This page opens the box.

## Where data comes in

| Path | What arrives |
|------|--------------|
| **Per-mode ingests** on `feed.airframes.io` | One port per decoder format: acarsdec (UDP 5550), dumpvdl2 (UDP 5552, TCP 5553), vdlm2dec (UDP 5555), dumphfdl (TCP 5556), JAERO (UDP 5571 and 5561), iridium-toolkit (TCP 5590), AIS-catcher (HTTP 5599), raw AIS NMEA (UDP 5597), radiosonde_auto_rx (UDP 5573). The full list is in the [Ingest reference](/docs/feeding/ingest). |
| **The QUIC feed gateway** (port 5580) | Every xng feed on one encrypted connection, with per-feed health. Modes with no port of their own (STD-C, SARSAT, NAVTEX, APRS, pagers, mesh) arrive only this way. |
| **The ATC ingest** | Live airband audio from xng, on its own path (see [ATC](#atc-audio)). |
| **The MQTT broker** | Radiosonde reports, in preview. |
| **Open data importers** | Ships from national AIS services and balloons from [SondeHub](https://sondehub.org), stored beside what feeders send. |

All connections go out from the station; a feeder never opens a port on their router.

## What an ingest does

Each ingest reads one format and:

1. **Parses** the decoder's output, and rejects what belongs on another port (it is counted, so a wrong port shows up in the station's stats).
2. **Finds the station** by its station UUID, else by its ident, and creates it on first contact so it can be [claimed](/docs/feeding/your-station).
3. **Drops copies.** The same message is often heard by several stations; it is stored once, with every station that heard it.
4. **Finds the aircraft and the flight**: the airframe by registration and ICAO address, the airline, and the flight it belongs to, starting a new flight (or the next leg of a through flight) when the evidence says one has begun.
5. **Joins multi-block messages** whose blocks arrived separately, often at different stations.
6. **Stores** the message in the Airframes Standard Format (ASF), one shape for every mode, and announces it to the rest of the platform.

## The Airframes Standard Format (ASF)

ASF is the shape every message takes inside Airframes, whatever decoder or link it came from. Because of it, the services after the aggregator (decoding, search, maps, streaming) don't need to know anything about acarsdec, dumpvdl2 or xng: a VDL2 message and an Iridium message look the same to them.

## ATC audio

Airband audio takes its own path. xng sends each frequency's audio, signed in, to the ATC ingest; listeners get it from nearby edge servers on [atc.airframes.io](https://atc.airframes.io), Desktop and Mobile. Each call is also recorded (silence trimmed, empty transmissions dropped) and transcribed, which powers earlier calls, likes and highlights. See [ATC](/docs/platform/atc).

## What happens next

Once a message is stored, the [decoding and delivery](/docs/backend/notifications) services take over.
