---
sidebar_position: 6
title: Dashboard and outputs
description: The xng web dashboard, its APIs (readsb-compatible aircraft.json, exports, radio health), and every xng output - JSON, UDP, MQTT, ZMQ, NMEA, SBS, Beast, Prometheus and asf-2.0.
---

# Dashboard and outputs

## Web dashboard

Add `--http 0.0.0.0:8080` to any command (or `http =` in the station file) and open `http://<your-machine>:8080`:

- **A live map** of aircraft (ADS-B, UAT, HFDL and ACARS positions merged by ICAO address, with type silhouettes colored by altitude), ships (AIS), balloons and beacons, with trails.
- **An entity table**, tabbed by type (aircraft, ships, beacons, trains, pagers, satellites, drones). An aircraft row expands to show which modes its track comes from.
- **A message stream** with per-mode filters and live rates, text search, and the full decoded JSON of any message.
- **A radio panel**: per SDR, its mode, tuning, channels and whether messages are still arriving.
- **Mode pages**: `/airband` to listen to airband channels in the browser, `/sondes` for the [radiosonde station](/docs/xng/sonde-station), `/video` for analog FPV video, and a rail tab for ATCS and ITC. For Iridium, the map adds satellites, spot beams and the beam pattern.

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

Every mode and every command shares the same outputs:

```bash
--feed-airframes --station-id XX-KSEA-ACARS1   # Airframes
--udp host:5550                                # acarsdec-compatible JSON (ACARS Hub, acars_router, Desktop); dumphfdl-compatible for HFDL
--hfdl-output udp://host:5542                  # HFDL exactly as dumphfdl sends it (HFDL Observer, ACARS Hub)
--json                                         # JSON to stdout
--jsonl messages.jsonl                         # JSON lines file
--mqtt mqtt://user:pass@broker:1883            # MQTT, JSON to <prefix>/<mode>
--mqtt-topic xng                               # MQTT topic prefix
--zmq tcp://0.0.0.0:5555                       # ZMQ PUB, [mode, json] frames
--metrics 0.0.0.0:9090                         # Prometheus
--sbs 0.0.0.0:30003                            # SBS/BaseStation (Mode S, UAT and HFDL positions)
--beast 0.0.0.0:30005                          # Beast (for ADS-B partner feed clients and MLAT)
--nmea-tcp 0.0.0.0:10110                       # AIS NMEA server (OpenCPN, chart plotters)
--nmea-udp host:10110                          # AIS NMEA push
--asf2-grpc http://ingest:6001                 # asf-2.0 over gRPC
--asf2-quic ingest:6011                        # asf-2.0 over QUIC
```

**In place of dumphfdl.** `--hfdl-output` (xng 0.39 and later) takes dumphfdl's own `--output` values (`decoded:json:udp:address=127.0.0.1,port=5542`, `decoded:json:file:path=hfdl.log,rotate=daily`, `decoded:text:...`) or the short `udp://host:port` form, and can be given more than once. Programs built around dumphfdl, such as [HFDL Observer](https://codeberg.org/hfdl-observer/hfdlobserver), can run xng instead and get the same JSON. In a station file it is `hfdl-output = ["udp://127.0.0.1:5542"]` under `[outputs]`.

ACARS can be filtered by label before any output: `--filter-labels H1,Q0` keeps only those, `--exclude-labels SQ` drops them.

The local MQTT output is for your own broker (Home Assistant, Node-RED). To receive Airframes data over MQTT, see [Streaming](/api/streaming).

**asf-2.0** is xng's own multiplexed protocol: one protobuf schema carrying every channel, radio and mode over a single gRPC or QUIC connection. `xng ingest --grpc 0.0.0.0:6001 --quic 0.0.0.0:6011` is a reference server for collecting several stations of your own.

## Running your existing decoders through xng

Have a decoder you want to keep? `xng extern` wraps it, so its output gets xng's application layer (ADS-C and CPDLC decoded even from wrapped ACARS), every xng output, and Airframes feeding:

```bash
dumpvdl2 ... | xng extern --format dumpvdl2 --asf2-grpc http://ingest:6001
xng extern --format dumphfdl --feed-airframes --station-id XX-KSEA-HFDL \
    -- dumphfdl --soapysdr driver=sdrplay ...
```

Airframes records the wrapped decoder (not xng) as the source of those messages.
