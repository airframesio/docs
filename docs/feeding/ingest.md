---
sidebar_position: 6
title: Ingest reference
description: Every Airframes ingest - host, port, transport and format - for xng and for acarsdec, dumpvdl2, vdlm2dec, dumphfdl, JAERO, iridium-toolkit, AIS-catcher, NMEA and radiosonde_auto_rx.
---

# Ingest reference

Everything a station can send to Airframes, and where. All connections go **out** from your station; you never need to open a port on your router.

## Data ingests

Host: **`feed.airframes.io`**

| Mode | Format | Transport | Port | Typical sender |
|---|---|---|---|---|
| VHF ACARS | acarsdec JSON | UDP | **5550** | acarsdec, xng, acars_router |
| VDL2 | dumpvdl2 `decoded:json` | UDP | **5552** | dumpvdl2, xng |
| VDL2 | dumpvdl2 `decoded:json` | TCP | **5553** | dumpvdl2, acars_router |
| VDL2 | vdlm2dec JSON | UDP | **5555** | vdlm2dec |
| HFDL | dumphfdl `decoded:json` | TCP (UDP accepted) | **5556** | dumphfdl, xng, acars_router |
| Inmarsat Aero L-band | JAERO JSONdump | UDP | **5571** | JAERO, xng |
| Inmarsat Aero C-band | JAERO JSONdump | UDP | **5561** | JAERO, xng |
| Iridium | iridium-toolkit ACARS JSON (one object per line) | TCP | **5590** | iridium-toolkit, xng |
| AIS | AIS-catcher JSON batches (gzip allowed) | HTTP POST | **5599** | AIS-catcher, xng |
| AIS | raw NMEA `!AIVDM` lines | UDP | **5597** | rtl_ais, dAISy, AIS-catcher `-u` |
| Radiosondes | radiosonde_auto_rx payload summary JSON | UDP | **5573** | auto_rx, xng |
| Every xng mode | native format per mode, or xng's own | QUIC (TLS over TCP fallback) | **5580** | xng |

Each mode has its own port. A message sent to another mode's port is rejected (and counted as such), so check the port when a feed shows nothing.

### The QUIC feed gateway (port 5580)

Since **xng 0.35.2** this is how xng feeds by default: every feed is its own stream on one encrypted connection to the Airframes feed gateway (ALPN `airframes-feed/1`), with TLS over TCP on the same port where UDP is blocked. Allow outbound UDP and TCP 5580. For Iridium, the gateway can accept [two independent streams](/docs/feeding/iridium#streams). TCP 5590 carries only ACARS.

- **Health per feed.** The gateway knows each feed's state and last message, and your station page can show it.
- **Link quality.** It measures the round trip (and each direction, when your clock is synced).
- **Additional modes.** Modes with no port above (STD-C, SARSAT, NAVTEX, APRS, pagers, mesh and more) go to Airframes only this way. The gateway tells xng which modes it accepts when it connects.
- **Falls back when it can.** Until the gateway accepts a feed, and whenever the connection is down, modes that have a per-port ingest (ACARS, VDL2, HFDL, Aero, Iridium, AIS, sondes) go there instead. Modes that only the gateway takes, such as STD-C, wait for the connection; what they decode while it is down is not sent.

See [Feeding Airframes from xng](/docs/xng/feeding).

## Audio and other ingests

| What | Where | Notes |
|---|---|---|
| ATC audio | `atc-ingest.airframes.io:4433`, QUIC (TLS over TCP fallback), ALPN `airframes-atc/1` | xng only, signed in. See [ATC audio](/docs/feeding/atc) |
| Radiosondes over MQTT | `mqtts://mqtt.airframes.io:8883` (TLS), topic `ingest/sonde/<station>/<serial>` | SondeHub telemetry (radiosonde_auto_rx 1.9.1+ MQTT client) or the payload summary UDP 5573 takes. An API key as username and password publishes for your own stations; anonymous publishing is allowed. See [Radiosondes](/docs/feeding/radiosondes#over-mqtt) |

## How your station is named

- **Station ident.** Each decoder sends an ident: `-i` (acarsdec, vdlm2dec), `--station-id` (dumpvdl2, dumphfdl, xng), `ID` (AIS-catcher), JAERO's station name, auto_rx's `uploader_callsign`. Use one per mode, such as `XX-KSEA-ACARS`, `XX-KSEA-VDL2`: your initials, the nearest airport, the mode.
- **New idents** create a station on first contact. [Claim it](/docs/feeding/your-station) to put it on your account.
- **No ident** (raw NMEA, some JAERO setups): the station is named after your public address (for example `AIS-<a>-<d>`). Claim it from [app.airframes.io/myip](https://app.airframes.io/myip) on the same network.
- **Station UUID.** xng also sends a station UUID. Airframes finds the station by it before the name, so renaming a station keeps its history. Set it with `station-uuid` when you move an existing station to xng (Airwaves OS and the installer do this for you).

## Send each feed once

Pick **one** path per decoder:

- VDL2 goes to **either** UDP 5552 **or** TCP 5553, never both.
- If you run [acars_router](/docs/feeding/Docker), let it be the only thing that feeds Airframes: point the decoder at acars_router and turn on the router's Airframes output, then remove the decoder's own Airframes output.
- With xng over QUIC, don't also send the same decoder per port yourself; xng falls back on its own.

Sending the same messages two ways doubles your upload traffic and CPU for nothing. Airframes keeps only one copy of each reception.

## Your own data, back

Your stations' messages are always yours: stream them live over WebSocket or MQTT and download them on any plan, without counting against plan limits. See [Streaming](/api/streaming).
