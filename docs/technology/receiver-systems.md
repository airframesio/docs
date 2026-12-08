---
sidebar_position: 2
---

# Receiver Systems

When building an aircraft tracking receiver system, you should first know what kind of data you are trying to receive and what your overall goals are.

## Choosing a starting point

If you're new to the hobby, start with **VHF ACARS or VDL2**. These require the least hardware investment (a single RTL-SDR and a basic VHF antenna) and will produce results quickly if you're near an airport or flight path. VDL2 typically produces more messages than VHF ACARS in busy areas.

If you want to track oceanic flights, **HFDL** is the most accessible option — it also uses a single SDR but with an HF antenna, and can receive position data from aircraft thousands of miles away.

**SATCOM** (Inmarsat AERO and Iridium) needs an L-band antenna and LNA, and for Iridium a wideband radio. It is best tackled after you have experience with the simpler modes.

Not only aircraft: an RTL-SDR can also put **ATC audio**, **ships (AIS)** or **weather balloons** on Airframes. See [Feeding by mode](/docs/feeding/modes).

:::tip One decoder for all of it
The tables below name one decoder per mode. [xng](/docs/xng) runs every mode from one program, and can share one radio between modes whose channels fit in its capture (ACARS and VDL2 on an Airspy R2, AIS and sondes beside other modes). [Airwaves OS](/docs/aros/introduction) and the [installer](/docs/feeding/installer) plan which radio does what for you.
:::

## Introductory/Exploratory System

Low cost, low commitment setups for getting started.

### Single SDR

A single SDR system requires you to pick one network to receive from. This is ideal if you want to minimize cost or are running on very limited hardware.

| Network | What you'll receive | Decoder | Antenna |
|---------|-------------------|---------|---------|
| ACARS | VHF ACARS messages from nearby aircraft | [xng](/docs/xng) or [acarsdec](/docs/decoders/install-acarsdec) | VHF whip, collinear or discone |
| VDL2 | VDL Mode 2 digital messages | [xng](/docs/xng) or [dumpvdl2](/docs/decoders/install-dumpvdl2) | VHF whip, collinear or discone |
| HFDL | HF data link from oceanic/remote aircraft | [xng](/docs/xng) or [dumphfdl](/docs/decoders/install-dumphfdl) | HF wire or loop antenna |
| ATC | Live tower, approach and center audio | [xng](/docs/feeding/atc) | VHF airband or discone |
| AIS | Ship positions and details | [xng or AIS-catcher](/docs/feeding/ais) | Marine VHF |
| Radiosondes | Weather balloon flights | [xng or radiosonde_auto_rx](/docs/feeding/radiosondes) | 400 MHz ground plane |
| AERO | Inmarsat satellite ACARS | [xng or JAERO](/docs/feeding/inmarsat-aero) | L-band patch + LNA (C-band needs a dish) |
| AoI | ACARS over Iridium | [xng or iridium-toolkit](/docs/feeding/iridium) | L-Band patch/helix + LNA |

### Double SDR

Two SDRs let you receive from two networks simultaneously. Popular combinations:

| Combination | Why this combo |
|------------|----------------|
| **ACARS + VDL2** | Maximum VHF coverage — captures both legacy and modern messages. Most popular starter combo. |
| **ACARS + HFDL** | Local VHF messages plus oceanic HF coverage |
| **VDL2 + HFDL** | High-volume digital VHF plus oceanic |
| **HFDL + HFDL** | Monitor two different HFDL ground stations simultaneously for broader HF coverage |
| **VDL2 + ATC** | Datalink plus live tower audio near an airport |
| **ACARS + AIS** | Aircraft plus ships, for coastal sites |

## Experienced Hobbyist System

For expanding coverage and contributing more data to the network.

### Triple SDR

Most computers can handle three SDRs, but a Raspberry Pi 3 may struggle. A Pi 4/5 or x86 mini PC is recommended.

| Combination | What it covers |
|------------|----------------|
| **ACARS + VDL2 + HFDL** | The "complete VHF + HF" setup — captures everything within VHF range plus oceanic HFDL |
| **ACARS + VDL2 + AERO** | VHF + satellite for maximum aircraft visibility |
| **VDL2 + HFDL + AERO** | Digital-focused with satellite coverage |

### Quadruple SDR and Beyond

Four or more SDRs require a capable system — a Raspberry Pi 4/5 with active cooling or an x86 mini PC like the [TRIGKEY N100](/docs/hardware). The USB bandwidth and CPU requirements increase significantly with each additional SDR.

At this level, [xng](/docs/xng) with a station file (or [Airwaves OS](/docs/aros/introduction)) keeps every radio in one process with one dashboard. If you prefer separate decoders, [Docker and ACARS Hub](/docs/feeding/Docker) make them easier to manage.

## Hardware recommendations

See the [Hardware](/docs/hardware) page for specific SDR, computer, antenna, and accessory recommendations.
