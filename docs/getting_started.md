---
sidebar_position: 2
title: Getting started
description: Go from nothing to feeding Airframes - what to buy, which way to set it up, and how to check it works.
---

# Getting started

**Have a radio already?** [Try a local example](/docs/xng/examples) or [convert your decoder command](/docs/xng/migrate). If a working decoder already feeds a router, [check its destination](/docs/feeding/ingest) before adding another sender.

For a first station, start with VHF ACARS or VDL2. Use a computer and antenna you already own if they cover the band.

## 1. Get the hardware

As an Amazon Associate, Airframes earns from qualifying purchases.

| | Start with | Notes |
|---|---|---|
| **Radio** | An [RTL-SDR Blog V4](https://www.amazon.com/RTL-SDR-Blog-RTL2832U-Software-Defined/dp/B0CD745394?tag=airframes05-20) or the [Orange SDR](https://www.amazon.com/ADSBexchange-com-Orange-R860-RTL2832U-TCXO/dp/B09NJWMY56?tag=airframes05-20) | Not a 1090 MHz ADS-B dongle: those filter out VHF. One per mode is simplest; an Airspy can carry two |
| **Antenna** | A VHF antenna such as a [discone](https://www.amazon.com/Tram-1411-Discone-Scanner-Antenna/dp/B00QVNI1V0?tag=airframes05-20), or a homemade quarter-wave ground plane | Height and a clear view matter more than anything else |
| **Computer** | [Raspberry Pi 5](https://www.amazon.com/dp/B0CK2FCG1K?tag=airframes05-20) or 4 with a [proper power supply](https://www.amazon.com/Raspberry-Pi-Official-Power-Supply/dp/B0HJPK4Z77?tag=airframes05-20), or any mini PC or Linux machine | A Pi 3 handles one or two radios |

[Hardware](/docs/hardware) has more, with a [shopping list for every mode](/docs/hardware#shopping-lists-by-mode): HF, satellite, AIS, ATC and balloons.

## 2. Pick a way to set it up

| | For | Start here |
|---|---|---|
| **Airwaves OS** | A dedicated receiver, nothing to type | [Install Airwaves OS](/docs/aros/download) |
| **The installer** | A Pi or Linux machine you already use | `curl -sSL https://install.airframes.sh/installer \| bash` ([details](/docs/feeding/installer)) |
| **xng by hand** | Full control, scripts, several modes on shared radios | [xng](/docs/xng) |
| **Your own decoders** | acarsdec, dumpvdl2, dumphfdl, JAERO, AIS-catcher, auto_rx, ACARS Hub | [Ingest reference](/docs/feeding/ingest) |

Not sure? Airwaves OS on a fresh Pi or mini PC, or the installer on a machine you have. Both run [xng](/docs/xng), sign you in, and give each radio a job. [Ways to feed](/docs/feeding/how) compares them.

## 3. Choose what to receive

Start with **VHF ACARS** or **VDL2**: they need the simplest hardware and fill in the most about flights. Then add what fits your site:

- Near an airport? **[ATC audio](/docs/feeding/atc)**.
- Near the coast or a river? **[AIS](/docs/feeding/ais)**.
- Within reach of a balloon launch site? **[Radiosondes](/docs/feeding/radiosondes)**.
- Room for a long wire? **[HFDL](/docs/feeding/hfdl)**, oceanic flights from thousands of miles.
- Clear view of the sky? **[Inmarsat](/docs/feeding/inmarsat-aero)** or **[Iridium](/docs/feeding/iridium)**.

All guides: [Feeding by mode](/docs/feeding/modes).

## 4. Check it works

1. Search for your station ident on [app.airframes.io/stations](https://app.airframes.io/stations): messages should show within minutes.
2. [Claim the station](/docs/feeding/your-station) if setup didn't sign you in.
3. Turn on outage alerts so you hear when it stops.

## Need help?

[Troubleshooting](/docs/troubleshooting) covers the usual problems. Ask on [Discord](https://discord.gg/airframes) or the [forum](https://community.airframes.io); the installer's `status` report is safe to paste there.
