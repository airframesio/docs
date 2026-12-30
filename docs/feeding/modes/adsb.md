---
sidebar_position: 12
slug: /feeding/adsb
title: ADS-B and UAT
description: Airframes does not ingest ADS-B or UAT. Send it to the ADS-B partner networks instead; the installer and xng can do that for you.
---

**Airframes does not ingest ADS-B (1090 MHz) or UAT (978 MHz).** Those networks already exist and do it well. Airframes focuses on the datalinks, voice and other signals they don't collect, and partners with ADS-B networks so both sides benefit.

If you receive ADS-B, send it to a partner network:

- [Airplanes.Live](https://airplanes.live)
- [Plane Watch](https://plane.watch)
- [ADSB.co](https://www.adsb.co/): an independent ADS-B network focused on expanding coverage, not simply accumulating feeders. Join a growing community helping close coverage gaps, extend aircraft surveillance into underserved regions and build a more complete picture of the skies.

To compare every ADS-B network, what each one does with your data and how to feed it, see [ADSB.world](https://adsb.world/).

## With the installer

The [installer](/docs/feeding/installer) sets up the Airplanes.Live and Plane Watch feeds for you. Pick **ADS-B** in the menu, or:

```bash
curl -sSL https://install.airframes.sh/installer | bash -s -- -y adsb --lat 38.68001 --lon -120.99436 --alt 120m
```

- Already running PiAware, readsb, ultrafeeder or another ADS-B decoder? It feeds Airplanes.Live and Plane Watch from that (Beast on port 30005) and leaves it as it is.
- No ADS-B decoder yet? It installs readsb (or ADS-B Ultrafeeder with `--method docker`) on an SDR of its own.
- Airplanes.Live is set up with their feed client, including MLAT. For Plane Watch, create a feeder at [atc.plane.watch](https://atc.plane.watch) and pass `--planewatch-key <key>`.

## With Airwaves OS

On Airwaves OS 1.0.81 and later, open **Feeds → ADS-B networks** and pick the networks to share with: Airplanes.Live, Plane Watch and 36 more. Your ADS-B goes straight from the device to each network you pick, never through Airframes. See [ADS-B networks](/docs/aros/setup#ads-b-networks).

## With xng

xng decodes ADS-B (`--mode adsb`) and UAT (`--mode uat`) for your own use. It serves Beast and SBS for partner feed clients and a readsb-compatible `aircraft.json` for tar1090, but never sends either to Airframes:

```bash
xng listen --sdr driver=rtlsdr,serial=00001090 --mode adsb -r 2400000 -c 1090M --channels 1090 \
  --beast 0.0.0.0:30005 --sbs 0.0.0.0:30003 --http 0.0.0.0:8080
```

Point a partner's feed client at `localhost:30005`.

## Keep ADS-B on its own SDR

ACARS, VDL2 and HFDL need an SDR of their own, without a 1090 MHz filter. On a machine that already feeds ADS-B, plug in a second SDR for Airframes. The installer leaves your ADS-B dongle alone, and xng only opens the radios its station file names.
