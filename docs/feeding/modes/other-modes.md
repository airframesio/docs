---
sidebar_position: 11
slug: /feeding/other-modes
title: More xng modes
description: Feed SARSAT, NAVTEX, DSC, VDES, APRS, ADS-L, rail, pager and mesh decodes to Airframes from xng over QUIC.
---

xng decodes far more than aviation datalinks. Every mode that has no older Airframes port can still reach Airframes: over xng's [QUIC feed](/docs/xng/feeding#one-connection-for-every-feed-quic), each mode is its own stream on one connection, sent in xng's own message format.

<dl className="af-facts">
  <div className="af-fact"><dt>Decoder</dt><dd>xng only</dd></div>
  <div className="af-fact"><dt>Feed to</dt><dd><code>feed.airframes.io</code> QUIC 5580 (TLS over TCP fallback)</dd></div>
  <div className="af-fact"><dt>Status</dt><dd>Stored per mode and counted per station; viewers on the platform are being built</dd></div>
</dl>

## Which modes

| Mode | `--mode` | What it is |
|---|---|---|
| COSPAS-SARSAT 406 | `sarsat` | Emergency beacons (ELT, EPIRB, PLB), with beacon ID and position |
| DSC | `dsc` | Maritime digital selective calling, including distress calls |
| NAVTEX | `navtex` | Coastal navigation and weather warnings on 518 and 490 kHz |
| VDES | `vdes` | The data channels of AIS's successor |
| APRS / AX.25 | `aprs` | Amateur radio positions, weather stations and messages, including the ISS |
| ADS-L | `ads-l` | EASA's conspicuity standard for gliders, drones and light aircraft |
| ATCS, EOT/HOT | `atcs`, `eot` | North American rail signalling and end-of-train telemetry |
| POCSAG, FLEX | `pocsag`, `flex` | Paging networks |
| Meshtastic, MeshCore | `meshtastic`, `meshcore` | LoRa mesh text and position (default public channels only) |
| DME / TACAN | `dme` | Navaid ranging pulses and Morse idents |

Each message is stored once with its mode and subtype (beacon class, packet type, pager message type and so on) and counted on your station. Some of these modes are newer in xng and validated only on synthetic signals so far; real-world reception reports help.

Modes with nothing to collect stay local: VOR, ILS and time stations (`vor`, `ils`, `time`) are decoded and shown on xng's own dashboard but never sent. ADS-B, UAT and airband are never sent this way either; see [ADS-B and UAT](/docs/feeding/adsb) and [ATC audio](/docs/feeding/atc).

## Feed them

With xng 0.35.2 or newer the QUIC feed is on by default, so a session with the mode is all it takes:

```toml
station-id = "XX-KSEA"

[outputs.airframes]
enabled = true
auto-suffix = true
# transport = "quic" is the default since xng 0.35.2; set it on older versions

[[session]]
sdr = "driver=rtlsdr,serial=00000003"
mode = "sarsat"
```

When xng connects, the Airframes feed gateway lists the modes it takes, and xng sends every listed mode. New modes start flowing as Airframes adds them, with no xng update. `xng airframes ingests` prints the list and how each of your modes would be sent.

Signing in (`xng atc login`) links the QUIC connection to your account; without it the connection is anonymous and credited by station ident.
