---
sidebar_position: 4
title: Hardware
description: Boards, SDRs and system requirements for Airwaves OS.
---

# Hardware

## Boards

Check [Airwaves Flasher](https://flasher.airwavesos.com/) or the [image list](/docs/aros/download) for your exact model. Some boards only have images on older or development releases.

| Board | Image | Notes |
|---|---|---|
| Raspberry Pi 5, 500 or CM5 | No compatible image | The current Pi image does not support these models |
| Raspberry Pi 4 | `Rpi4b` | The all-round choice for one to three radios |
| Raspberry Pi 3 | `Rpi4b` | One or two radios on the lighter modes |
| Rock 5B | `rock-5b` | Fast; good for wideband Iridium and many radios |
| Orange Pi 5 | `orangepi5` | Fast and inexpensive |
| Mini PCs, servers (x86-64, UEFI) | `uefi-x86` | Intel N100/N150 mini PCs handle most stations; 8-core Ryzen mini PCs for wideband HFDL, Iridium and many radios. Also runs in Proxmox and VMware |

## Radios

Out of the box: RTL-SDR (Blog V3 and V4, generic RTL2832U), Airspy R2, Mini and HF+, HackRF One and HackRF Pro, SDRplay RSP1, RSP1A, RSP1B, RSP2, RSPduo, RSPdx and RSPdx-R2 (after you accept SDRplay's license; xng 0.40.0 or newer), FlightAware Pro Stick and Pro Stick Plus, and Funcube Pro and Pro+.

Plan one radio per mode on an RTL-SDR (about 2 MHz each). An Airspy R2 carries ACARS and VDL2 together, or the whole Iridium band. HFDL needs an HF-capable radio (Airspy HF+, SDRplay, RTL-SDR V4). Drone and Bluetooth modes need a HackRF of their own. Several RTL-SDRs need distinct serial numbers; setup tells you when two share one.

## System requirements

| | Minimum | Recommended |
|---|---|---|
| Memory | 2 GB | 4 GB; 8 GB for three or more radios |
| Storage | 16 GB | 32 GB or more, or an SSD |
| Network | Wi-Fi or Ethernet | Ethernet |

Several radios on one USB bus can run out of bandwidth: the SDR diagnostics page shows the load per bus. A powered USB hub helps with power, not bandwidth. For which computer suits which modes, and why HFDL, Iridium and Inmarsat want more CPU and USB than ACARS, see [Choosing a computer](/docs/hardware#choosing-a-computer).

Something that works and isn't listed? Click **Edit this page** below, or tell us on [Discord](https://discord.gg/airframes).
