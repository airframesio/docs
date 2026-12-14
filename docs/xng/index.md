---
sidebar_position: 1
slug: /xng
title: xng
description: xng is the Airframes decoder - one native program for ACARS, VDL2, HFDL, SATCOM, AIS, airband voice, radiosondes, rail, paging, mesh, drones and more, on every SDR you own.
---

# xng

**xng** is the Airframes decoder: one native program that decodes the whole aviation and maritime radio stack, and many other modes (rail, paging, mesh networks, navaids, drones), from every SDR on your station, and feeds each one to Airframes. It replaces acarsdec, vdlm2dec, dumpvdl2, dumphfdl, JAERO, Scytale-C, gr-iridium, iridium-toolkit, AIS-catcher, radiosonde_auto_rx and dump1090 with decoders that share one capture, one message model, one set of outputs and one dashboard.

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

On shared off-air benchmark captures, xng (0.38 and later) decodes as much as or more than the established decoder in every mode measured, usually with less CPU:

| Mode | Reference decoder | Reference | xng |
|---|---|---:|---:|
| VDL2 | dumpvdl2 | 41 frames | **44** |
| HFDL (21931 kHz) | dumphfdl 1.7.0 | 37 frames | **38**, at about half the CPU |
| VHF ACARS | acarsdec 3.7 | 18 frames | **18**; 13 to 7 with noise added |
| Inmarsat Aero 600 bps | JAERO | 30 | **36** |
| Iridium (IDA frames) | gr-iridium | 573 | **758** |
| AIS | AIS-catcher (default model) | 80 messages | **87**, in about 60% of its CPU |
| Mode S at 2.4 MS/s (to partners) | readsb | 171 unique frames | **185** |
| Airband voice (calls found) | RTLSDR-Airband 7.0.1 | 11 of 23 | **23 of 23** |
| APRS (WA8LMF test CD track 1) | Dire Wolf 1.7 | 1035 | **1038** |

The one gap left: on very dense ADS-B traffic xng still uses several times readsb's CPU. The [xng site](https://xng.airframes.io) has every comparison, and the [mode guides](/docs/feeding/modes) say where an established decoder is still the better pick.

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
| APRS, ADS-L, FANET, POCSAG, FLEX, Meshtastic, MeshCore | `aprs`, `ads-l`, `fanet`, `pocsag`, `flex`, `meshtastic`, `meshcore` | various | [Over QUIC](/docs/feeding/other-modes) |
| Rail: ATCS, ITC (220 MHz PTC), EOT/HOT | `atcs`, `itc`, `eot` | various | [Over QUIC](/docs/feeding/other-modes) |
| Drones: Remote ID (Wi-Fi, Bluetooth), DJI DroneID, drone control links, RF fingerprinting, analog FPV video | `rid-wifi`, `rid-bt`, `dji-droneid`, `drone-link`, `drone-rf`, `fpv`, `analog-video` | 2.4, 5.8 GHz and others | [Over QUIC, when you allow it](/docs/feeding/other-modes#drones) |
| Bluetooth LE, Bluetooth 5 long range, Bluetooth Classic | `ble`, `ble5`, `bt-classic` | 2.4 GHz | Local only |
| Mode S / ADS-B, UAT | `adsb`, `uat` | 1090, 978 MHz | [Local only, to partners](/docs/feeding/adsb) |
| DME/TACAN, VOR, ILS, time stations | `dme`, `vor`, `ils`, `time` | various | Local only |

The drone and Bluetooth modes need a wideband radio such as a HackRF, since they watch 20 MHz or more of the 2.4 or 5.8 GHz band.

Some of the newer modes are validated only on synthetic signals so far. The [xng site](https://xng.airframes.io/docs/modes) tracks each mode's validation.

## Supported radios

| Device | `--sdr` | Notes |
|---|---|---|
| RTL-SDR | `driver=rtlsdr` | The budget workhorse for VHF; with an L-band antenna and LNA, also Aero, STD-C and Iridium. Use `serial=` to pick one of several |
| Airspy R2 / Mini | `driver=airspy` | Native backend. 10 MS/s (R2) holds ACARS and VDL2 together, or the whole Iridium band; the Mini runs 6 or 3 MS/s. `bias=1` powers an LNA |
| Airspy HF+ / Discovery | `driver=airspyhf` | Native backend, the classic HFDL receiver |
| SDRplay RSP1, RSP1A, RSP1B, RSP2, RSPduo, RSPdx, RSPdx-R2 | `driver=sdrplay` | Through SoapySDR and SDRplay's API (see [Install](/docs/xng/install#sdrplay-radios)). Automatic gain, or `gain.IFGR=` and `gain.RFGR=`; `antenna=Antenna B` on the RSP2 and RSPdx, `set.rfnotch_ctrl=true` for the FM notch |
| HackRF One, HackRF Pro | `driver=hackrf` | Through SoapySDR. No automatic gain: xng sets the amplifier, LNA and VGA per mode (L-band 14/40/20 dB) unless you give `gain.AMP=`, `gain.LNA=`, `gain.VGA=`. Runs at 8 MS/s or more (10 for Iridium) |
| Anything else | its SoapySDR driver | LimeSDR, USRP, BladeRF, FOBOS… |

`--gain` is in dB everywhere; leave it out for hardware AGC. `bias=1` powers an LNA or active antenna over the coax on the Airspy, HackRF, SDRplay and RTL-SDR Blog radios, and `bandwidth=8M` sets a SoapySDR radio's analog filter.

**Wide captures.** Airband voice takes captures of any width since xng 0.39.1: a 20, 40 or 80 MS/s radio watches dozens of channels at once (12 channels cost about a fifth of a core at 20 MS/s and two thirds at 80 MS/s on a modern x86 core).

## Easier ways to run it

You don't have to run xng by hand. [Airwaves OS](/docs/aros/introduction) uses xng as its default feeder, and the [installer](/docs/feeding/installer) sets it up as a service on any Linux machine, both with a station file written for your radios.
