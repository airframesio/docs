---
sidebar_position: 3
title: Ways to feed
description: Choose how to feed Airframes - Airwaves OS, the one-line installer, xng by hand, or the decoders you already run - and compare them.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Ways to feed

There are four ways to feed Airframes. They differ in how much you set up yourself; they all end with your station on Airframes.

<div className="af-cards">
  <a className="af-card" href="/docs/aros/introduction"><strong>Airwaves OS</strong><span>A ready-made operating system for your receiver. Flash it, open a web page, pick what to receive. Nothing to type.</span></a>
  <a className="af-card" href="/docs/feeding/installer"><strong>One-line installer</strong><span>One command on a Pi or Linux PC you already use. Installs xng, signs you in, gives every SDR a job.</span></a>
  <a className="af-card" href="/docs/xng"><strong>xng by hand</strong><span>Run the decoder yourself with a station file: every mode, every radio, full control.</span></a>
  <a className="af-card" href="/docs/feeding/ingest"><strong>Your own decoders</strong><span>acarsdec, dumpvdl2, dumphfdl, JAERO, AIS-catcher, auto_rx, ACARS Hub: point them at Airframes.</span></a>
</div>

## Which one should I use?

| If you… | Use |
|---|---|
| are starting from nothing, or want a dedicated receiver box | [Airwaves OS](/docs/aros/introduction) |
| already have a Pi or Linux machine (maybe running PiAware or readsb) | [the installer](/docs/feeding/installer) |
| want several modes, shared radios, QUIC feeding, or to script it | [xng](/docs/xng) |
| already run decoders and are happy with them | [your own decoders](/docs/feeding/ingest), or let the installer [switch them to xng](/docs/feeding/installer#switching-from-acarsdec-dumpvdl2-dumphfdl-or-ais-catcher) |
| want a local message dashboard with Docker | [ACARS Hub](/docs/feeding/Docker) |

## xng or the established decoders?

[xng](/docs/xng) is the Airframes decoder: one program that decodes every mode Airframes takes (and many more) from every SDR on the station, and feeds each one to Airframes in the right format. The established decoders (acarsdec, dumpvdl2, dumphfdl, JAERO, gr-iridium, AIS-catcher, radiosonde_auto_rx) are excellent, mature tools, and Airframes takes their output as it always has.

| | xng | Established decoders |
|---|---|---|
| Programs | One for every mode | One per mode, each with its own options and output |
| Radios | Many channels per capture; several modes can share one radio | One decoder per radio |
| Feeding Airframes | Built in for supported modes, over one QUIC connection with per-feed health (per-port fallback) | A per-decoder output option, where the decoder has one |
| Decoding on your station | ACARS application layer included: CPDLC, ADS-C, OOOI, positions, weather, loadsheets | Varies (libacars for some) |
| Dashboard | Built-in live map, message browser, SDR health, ATC listening, balloon station | Separate tools (ACARS Hub, tar1090, auto_rx web UI) |
| ATC audio, STD-C, other modes | Yes | No Airframes output |
| Maturity | Newer; measured against each established decoder on real captures | Years of field use |

Where an established decoder is still ahead (for example JAERO on weak Aero signals, AIS-catcher on weak AIS, auto_rx for established tracking workflows), the mode's guide says so. The [xng site](https://xng.airframes.io/docs/compare) keeps a full mode-by-mode comparison.

## Every mode, both ways

Each guide shows xng and the alternatives side by side, with the why and how:

| Mode | xng | Alternatives | Guide |
|---|---|---|---|
| VHF ACARS | yes | acarsdec | [VHF ACARS](/docs/feeding/acars) |
| VDL Mode 2 | yes | dumpvdl2, vdlm2dec | [VDL2](/docs/feeding/vdl2) |
| HFDL | yes | dumphfdl | [HFDL](/docs/feeding/hfdl) |
| Inmarsat Aero | yes | JAERO | [Inmarsat Aero](/docs/feeding/inmarsat-aero) |
| Inmarsat STD-C | yes | none with an Airframes output | [STD-C](/docs/feeding/inmarsat-std-c) |
| Iridium | yes | gr-iridium + iridium-toolkit | [Iridium](/docs/feeding/iridium) |
| AIS | yes | AIS-catcher, rtl_ais, dAISy | [AIS](/docs/feeding/ais) |
| ATC audio | yes | none | [ATC audio](/docs/feeding/atc) |
| Radiosondes | yes (RS41, DFM, M10, M20, iMet, LMS6, MRZ, MTS01, Meisei) | radiosonde_auto_rx | [Radiosondes](/docs/feeding/radiosondes) |
| Weather observations | from any ACARS feed | from any ACARS feed | [Weather observations](/docs/feeding/weather-observations) |
| SARSAT, NAVTEX, APRS, pagers, mesh… | yes | none | [More xng modes](/docs/feeding/other-modes) |
| ADS-B, UAT | local only | readsb, PiAware | [Not ingested: send to partners](/docs/feeding/adsb) |

## Feeding other networks too

Feeding Airframes doesn't stop you feeding anyone else. xng can send the same decode to Airframes and to local tools (UDP, MQTT, NMEA, Beast); Airwaves OS has feed outputs for other aggregators; acars_router fans one decoder out to many destinations. Send each decoder's output to Airframes only once, though (see [Ingest reference](/docs/feeding/ingest#send-each-feed-once)).
