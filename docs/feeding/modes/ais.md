---
sidebar_position: 7
slug: /feeding/ais
title: AIS (ships)
description: Feed AIS ship positions to Airframes with xng, AIS-catcher, rtl_ais or a dAISy receiver.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

AIS (Automatic Identification System) is how ships broadcast who they are, where they are going and how fast. Airframes stores AIS from feeders as vessels, voyages and positions, and shows ships on its maps beside aircraft and balloons.

<dl className="af-facts">
  <div className="af-fact"><dt>Band</dt><dd>161.975 and 162.025 MHz (channels A and B); 156.775 and 156.825 MHz for long-range message 27</dd></div>
  <div className="af-fact"><dt>Hardware</dt><dd>RTL-SDR or a dedicated receiver (dAISy), marine VHF antenna</dd></div>
  <div className="af-fact"><dt>Feed to</dt><dd>HTTP 5599 (AIS-catcher JSON), UDP 5597 (raw NMEA), or QUIC 5580 from xng</dd></div>
  <div className="af-fact"><dt>Shows up as</dt><dd>Vessels, voyages and tracks on Desktop, Mobile and Globe</dd></div>
</dl>

## Why feed it

Ships are part of the same picture: the coast, ports and the sea lanes aircraft fly over. Your AIS reception adds vessels, their static data (name, call sign, type, size, destination) and their tracks. A station near a coast or a busy river hears ships tens of miles out.

## What you need

- An RTL-SDR (both AIS channels fit in one capture) or a dAISy hardware receiver.
- A marine VHF antenna, as high as you can. AIS is line of sight; height is range.

:::tip Hardware options
As an Amazon Associate, Airframes earns from qualifying purchases.

[RTL-SDR Blog V4](https://www.amazon.com/dp/B0CD745394?tag=airframes05-20) or [Nooelec NESDR SMArt v5](https://www.amazon.com/dp/B01HA642SW?tag=airframes05-20) and a [Shakespeare 5215-AIS](https://www.amazon.com/dp/B007SW9M3Y?tag=airframes05-20) marine antenna, mounted high with a view of the water. More in [Hardware](/docs/hardware#shopping-lists-by-mode).
:::

## Feed it

<Tabs groupId="decoder" queryString>
<TabItem value="xng" label="xng (recommended)" default>

```bash
xng listen --sdr driver=rtlsdr --mode ais -r 2400000 -c 162.000M \
  --channels 161.975,162.025 \
  --feed-airframes --station-id XX-KSEA-AIS
```

xng batches messages every 5 seconds in AIS-catcher's JSON shape and sends them over its QUIC feed, or gzipped to HTTP 5599. It also serves NMEA (`--nmea-tcp 0.0.0.0:10110`) for OpenCPN or a chart plotter on your network.

**Why xng here:** one process for AIS and your aviation modes, field decode for every message type (including inland and regional application messages and SART/MOB/EPIRB distress tags), and an AIS map on its dashboard. AIS-catcher still decodes more weak messages (xng reaches 91% of its haul with no false decodes), so a coastal station that wants every last ship may prefer it.

</TabItem>
<TabItem value="aiscatcher" label="AIS-catcher">

[AIS-catcher](https://github.com/jvde-github/AIS-catcher) posts JSON batches over HTTP:

```bash
AIS-catcher -d 0 -H http://feed.airframes.io:5599 ID XX-KSEA-AIS INTERVAL 10 RESPONSE off
```

`ID` is your station ident, carried as `stationid` in each batch. If you already send UDP NMEA elsewhere, you can add Airframes as a raw NMEA target instead (next tab).

</TabItem>
<TabItem value="nmea" label="rtl_ais, dAISy, raw NMEA">

Any source of raw `!AIVDM` sentences can send them by UDP to port **5597**:

```bash
rtl_ais -n -h feed.airframes.io -P 5597
```

- **dAISy**: forward its serial NMEA with a small relay, for example `socat -u /dev/ttyACM0,b38400,raw UDP:feed.airframes.io:5597`.
- **AIS-catcher**: `-u feed.airframes.io 5597`.

Raw NMEA carries no station name, so these feeds are credited to a station named after your public address (`AIS-<a>-<d>`). Claim it from [app.airframes.io/myip](https://app.airframes.io/myip). Use the HTTP feed when you want your own ident.

</TabItem>
</Tabs>

:::warning Wrong port, lost data
Send AIS only to 5599 or 5597. AIS sentences sent to an ACARS port are counted as rejected and not stored.
:::

## Share with other networks too

Feeding Airframes doesn't stop you sharing the same ships with other tracking networks. Most of them take raw NMEA over UDP to a port they give you when you add your station on their site (MarineTraffic, VesselFinder, AISHub, MyShipTracking, ShipXplorer and others); a few take it from anyone (ShipFinder `ais.shipfinder.co.uk:4001`, BoatBeacon `boatbeaconapp.com:5322`). Read what each network does with your data before you add it: some are community projects, others sell the data.

<Tabs groupId="decoder" queryString>
<TabItem value="xng" label="xng (recommended)" default>

Keep `--feed-airframes` and add every network's UDP target to `--nmea-udp`, separated by commas (or repeat the flag). Each target gets every sentence. Several targets need an xng release newer than 0.43.2; 0.43.2 and earlier take a single `--nmea-udp` target and refuse a second one.

```bash
xng listen --sdr driver=rtlsdr --mode ais -r 2400000 -c 162.000M \
  --channels 161.975,162.025 \
  --feed-airframes --station-id XX-KSEA-AIS \
  --nmea-udp 5.9.207.224:10412,data.aishub.net:2345
```

In a station file the same list goes under `[outputs]`:

```toml
[outputs]
nmea-udp = ["5.9.207.224:10412", "data.aishub.net:2345"]
```

The ports above are examples: use the ones each network gives you. For [aiscatcher.org](https://www.aiscatcher.org), add your station there as a non-AIS-catcher station (NMEA over UDP) and use the target it gives you.

</TabItem>
<TabItem value="aiscatcher" label="AIS-catcher">

AIS-catcher takes as many outputs as you like on one command line. `-X` shares with the aiscatcher.org community map: on its own it shares anonymously, and with the sharing key aiscatcher.org gives you when you add a station, your station gets its own page. Each `-u host port` sends NMEA over UDP to one network:

```bash
AIS-catcher -d 0 \
  -H http://feed.airframes.io:5599 ID XX-KSEA-AIS INTERVAL 10 RESPONSE off \
  -X YOUR-SHARING-KEY \
  -u 5.9.207.224 10412 \
  -u data.aishub.net 2345
```

Networks that take HTTP uploads get another `-H` output with their own address and key, as their setup page shows.

</TabItem>
<TabItem value="airwaves" label="Airwaves OS">

Open **Feeds**, then **AIS networks**, and pick the networks. The AIS Networks Feeder reads the ships xng (or the AIS-catcher app) decodes and sends each network its own copy, with the port, station or key you enter for it. The tab shows, for every network, its status, how much is sent and 24 hours of history. Networks that take HTTP uploads or the aiscatcher.org hub confirm what they receive; UDP networks never answer, so for those the tab can only show that data is leaving. Check the network's own station page to see it arrive. aiscatcher.org, ShipFinder, BoatBeacon, MLAT UK and OpenWaters need no sign-up.

With xng as the source, xng keeps feeding Airframes itself (Feed Airframes), so the feeder leaves Airframes out.

</TabItem>
</Tabs>

## Check it works

Your station's page shows AIS counts. Ships you hear appear on the Desktop and Mobile maps and on the [Globe](/docs/platform/globe), each with its voyage and track. See [Ships](/docs/platform/marine).
