---
sidebar_position: 1
slug: /xng
title: xng
description: xng is the Airframes decoder - one native program for ACARS, VDL2, HFDL, SATCOM, AIS, airband voice, radiosondes and more, on every SDR you own.
---

# xng

**xng** is the Airframes decoder: one native program that decodes the whole aviation and maritime radio stack, and many other modes, from every SDR on your station, and feeds each one to Airframes. It replaces acarsdec, vdlm2dec, dumpvdl2, dumphfdl, JAERO, Scytale-C, gr-iridium, iridium-toolkit, AIS-catcher, radiosonde_auto_rx and dump1090 with decoders that share one capture, one message model, one set of outputs and one dashboard.

It is open source (MIT or Apache-2.0), written in Rust, and runs on Linux (x86-64, arm64, armhf), macOS (Apple Silicon) and Windows. Source and releases: [github.com/airframesio/xng](https://github.com/airframesio/xng). Mode-by-mode comparisons with the established decoders: [xng.airframes.io](https://xng.airframes.io).

<div className="af-cards">
  <a className="af-card" href="/docs/xng/install"><strong>Install</strong><span>Packages for Debian, Ubuntu and Pi OS, tarballs, macOS, Windows, Docker, and the desktop app.</span></a>
  <a className="af-card" href="/docs/xng/first-steps"><strong>First steps</strong><span>Find your radios, scan for signals, qualify a site, watch it live.</span></a>
  <a className="af-card" href="/docs/xng/station-file"><strong>Station file</strong><span>Every radio and mode in one file; several modes on one radio.</span></a>
  <a className="af-card" href="/docs/xng/feeding"><strong>Feeding Airframes</strong><span>Per-mode ingests, the QUIC feed, station names and UUIDs.</span></a>
  <a className="af-card" href="/docs/xng/dashboard"><strong>Dashboard and outputs</strong><span>Live map and messages in the browser; JSON, MQTT, NMEA, Beast and more.</span></a>
  <a className="af-card" href="/docs/xng/sonde-station"><strong>Radiosonde station</strong><span>Balloon history, landing prediction, Skew-T, SondeHub and APRS uploads.</span></a>
</div>

## Why xng

| | Established tools | xng |
|---|---|---|
| **Decoders** | One program per mode, each with its own options, output format and quirks | One program, one set of options, every mode |
| **Radios** | One SDR per decoder | Many channels from one capture. One RTL-SDR watches a dozen ACARS channels; ACARS and VDL2 share one Airspy |
| **Decoding** | libacars added on, or nothing | The ACARS application layer is built in for every carrier (VHF, VDL2, HFDL, Aero, Iridium): ADS-C, CPDLC as readable text, OOOI times, positions, weather observations, loadsheets, gates, maintenance reports, multi-block reassembly |
| **Outputs** | Per-tool formats | Console, JSON, acarsdec-compatible UDP, Airframes feeding, MQTT, ZMQ, NMEA, SBS, Beast, Prometheus metrics, identical for every mode |
| **Tools** | None | Scanner that proposes a ready-to-run setup, site survey with gain tuning, a terminal UI with spectrum and waterfall, a web dashboard, self-test |
| **Validation** | Varies | Every decoder is checked against real off-air recordings or the reference implementation's test vectors, with a benchmark gate in CI |

On shared off-air benchmark captures xng **beats dumpvdl2 on VDL2** (44 frames to 41) and **gr-iridium on Iridium** (758 to 573), and reaches **97–99% of dumphfdl, readsb, dump1090-fa and AIS-catcher** while finding frames they miss. Where an established decoder is still ahead, the [mode guides](/docs/feeding/modes) say so.

## Modes

| Mode | `--mode` | Band | Airframes |
|---|---|---|---|
| VHF ACARS | `acars` | 118–137 MHz | [Fed](/docs/feeding/acars) |
| VDL Mode 2 | `vdl2` | 136.6–137 MHz | [Fed](/docs/feeding/vdl2) |
| HFDL | `hfdl` | 2.8–22 MHz | [Fed](/docs/feeding/hfdl) |
| Inmarsat Aero L-band, C-band | `aero`, `aero-c` | 1545–1547 MHz | [Fed](/docs/feeding/inmarsat-aero) |
| Inmarsat STD-C / EGC | `std-c` | 1537–1542 MHz | [Fed over QUIC](/docs/feeding/inmarsat-std-c) |
| Iridium | `iridium` | 1616–1626.5 MHz | [Fed](/docs/feeding/iridium) |
| AIS | `ais` | 156–162 MHz | [Fed](/docs/feeding/ais) |
| Airband voice | `airband` | 118–137 MHz (any AM/NFM voice) | [ATC network](/docs/feeding/atc) |
| Radiosondes (Vaisala, Graw, Meteomodem, InterMet, Lockheed Martin, Meisei and more) | `sonde` | 400–406 MHz, 1680 MHz | [Fed](/docs/feeding/radiosondes) |
| SARSAT 406, DSC, NAVTEX, VDES | `sarsat`, `dsc`, `navtex`, `vdes` | various | [Over QUIC](/docs/feeding/other-modes) |
| APRS, ADS-L, POCSAG, FLEX, Meshtastic, MeshCore | `aprs`, `ads-l`, `pocsag`, `flex`, `meshtastic`, `meshcore` | various | [Over QUIC](/docs/feeding/other-modes) |
| ATCS, EOT/HOT (rail), DME/TACAN | `atcs`, `eot`, `dme` | various | [Over QUIC](/docs/feeding/other-modes) |
| Mode S / ADS-B, UAT | `adsb`, `uat` | 1090, 978 MHz | [Local only, to partners](/docs/feeding/adsb) |
| VOR, ILS, time stations | `vor`, `ils`, `time` | various | Local only |

Some of the newer modes are validated only on synthetic signals so far. The [xng site](https://xng.airframes.io/docs/modes) tracks each mode's validation.

## Supported radios

| Device | `--sdr` | Notes |
|---|---|---|
| RTL-SDR | `driver=rtlsdr` | The budget workhorse for VHF; with an L-band antenna and LNA, also Aero, STD-C and Iridium. Use `serial=` to pick one of several |
| Airspy R2 / Mini | `driver=airspy` | Native backend. 10 MS/s (R2) holds ACARS and VDL2 together, or the whole Iridium band. `bias=1` powers an LNA |
| Airspy HF+ / Discovery | `driver=airspyhf` | Native backend, the classic HFDL receiver |
| SDRplay RSP | `driver=sdrplay` | Through SoapySDR |
| Anything else | its SoapySDR driver | HackRF, LimeSDR, USRP, BladeRF… |

`--gain` is in dB everywhere; leave it out for hardware AGC.

## Easier ways to run it

You don't have to run xng by hand. [Airwaves OS](/docs/aros/introduction) uses xng as its default feeder, and the [installer](/docs/feeding/installer) sets it up as a service on any Linux machine, both with a station file written for your radios.
