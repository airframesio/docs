---
sidebar_position: 12
slug: /feeding/adsb
title: ADS-B and UAT
description: Airframes does not ingest ADS-B or UAT. Send it to the ADS-B partner networks instead; the installer and xng can do that for you.
---

**Airframes does not ingest ADS-B (1090 MHz) or UAT (978 MHz).** Those networks already exist and do it well. Airframes focuses on the datalinks, voice and other signals they don't collect, and partners with ADS-B networks so both sides benefit.

If you receive ADS-B, send it to a partner network:

- [Airplanes.Live](https://airplanes.live): community-driven ADS-B flight tracking network.
- [Plane Watch](https://plane.watch): open-source ADS-B aggregation and visualization.
- [ADSB.co](https://www.adsb.co/): independent ADS-B network focused on expanding coverage.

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

On Airwaves OS 1.0.81 and later, open **Feeds → ADS-B networks** and pick the networks to share with: Airplanes.Live, Plane Watch and many more. ADSB.co joins the list in Airwaves OS 1.0.85; turn on MLAT for it too if your antenna position is set. Your ADS-B goes straight from the device to each network you pick, never through Airframes. See [ADS-B networks](/docs/aros/setup#ads-b-networks).

## With xng

xng decodes ADS-B (`--mode adsb`) and UAT (`--mode uat`) for your own use. It serves Beast and SBS for partner feed clients and a readsb-compatible `aircraft.json` for tar1090, but never sends either to Airframes:

```bash
xng listen --sdr driver=rtlsdr,serial=00001090 --mode adsb -r 2400000 -c 1090M --channels 1090 \
  --beast 0.0.0.0:30005 --sbs 0.0.0.0:30003 --http 0.0.0.0:8080
```

Point a partner's feed client at `localhost:30005`.

If the same xng also decodes UAT or HFDL, add `--mode-s-only` (xng 0.48.0 and later; `mode-s-only = true` in a station file). Without it, xng turns UAT and HFDL positions into ADS-B frames on its Beast and SBS outputs, so a feed client would send them to the network as if your antenna had heard them on 1090 MHz. On an older xng, feed networks from an xng that decodes ADS-B only.

### Feed ADSB.co from xng

xng serves Beast for other programs to read, but it doesn't send Beast to a network itself, and it has no MLAT client (use `--mode-s-only` as above if xng decodes more than ADS-B). Run [readsb](https://github.com/wiedehopf/readsb) for the Beast feed and [mlat-client](https://github.com/wiedehopf/mlat-client) for MLAT next to it, both reading xng's Beast output on port 30005.

Beast, to `feed.adsb.co:30004`:

```bash
readsb --net-only --quiet --net-heartbeat 60 \
  --net-ri-port 0 --net-ro-port 0 --net-sbs-port 0 --net-bi-port 0 --net-bo-port 0 \
  --net-connector 127.0.0.1,30005,beast_in \
  --net-connector feed.adsb.co,30004,beast_reduce_plus_out
```

MLAT, to `feed.adsb.co:30100`. It needs your antenna's exact position and height:

```bash
mlat-client --input-type dump1090 --input-connect 127.0.0.1:30005 \
  --server feed.adsb.co:30100 --user YOUR-STATION-NAME \
  --lat 38.68001 --lon -120.99436 --alt 120m
```

No account is needed. Run both as services so they start with xng. The same two commands feed any network that takes Beast and MLAT; change the addresses. On Airwaves OS the ADS-B Networks Feeder does all of this for you.

## Keep ADS-B on its own SDR

ACARS, VDL2 and HFDL need an SDR of their own, without a 1090 MHz filter. On a machine that already feeds ADS-B, plug in a second SDR for Airframes. The installer leaves your ADS-B dongle alone, and xng only opens the radios its station file names.
