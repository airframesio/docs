---
sidebar_position: 6
title: Dashboard and outputs
description: The xng web dashboard, its APIs (readsb-compatible aircraft.json, exports, radio health), and every xng output - JSON, UDP, MQTT, ZMQ, NMEA, SBS, Beast and Prometheus.
---

# Dashboard and outputs

## Web dashboard

Add `--http 127.0.0.1:8080` to `xng listen` (or `http = "127.0.0.1:8080"` under `[outputs]`) and open `http://127.0.0.1:8080` on the receiver. Bind to a LAN address only when other devices need access.

- **A live map** of aircraft (ADS-B, UAT, HFDL and ACARS positions merged by ICAO address, with type silhouettes colored by altitude), ships (AIS), balloons and beacons, with trails.
- **An entity table**, tabbed by type (aircraft, ships, beacons, trains, pagers, satellites, drones). An aircraft row expands to show which modes its track comes from.
- **A message stream** with per-mode filters and live rates, text search, and the full decoded JSON of any message.
- **A radio panel**: per SDR, its mode, tuning, channels and whether messages are still arriving.
- **Mode pages**: `/airband` to listen to airband channels in the browser, `/sondes` for the [radiosonde station](/docs/xng/sonde-station), `/video` for analog FPV video, and a rail tab for ATCS and ITC. For Iridium, the map distinguishes closed beams from inactive ones. On Airband, **Recent transmissions** plays the selected clip and offers a WAV download.

### Aircraft from another receiver

From xng 0.44.0 the dashboard can also show the aircraft another receiver hears. Point `--beast-in` at its Beast output (readsb, dump1090 or ultrafeeder, usually port 30005), together with `--http`:

```bash
xng listen --sdr driver=rtlsdr --mode acars --http 127.0.0.1:8080 --beast-in pi.local:30005
```

In a station file it is `beast-in = "pi.local:30005"` under `[outputs]`, beside `http`. A **Remote (Beast)** checkbox in the map's layer control shows or hides those aircraft on the map and in the list. An aircraft heard by both takes its position from whichever side updated it last.

These aircraft are for viewing only. They never reach your outputs or feeds, `/data/aircraft.json`, the exports, the message log, counts or alerts, so another station's data is not passed on. `/api/state` lists them separately as `remote_aircraft`. Taxiing aircraft from the remote feed get no position, and one remote source is supported. xng reconnects by itself when the other receiver restarts.

The basemap is [OpenFreeMap](https://openfreemap.org) (OpenStreetMap data, no key). Choose a style under `[outputs.map]` (`dark`, `positron`, `bright`, `liberty`, `fiord`), point `style-url` at your own, or set `format = "raster"`.

### Dashboard APIs

| Endpoint | What |
|---|---|
| `GET /data/aircraft.json`, `/data/receiver.json` | readsb/tar1090 schema: xng is a drop-in source for tar1090, graphs1090 and VRS |
| `GET /data/export.geojson`, `.gpx`, `.kml` | Current positions and tracks of everything positioned |
| `GET /api/state` | Snapshot of the station, including a cross-mode `alerts` list (ADS-B emergencies, AIS SART/MOB/EPIRB, STD-C, DSC and SARSAT distress) |
| `GET /api/messages?after=<id>` | New messages since an id, for programs that follow xng |
| `GET /api/radios` | Each radio's health: achieved sample rate, dropped samples, USB overflows, CPU per mode, noise floor and signals heard |
| `GET /metrics` | Prometheus metrics (frames, CRC, levels, radio health) |

## Outputs

Add the applicable flags to `xng listen`. Check `xng listen --help` for details.

```bash
--feed-airframes --station-id XX-KSEA-ACARS1   # Airframes
--udp host:5550                                # acarsdec-compatible JSON (ACARS Hub, acars_router, Desktop); dumphfdl-compatible for HFDL
--hfdl-output udp://host:5542                  # dumphfdl-compatible HFDL (HFDL Observer, ACARS Hub)
--json                                         # JSON to stdout
--jsonl messages.jsonl                         # JSON lines file
--mqtt mqtt://user:pass@broker:1883            # MQTT, JSON to <prefix>/<mode>
--mqtt-topic xng                               # MQTT topic prefix
--zmq tcp://0.0.0.0:5555                       # ZMQ PUB, [mode, json] frames
--metrics 0.0.0.0:9090                         # Prometheus
--sbs 0.0.0.0:30003                            # SBS/BaseStation (Mode S, UAT and HFDL positions)
--beast 0.0.0.0:30005                          # Beast (for ADS-B partner feed clients and MLAT)
--beast-in host:30005                          # another receiver's Beast feed, shown on the dashboard only (needs --http)
--nmea-tcp 0.0.0.0:10110                       # AIS NMEA server (OpenCPN, chart plotters)
--nmea-udp host:10110                          # AIS NMEA push
```

**In place of dumphfdl.** `--hfdl-output` (xng 0.39 and later) takes dumphfdl's own `--output` values (`decoded:json:udp:address=127.0.0.1,port=5542`, `decoded:json:file:path=hfdl.log,rotate=daily`, `decoded:text:...`) or the short `udp://host:port` form, and can be given more than once. Programs built around dumphfdl, such as [HFDL Observer](https://codeberg.org/hfdl-observer/hfdlobserver), can read the compatible feed. [Set up the listener](/docs/xng/migrate#observer) before changing the radio reader. In a station file it is `hfdl-output = ["udp://127.0.0.1:5542"]` under `[outputs]`.

ACARS can be filtered by label before any output: `--filter-labels H1,Q0` keeps only those, `--exclude-labels SQ` drops them.

The local MQTT output is for your own broker (Home Assistant, Node-RED). To receive Airframes data over MQTT, see [Streaming](/api/streaming). When xng stops it first sends what is queued for the broker. From xng 0.44.0 an unreachable broker no longer keeps xng from exiting: it gives up once the broker has taken nothing for 10 seconds, and logs what it dropped.

**Captures and wrapped decoders.** From xng 0.44.0, `xng wifi`, `xng ble-sniff` and `xng extern` start every local output above. `xng ble-sniff` never feeds Airframes; see [drones](/docs/feeding/other-modes#drones) for what `xng wifi` shares. Before, they accepted `--mqtt`, `--zmq`, `--sbs`, `--beast` and the NMEA flags but ignored them. `--metrics` is still not served by these commands. The first Ctrl-C or service stop drains the outputs, for up to 20 seconds, and a second one quits at once.

**Upgrading from 0.40 or earlier?** Version 0.41 removed the asf-2.0 collector and its gRPC and QUIC outputs. Remove those flags from old commands. Use MQTT or JSONL for your own collection. The [Airframes feed gateway](/docs/xng/feeding) is separate and remains available.

## Running your existing decoders through xng

Start with a saved log containing one decoder JSON object per line. The following command leaves your radio alone and appends normalized messages to a new file.

```bash
xng extern --format dumpvdl2 --jsonl converted.jsonl < vdl2.jsonl
```

Use `--format dumphfdl` or `--format acarsdec` for those logs. Do not forward recorded data to a live feed. Normalizing can lose link-layer detail. Keep the original stream for consumers that require the original envelope, or use [native compatible outputs](/docs/xng/migrate).
