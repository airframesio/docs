---
sidebar_position: 3
slug: /feeding/hfdl
title: HFDL
description: Feed HF Data Link to Airframes with xng or dumphfdl. Hardware, frequencies and why HFDL reaches oceans and poles.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

HF Data Link (ARINC 635) carries ACARS over shortwave between 2.8 and 22 MHz. Signals bounce off the ionosphere, so one receiver hears aircraft thousands of miles away: over the North Atlantic, the Pacific, Africa and the poles, where nothing on VHF reaches.

<dl className="af-facts">
  <div className="af-fact"><dt>Band</dt><dd>2.8–22 MHz, PSK at 300–1800 bps</dd></div>
  <div className="af-fact"><dt>Hardware</dt><dd>An HF-capable SDR (Airspy HF+, SDRplay, RTL-SDR V4 or V3 in direct sampling) and an HF antenna</dd></div>
  <div className="af-fact"><dt>Feed to</dt><dd>TCP 5556 (dumphfdl JSON; UDP 5556 also accepted), or QUIC 5580 from xng</dd></div>
  <div className="af-fact"><dt>Shows up as</dt><dd>Oceanic positions, ACARS messages, logons, ground station frequencies</dd></div>
</dl>

## Why feed it

- **Positions over the oceans.** HFDL performance and logon data carry aircraft positions, and many airlines send ACARS position reports over HF. This is how flights appear on Airframes maps mid-ocean.
- **Distance.** A single good HFDL station can hear thousands of aircraft a day across a whole hemisphere.
- **Propagation changes through the day**, so stations on different continents fill each other's gaps. Every new HFDL feeder matters.

## What you need

- **SDR**: an Airspy HF+ Discovery is the classic HFDL receiver. An SDRplay RSP works well. An RTL-SDR Blog V4 reaches HF directly; a V3 needs direct sampling mode.
- **Antenna**: a long wire, a loop, or an active wideband antenna (a mini-whip). Indoors works poorly because of electrical noise. Mount it away from the house if you can.
- **Frequencies**: ground stations change frequency with the time of day. The system table on the air lists them. Both xng and dumphfdl can learn it.

:::tip Hardware options
As an Amazon Associate, Airframes earns from qualifying purchases.

[RTL-SDR Blog V4](https://www.amazon.com/dp/B0CD745394?tag=airframes05-20) (HF built in) with an [MLA-30+ active loop](https://www.amazon.com/dp/B0BRMY8P8B?tag=airframes05-20) or a long wire. With a V3 or a Nooelec, add a [Ham It Up upconverter](https://www.amazon.com/dp/B076CYK8XZ?tag=airframes05-20). More in [Hardware](/docs/hardware#shopping-lists-by-mode).
:::

## Feed it

Using HFDL Observer? [Keep its UDP listener and verify the heat map](/docs/xng/migrate#observer). Changing the decoder path alone will not translate the command.

<Tabs groupId="decoder" queryString>
<TabItem value="xng" label="xng (recommended)" default>

Let the scanner find active channels (it learns new frequencies from the over-the-air system table):

```bash
xng scan --sdr driver=airspyhf --modes hfdl --dwell 120
```

Then feed one 768 kHz slice, here the 10 MHz band:

```bash
xng listen --sdr driver=airspyhf --mode hfdl -r 768000 -c 10060.000k \
  --channels 10027k,10060k,10063k,10081k,10084k,10087k \
  --feed-airframes --station-id XX-KSEA-HFDL
```

xng sends dumphfdl-format JSON (ACARS and performance data), over TCP 5556 or its QUIC feed. HFDL positions also appear on xng's own map, merged with ADS-B and ACARS by aircraft.

**Why xng here:** it decodes slightly more than dumphfdl on two off-air benchmark captures (38 frames to 37, and 19 to 18) with the same fields at about half the CPU, keeps the system table between runs, can send compatible JSON to tools built for it (`--hfdl-output`, for HFDL Observer or ACARS Hub), and one process can run HFDL on the HF radio and ACARS or VDL2 on others.

</TabItem>
<TabItem value="dumphfdl" label="dumphfdl">

[dumphfdl](https://github.com/szpajder/dumphfdl) is the reference HFDL decoder. Install it with the [dumphfdl guide](/docs/decoders/install-dumphfdl), then:

```bash
dumphfdl --soapysdr driver=airspyhf --sample-rate 768000 --centerfreq 10060 \
  --station-id XX-KSEA-HFDL \
  --output decoded:json:tcp:address=feed.airframes.io,port=5556 \
  10027 10060 10063 10081 10084 10087
```

Add `--system-table /path/systable.conf --system-table-save /path/systable.conf` so it names ground stations and keeps up with frequency changes.

</TabItem>
<TabItem value="docker" label="Docker (ACARS Hub)">

The SDR Enthusiasts `dumphfdl` container sends to `acars_router`, which feeds Airframes:

```yaml
acars_router:
  environment:
    - AR_SEND_TCP_HFDL=feed.airframes.io:5556
```

ACARS Hub setups that send dumphfdl `decoded:json:udp` straight to port 5556 also work.

</TabItem>
</Tabs>

## Check it works

Look for HFDL counts on your station page, and for your station on the [HFDL page](https://app.airframes.io/hfdl), which lists the ground stations heard and their frequencies.
