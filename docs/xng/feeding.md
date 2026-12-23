---
sidebar_position: 5
title: Feeding Airframes
description: How xng feeds Airframes - per-mode ingests and formats, the QUIC feed gateway, station idents, auto-suffix and station UUIDs, and signing in.
---

# Feeding Airframes from xng

xng selects a format for each supported feed. Since **xng 0.35.2** every feed goes over one [QUIC connection](#one-connection-for-every-feed-quic) by default, with the per-mode ports below as the fallback. On the command line, `--feed-airframes --station-id <ident>` enables supported data feeds. [ATC voice](/docs/feeding/atc) and [ADS-B partners](/docs/feeding/adsb) use separate paths. In a [station file](/docs/xng/station-file), the `[outputs.airframes]` block does it for every session.

## Per-mode ingests

These are the ports xng falls back to when the QUIC connection is down, and the only path with `transport = "ports"`.

| Mode | Ingest on `feed.airframes.io` | Format |
|---|---|---|
| ACARS | UDP 5550 | acarsdec JSON |
| VDL2 | UDP 5552 | dumpvdl2 `decoded:json` |
| HFDL | TCP 5556 | dumphfdl `decoded:json` (ACARS and performance data) |
| AIS | HTTP 5599 | AIS-catcher JSON batches, every 5 s, gzip |
| Aero L-band / C-band | UDP 5571 / 5561 | JAERO JSONdump |
| Iridium | TCP 5590 | iridium-toolkit ACARS JSON |
| Radiosondes | UDP 5573 | auto_rx payload summary (one per frame with a GPS fix) |
| STD-C and other gateway-only feeds | Gateway 5580 | xng's own message format |

**Iridium has two streams.** The gateway can accept [channel metadata separately from ACARS](/docs/feeding/iridium#streams). The direct TCP fallback carries ACARS only.

Each mode can be tuned under its own block (`[outputs.airframes.acars]`, `.vdl2`, `.hfdl`, `.ais`, `.aero`, `.iridium`, `.sonde`) with `enabled`, `station-id`, `station-uuid`, `host` and `port`:

```toml
[outputs.airframes]
enabled = true
station-id = "XX-KSEA"
auto-suffix = true

[outputs.airframes.hfdl]
enabled = false        # decode HFDL locally, don't feed it
```

## Several destinations per mode

A mode block can send to several places at once with `targets` (xng 0.36 and later), for example VDL2 to Airframes and to an ACARS Hub on your network. Every message goes to every target, and `targets` replaces `host` and `port`:

```toml
[outputs.airframes.vdl2]
targets = ["feed.airframes.io:5552", "udp://192.168.1.20:15555"]
```

15555 is an example dumpvdl2 listener on your LAN. If that router already forwards to Airframes, remove the public target. See [a complete local-only VDL2 station](/docs/xng/migrate#router).

Each entry is `host:port`, optionally with `udp://` or `tcp://` (AIS: `http://`) in front; without one, the mode's usual transport is used.

xng checks `targets` when the station file loads and stops with a message when a block could never deliver. From xng 0.44.0 this covers the sonde block as well, and a few more cases in every mode:

- `targets` together with `host` or `port` in the same block (the two were ignored), or an empty `targets = []`.
- An `http://` target in the sonde block (sondes go over UDP, so those messages were dropped).
- A `gateway://` target that names a host other than `feed.airframes.io` or your `quic-endpoint`, or any `gateway://` target with `transport = "ports"`, which has no gateway connection.
- A `quic-endpoint` that is not `host:port`, or a `quic-ca` file that can't be read.

A block with `enabled = false`, or anything under `[outputs.airframes] enabled = false`, is not checked.

## Station idents

- `auto-suffix = true` derives one station per mode from the base ident: `XX-KSEA-ACARS`, `-VDL2`, `-HFDL`, `-AIS`, `-IMSL` (Inmarsat), `-IRDM` (Iridium), `-SONDE`. This is the usual setup: each mode gets its own stats.
- Without it, every mode uses the ident as written.
- A session's `airframes-station-id` overrides it for that session (for example a second ACARS radio, `XX-KSEA-ACARS2`).

## Station UUIDs

The ACARS, VDL2, HFDL, Aero, Iridium and AIS feeds also carry a **station UUID**, and Airframes finds the station by it before the name. Renaming a station, on the website or in the station file, then keeps its messages and stats together.

xng keeps one UUID per station in `station-uuids.json` (in `XNG_STATE_DIR`, else `~/.config/xng`). A new station starts with a UUID derived from its ident, so it stays the same even where nothing can be saved. A station that already exists on Airframes has its own UUID: set it with `station-uuid` (top level, `[outputs.airframes]` or a mode block), a session's `airframes-station-uuid`, or `XNG_STATION_UUID`. The installer and Airwaves OS set it for you when you sign in or switch an old decoder to xng.

## One connection for every feed (QUIC)

This is the default since xng 0.35.2: you don't need to set anything. Every feed travels as its own stream on one connection to the Airframes feed gateway at `feed.airframes.io:5580`, with TLS over TCP on the same port when UDP is blocked.

- **Per-feed health.** The gateway sees each feed's state and last message, measures the link's round trip (and each direction when your clock is NTP-synced), and can ask xng read-only diagnostics (`status`, `clock`, `net`).
- **Falls back when it can.** Until the gateway accepts a feed, and whenever the connection is down, modes that have a per-port ingest (ACARS, VDL2, HFDL, Aero, Iridium, AIS, sondes) go there instead. Modes that only the gateway takes, such as STD-C, wait for the connection. From xng 0.44.0 their messages wait too, in order, for up to 60 seconds, and go out when the gateway is back; older versions dropped them.
- **Supported modes.** When xng connects, the gateway lists the modes it takes. xng sends every listed mode, in its native Airframes format where one exists, else in xng's own. New modes start flowing as Airframes adds them, without an xng update. `xng airframes ingests` shows the list and how each of your modes would go.
- **Choosing a transport.** `transport = "ports"` (or `--airframes-transport ports`) goes back to the per-mode ports only; modes with no port of their own (STD-C, SARSAT, NAVTEX, ...) are then not sent. `quic-only` and `tls` use one transport with no per-port fallback. A mode whose `host` points at your own ingest keeps its per-port feed.
- **Older xng.** Before 0.35.2 the default was `ports`; set `transport = "quic"` in `[outputs.airframes]` to get the QUIC feed. Airwaves OS and the installer pick up the new default when they update xng.

## Signing in

```bash
xng atc login     # device sign-in with your Airframes account (once)
```

The same sign-in serves the ATC feed and the QUIC feed: with it, the connection is linked to your account and your stations are yours from the start. Without it, QUIC connects anonymously and per-port feeds are credited by ident, which you then [claim](/docs/feeding/your-station).

## ATC audio

Airband voice goes to its own ingest (`atc-ingest.airframes.io:4433`), always signed in. See [ATC audio](/docs/feeding/atc).

## Other destinations at the same time

Feeding Airframes doesn't use up the decode: the same messages can go to JSON files, MQTT, ZMQ, NMEA, acarsdec-compatible UDP for other tools, and the dashboard. See [Dashboard and outputs](/docs/xng/dashboard).
