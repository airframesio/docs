---
sidebar_position: 11
slug: /feeding/other-modes
title: More xng modes
description: Feed SARSAT, NAVTEX, DSC, VDES, APRS, ADS-L, FANET, rail, pager, mesh and drone decodes to Airframes from xng over QUIC.
---

xng decodes far more than aviation datalinks. For supported modes without an older Airframes port, use xng's [QUIC feed](/docs/xng/feeding#one-connection-for-every-feed-quic). Each mode uses a separate stream.

<dl className="af-facts">
  <div className="af-fact"><dt>Decoder</dt><dd>xng only</dd></div>
  <div className="af-fact"><dt>Feed to</dt><dd><code>feed.airframes.io</code> QUIC 5580 (TLS over TCP fallback)</dd></div>
  <div className="af-fact"><dt>Status</dt><dd>Stored per mode and counted per station; viewers on the platform are being built</dd></div>
</dl>

## Which modes

Run `xng airframes ingests` on the receiver. Only enable feeds you intend to share. A decoder can work locally even when there is no matching gateway ingest. Check ITC and FANET in particular before expecting station counts. The same applies to the FT8, FT4 and WSPR modes introduced in 0.42.

| Mode | `--mode` | What it is |
|---|---|---|
| COSPAS-SARSAT 406 | `sarsat` | Emergency beacons (ELT, EPIRB, PLB), with beacon ID and position |
| DSC | `dsc` | Maritime digital selective calling, including distress calls |
| NAVTEX | `navtex` | Coastal navigation and weather warnings on 518 and 490 kHz |
| VDES | `vdes` | The data channels of AIS's successor |
| APRS / AX.25 | `aprs` | Amateur radio positions, weather stations and messages, including the ISS |
| ADS-L | `ads-l` | EASA's conspicuity standard for gliders, drones and light aircraft |
| FANET | `fanet` | Paragliders, hang gliders, UAVs and weather stations on 868 and 920 MHz LoRa |
| ATCS, EOT/HOT | `atcs`, `eot` | North American rail signalling and end-of-train telemetry |
| ITC | `itc` | The 220 MHz radio of US rail positive train control: wayside signal and switch status, base station beacons, time |
| POCSAG, FLEX | `pocsag`, `flex` | Paging networks |
| Meshtastic, MeshCore | `meshtastic`, `meshcore` | LoRa mesh text and position (default public channels only) |
| DME / TACAN | `dme` | Navaid ranging pulses and Morse idents |

For accepted feeds, each message is stored once with its mode and subtype (beacon class, packet type, pager message type and so on) and counted on your station. Some of these modes are newer in xng and validated only on synthetic signals so far; real-world reception reports help.

Modes with nothing to collect stay local: VOR, ILS and time stations (`vor`, `ils`, `time`) are decoded and shown on xng's own dashboard but never sent. ADS-B, UAT and airband are never sent this way either; see [ADS-B and UAT](/docs/feeding/adsb) and [ATC audio](/docs/feeding/atc).

## Drones

xng finds drones several ways, each on a HackRF (or another radio that captures 20 MHz or more at 2.4 or 5.8 GHz) of its own:

| Mode | What it finds |
|---|---|
| `rid-wifi`, `rid-bt` | Drone Remote ID broadcasts (ASTM F3411, EN 4709-002, the French beacon) over Wi-Fi and Bluetooth: the drone's serial, position, altitude, speed and the pilot's position |
| `dji-droneid` | DJI DroneID on OcuSync links: drone and pilot positions |
| `drone-link` | Drone control and video links without decoding them (OcuSync-type OFDM, ExpressLRS, Crossfire, FrSky, FlySky, Spektrum); Wi-Fi and Bluetooth traffic is handed to the Remote ID decoders |
| `drone-rf` | Names the drone or controller (37 devices, 45 profiles) from how it transmits, even on encrypted links |
| `fpv`, `analog-video` | Analog FPV video transmitters on 5.8 and 1.2/1.3 GHz, with the picture live on the xng dashboard |

Drones show up in the Drones list of xng's dashboard. xng shares drone detections with Airframes only when you allow it (`drones = true` under `[outputs.airframes]`, off by default in the station file, or the drones switch on the Airwaves OS **Feed Airframes** page), and only once the feed gateway lists them, so they start flowing by themselves when Airframes takes them.

Remote ID read live from a Wi-Fi adapter (`xng wifi`) or from a Bluetooth sniffer's capture as it is written (`xng decode --mode rid-bt`) is shared the same way from xng 0.44.0: add `--feed-airframes --airframes-drones`. Earlier versions sent nothing from these commands. Leave the feed flags off when you replay an old capture file. Each detection goes in full, and `rid-wifi` includes access points that look drone-made by their name or maker even without Remote ID. `xng ble-sniff` never feeds Airframes.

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
