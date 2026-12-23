---
sidebar_position: 1
slug: /xng
title: xng
description: xng is the Airframes decoder - one native program for ACARS, VDL2, HFDL, SATCOM, AIS, airband voice, radiosondes, rail, paging, mesh, drones and more, on every SDR you own.
---

# xng

**xng** is the Airframes decoder: one native program that decodes the whole aviation and maritime radio stack, and many other modes (rail, paging, mesh networks, navaids, drones), from every SDR on your station, and feeds supported modes to Airframes. It replaces acarsdec, vdlm2dec, dumpvdl2, dumphfdl, JAERO, Scytale-C, gr-iridium, iridium-toolkit, AIS-catcher, radiosonde_auto_rx and dump1090 with decoders that share one capture, one message model, one set of outputs and one dashboard.

It is open source (MIT or Apache-2.0), written in Rust, and runs on Linux (x86-64, arm64, armhf), macOS (Apple Silicon) and Windows. Source and releases: [github.com/airframesio/xng](https://github.com/airframesio/xng). Mode-by-mode comparisons with the established decoders: [xng.airframes.io](https://xng.airframes.io).

<div className="af-cards">
  <a className="af-card" href="/docs/xng/install"><strong>Install</strong><span>Packages for Debian, Ubuntu and Pi OS, tarballs, macOS, Windows, Docker, and the desktop app.</span></a>
  <a className="af-card" href="/docs/xng/first-steps"><strong>First steps</strong><span>Find your radios, scan for signals, qualify a site, watch it live.</span></a>
  <a className="af-card" href="/docs/xng/examples"><strong>Common tasks</strong><span>See a message, save it, open a dashboard and verify delivery.</span></a>
  <a className="af-card" href="/docs/xng/migrate"><strong>Switch decoders</strong><span>Convert your command and keep HFDL Observer, ACARS Hub or a chart plotter.</span></a>
  <a className="af-card" href="/docs/xng/station-file"><strong>Station file</strong><span>Every radio and mode in one file; several modes on one radio.</span></a>
  <a className="af-card" href="/docs/xng/feeding"><strong>Feeding Airframes</strong><span>Per-mode ingests, the QUIC feed, station names and UUIDs.</span></a>
  <a className="af-card" href="/docs/xng/dashboard"><strong>Dashboard and outputs</strong><span>Live map and messages in the browser; JSON, MQTT, NMEA, Beast and more.</span></a>
  <a className="af-card" href="/docs/xng/sonde-station"><strong>Radiosonde station</strong><span>Balloon history, landing prediction, Skew-T, SondeHub and APRS uploads.</span></a>
</div>

## Upgrading to 0.44.0

Run `xng --version` on the receiver, then check the [release files](https://github.com/airframesio/xng/releases/tag/v0.44.0). [Airwaves OS 1.0.81](https://github.com/airframesio/airwaves-os/releases/tag/v1.0.81) includes xng 0.44.0. Check **My apps** for the version running on your device.

- **0.44.0** shows [another receiver's aircraft](/docs/xng/dashboard#aircraft-from-another-receiver) on the dashboard with `--beast-in`. It puts [airband voice on the shared capture](/docs/xng/station-file#several-modes-on-one-radio) beside ACARS and VDL2 and keeps sharing at 40 to 80 MS/s. The native Airspy R2 and Mini now take `ppm=`. The Docker images open the Airspy HF+ natively. `xng wifi`, `xng extern` and `xng ble-sniff` drive [every output](/docs/xng/dashboard#outputs), drone detections from captures [reach Airframes when you allow it](/docs/feeding/other-modes#drones), and an unreachable MQTT broker no longer holds up a stop. Station files with a [feed target that could never deliver](/docs/xng/feeding#several-destinations-per-mode) are now refused at startup, so run `xng station` by hand once after updating.
- **0.43.2** preserves RS41 GPS or UTC time for [SondeHub](/docs/xng/sonde-station), improves DFM-17 identification, processes queued samples on a graceful stop and corrects Aero resynchronization.
- **0.43.1** shares a front end across multiple Aero P-channels or multiple STD-C carriers. It also corrects Iridium broadcast and expiry times.
- **0.43.0** adds [Iridium channel metadata](/docs/feeding/iridium#streams), improves ACARS and VDL2 recovery and reduces duplicate work on shared radios. Failed station sessions now return a nonzero exit status.
- **Coming from 0.40 or earlier?** Check converter offsets, [retired outputs](/docs/xng/dashboard) and the new FT8, FT4 and WSPR modes. The Airframes feed gateway remains supported.

## Why xng

| | Established tools | xng |
|---|---|---|
| **Decoders** | One program per mode, each with its own options, output format and quirks | One program, one set of options, every mode |
| **Radios** | One SDR per decoder | Many channels from one capture. One RTL-SDR watches a dozen ACARS channels; ACARS and VDL2 share one Airspy |
| **Decoding** | libacars added on, or nothing | The ACARS application layer is built in for every carrier (VHF, VDL2, HFDL, Aero, Iridium): ADS-C, CPDLC as readable text, OOOI times, positions, weather observations, loadsheets, gates, maintenance reports, multi-block reassembly |
| **Outputs** | Per-tool formats | Console, JSON, acarsdec-compatible UDP, Airframes feeding, MQTT, ZMQ, NMEA, SBS, Beast, Prometheus metrics, identical for every mode |
| **Tools** | None | Scanner that proposes a ready-to-run setup, site survey with gain tuning, a terminal UI with spectrum and waterfall, a web dashboard, self-test |
| **Validation** | Varies | Every decoder is checked against real off-air recordings or the reference implementation's test vectors, with a benchmark gate in CI |

These results come from specific recordings and decoder versions. They are useful for comparison, but your antenna, sample rate and local traffic affect the result.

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

On very dense ADS-B traffic xng still uses several times readsb's CPU. The [xng site](https://xng.airframes.io) has every comparison, and the [mode guides](/docs/feeding/modes) say where an established decoder is still the better pick.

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
| Rail ATCS and EOT/HOT | `atcs`, `eot` | various | [Over QUIC](/docs/feeding/other-modes) |
| Drones: Remote ID (Wi-Fi, Bluetooth), DJI DroneID, drone control links, RF fingerprinting, analog FPV video | `rid-wifi`, `rid-bt`, `dji-droneid`, `drone-link`, `drone-rf`, `fpv` | 2.4, 5.8 GHz and others | [Over QUIC, when you allow it](/docs/feeding/other-modes#drones) |
| Analog FPV video | `analog-video` | 1.2, 1.3 and 5.8 GHz | Local picture only |
| Bluetooth LE, Bluetooth 5 long range, Bluetooth Classic | `ble`, `ble5`, `bt-classic` | 2.4 GHz | Local only |
| Mode S / ADS-B, UAT | `adsb`, `uat` | 1090, 978 MHz | [Local only, to partners](/docs/feeding/adsb) |
| DME/TACAN | `dme` | UHF | [Over QUIC](/docs/feeding/other-modes) |
| VOR, ILS, time stations | `vor`, `ils`, `time` | various | Local only |
| FANET and rail ITC | `fanet`, `itc` | various | Check `xng airframes ingests` before feeding |
| Amateur weak signals | `ft8`, `ft4`, `wspr` | HF | [Local decoding](https://xng.airframes.io/docs/modes/) |

Run `xng airframes ingests` to see the current list. Some drone modes need a wideband SDR. Remote ID also accepts Wi-Fi and Bluetooth captures. Analog video pictures stay local.

Some of the newer modes are validated only on synthetic signals so far. The [xng site](https://xng.airframes.io/docs/modes) tracks each mode's validation.

## Supported radios

| Device | `--sdr` | Notes |
|---|---|---|
| RTL-SDR | `driver=rtlsdr` | The budget workhorse for VHF; with an L-band antenna and LNA, also Aero, STD-C and Iridium. Use `serial=` to pick one of several |
| Airspy R2 / Mini | `driver=airspy` | Native backend. 10 MS/s (R2) holds ACARS and VDL2 together, or most of the Iridium band; the Mini runs 6 or 3 MS/s. `bias=1` powers an LNA, `ppm=` corrects the tuning |
| Airspy HF+ / Discovery | `driver=airspyhf` | Native backend, the classic HFDL receiver |
| SDRplay RSP1, RSP1A, RSP1B, RSP2, RSPduo, RSPdx, RSPdx-R2 | `driver=sdrplay` | Through SoapySDR and SDRplay's API (see [Install](/docs/xng/install#sdrplay-radios)). Automatic gain, or `gain.IFGR=` and `gain.RFGR=`; `antenna=Antenna B` on the RSP2 and RSPdx, `set.rfnotch_ctrl=true` for the FM notch |
| HackRF One, HackRF Pro | `driver=hackrf` | Through SoapySDR or a source build with `--features hackrf`. No automatic gain: xng sets the amplifier, LNA and VGA per mode (L-band 14/40/20 dB) unless you give `gain.AMP=`, `gain.LNA=`, `gain.VGA=`. Runs at 8 MS/s or more (10 for Iridium) |
| Anything else | its SoapySDR driver | LimeSDR, USRP, BladeRF, FOBOS… |

Use `--gain` in dB where supported. Native Airspy Mini and R2 also accept `driver=airspy,linearity=12`, `sensitivity=12` or separate `lna`, `mixer` and `vga` levels. Those override `--gain`.

**External converters.** With a 125 MHz Ham It Up, use `driver=rtlsdr,offset=125M` and enter actual HF frequencies. Omit the offset when connecting directly to a V4’s built-in HF input.

**Clock correction.** `ppm=` corrects a radio's clock error on SoapySDR radios, the HackRF and, from xng 0.44.0, the native Airspy R2 and Mini (between -200 and 200). On the native Airspy and HackRF backends it is the radio's error: when carriers read 2 ppm high, use `ppm=-2`. On the Airspy it corrects the tuning only, so a channel far from the center of a wide capture keeps a small error. The Airspy HF+ has no `ppm`; use `offset=` only for a converter.

**Antenna power.** `bias=1` powers an LNA or active antenna over the coax on the Airspy, HackRF, SDRplay and RTL-SDR Blog radios, and `bandwidth=8M` sets a SoapySDR radio's analog filter.

**Wide captures.** Airband voice takes captures of any width since xng 0.39.1: a 20, 40 or 80 MS/s radio watches dozens of channels at once (12 channels cost about a fifth of a core at 20 MS/s and two thirds at 80 MS/s on a modern x86 core). From xng 0.44.0, ACARS, VDL2 and airband sessions on one radio share the wideband work at these rates too: in a bench test of 14 ACARS, 6 VDL2 and 25 airband channels at 64 MS/s, that took about three quarters of a core where it took two and a half before.

## Easier ways to run it

You don't have to run xng by hand. [Airwaves OS](/docs/aros/introduction) uses xng as its default feeder, and the [installer](/docs/feeding/installer) sets it up as a service on any Linux machine, both with a station file written for your radios.
