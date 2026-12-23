---
sidebar_position: 1
title: How feeding works
description: What feeding Airframes means, what your station sends, and what happens to it after it arrives.
---

# How feeding works

**Feeding** means receiving radio signals with your own antenna and SDR, decoding them on your own computer, and sending the decoded messages to Airframes. Your setup is a **station** (or **feeder**), and what it sends is its **feed**.

```
Aircraft, ships, balloons ──radio──► antenna ──► SDR ──► decoder (xng, acarsdec, …) ──internet──► Airframes
```

1. An aircraft, ship, balloon or controller transmits: a datalink message, an AIS report, a sonde frame, a voice call.
2. Your antenna and SDR receive it.
3. A decoder on your computer turns the signal into structured data. [xng](/docs/xng) does every mode in one program; there are established single-mode decoders too.
4. The decoder sends it to Airframes: to `feed.airframes.io` for data, or to the ATC ingest for audio.
5. Airframes checks, deduplicates, decodes and stores it, and it shows up on the web app, the apps, the maps and the API within seconds.

## What your station sends

- **The decoded message**, in the decoder's own format (acarsdec JSON, dumpvdl2 JSON, AIS-catcher JSON, and so on) or xng's.
- **Reception details**: frequency, signal and noise level, time of reception.
- **Your station ident** (for example `XX-KSEA-ACARS`), and with xng a station UUID that keeps your station's history when you rename it.

It never sends anything about you beyond what you configure, plus what every network connection carries: your public IP address, which also lets you claim the station from the same network. The station position you give is used for coverage and range; on public pages it is rounded.

## What happens on Airframes

1. **Station.** The message is credited to your station. A new ident creates a station on first contact; you then [claim it](/docs/feeding/your-station).
2. **Deduplication.** When several stations hear the same transmission, Airframes stores it once and records every station that heard it.
3. **Enrichment.** The aircraft (registration, ICAO address, type), the airline and the flight are attached from reference data.
4. **Decoding.** Message text is decoded into events: OOOI and gate times, positions, ETAs, route plans, CPDLC clearances, D-ATIS, weather observations, loadsheets, maintenance reports.
5. **Distribution.** It appears in live views, search, flight pages, the [API](/api) and streaming, and counts toward your station's stats and patches.

## Which modes

Airframes takes VHF ACARS, VDL2, HFDL, Inmarsat Aero and STD-C, Iridium, AIS, radiosondes and ATC audio, plus many more modes from xng. **It does not ingest ADS-B or UAT**; send those to our [partner networks](/docs/feeding/adsb), or compare every ADS-B network on [ADSB.world](https://adsb.world/). Each mode has a guide under [Feeding by mode](/docs/feeding/modes).
