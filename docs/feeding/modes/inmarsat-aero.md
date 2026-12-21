---
sidebar_position: 4
slug: /feeding/inmarsat-aero
title: Inmarsat Aero (SATCOM)
description: Feed Inmarsat Classic Aero L-band and C-band to Airframes with xng or JAERO.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Inmarsat Classic Aero is satellite ACARS. Aircraft anywhere under a satellite's footprint, which covers a third of the planet, talk to the ground through geostationary satellites. The ground-to-aircraft side (and much of the traffic) is receivable with a small patch antenna pointed at the satellite.

<dl className="af-facts">
  <div className="af-fact"><dt>Band</dt><dd>L-band 1545–1547 MHz (from the satellite); C-band ground links</dd></div>
  <div className="af-fact"><dt>Hardware</dt><dd>RTL-SDR or Airspy, L-band patch antenna with LNA, clear view of the satellite</dd></div>
  <div className="af-fact"><dt>Feed to</dt><dd>UDP 5571 (L-band) or UDP 5561 (C-band), JAERO JSON; or QUIC 5580 from xng</dd></div>
  <div className="af-fact"><dt>Shows up as</dt><dd>SATCOM ACARS, ADS-C oceanic positions, FANS CPDLC, logons</dd></div>
</dl>

## Why feed it

- **Oceanic and remote flights.** Long-haul aircraft use SATCOM where VHF can't reach, so a SATCOM feed sees flights no VHF or ADS-B receiver ever will.
- **ADS-C** position contracts, with the aircraft's next waypoints and predicted times, which put oceanic flights on Airframes maps with a predicted route.
- **FANS-1/A CPDLC**: oceanic clearances, level changes and position reports between pilots and oceanic control.

## What you need

- An L-band patch antenna (often sold with a built-in LNA and filter) aimed at the Inmarsat satellite for your region. Find its azimuth and elevation with any satellite-finder app.
- An RTL-SDR with bias-tee power for the LNA, or an Airspy.
- Channels: Aero uses many narrow carriers around 1545–1546 MHz. 600 and 1200 bps P-channels are easiest, 10.5 kbps carries the most traffic.

C-band (the ground side) needs a satellite dish and a C-band LNB. It is a bigger project; [thebaldgeek's guides](https://thebaldgeek.github.io/) cover it in depth.

:::tip Hardware options
As an Amazon Associate, Airframes earns from qualifying purchases.

[RTL-SDR Blog V4](https://www.amazon.com/dp/B0CD745394?tag=airframes05-20), an L-band patch antenna and a [Nooelec SAWbird+ iO](https://www.amazon.com/clp/B07K1NMC23?tag=airframes05-20) LNA. More in [Hardware](/docs/hardware#shopping-lists-by-mode).
:::

## Feed it

<Tabs groupId="decoder" queryString>
<TabItem value="xng" label="xng (recommended)" default>

```bash
xng listen --sdr driver=rtlsdr --mode aero -r 2400000 -c 1546.000M \
  --channels 1545.880,1546.045 \
  --feed-airframes --station-id XX-KSEA-AERO
```

Check the patch and amplifier power requirements. Use `bias=1` only with a compatible radio, driver and antenna chain. An external bias tee is another option.

xng finds which satellite and beam it is hearing on its own, decodes the P-channel control units (logons, channel assignments, system tables), and sends JAERO-format JSON over its QUIC feed, or to UDP 5571 (L-band) or 5561 (`--mode aero-c`).

**Why xng here:** one decoder for many carriers at once from a single capture, instead of one JAERO window per carrier. Since xng 0.36 it is also ahead of JAERO at every noise level on JAERO's own sample recordings (36 frames to 30 at 600 bps, 372 to 366 at 10.5 kbps).

</TabItem>
<TabItem value="jaero" label="JAERO">

[JAERO](https://github.com/jontio/JAERO) is the original Aero decoder, a desktop app with one window per carrier, fed audio or IQ from SDR software such as SDR++ or SDRangel.

In each JAERO window:

1. Settings → **Feeding**: enable a UDP output to `feed.airframes.io`, port **5571** for L-band (**5561** for C-band).
2. Choose the **JSONdump** output format.
3. Set **Station name** to your ident, for example `XX-KSEA-AERO`. Without it, JAERO feeds are matched by address only.

Run one JAERO per carrier you want to decode; each feeds independently.

</TabItem>
</Tabs>

:::note C-band ADS-C SBS feeds
Some C-band stations also produce ADS-C positions as SBS text. SBS lines carry no station ident, so each such station gets its own port. Ask on [Discord](https://discord.gg/airframes) if you have one.
:::

## Check it works

SATCOM traffic appears on your station page and in the messages search with the SATCOM source. ADS-C positions show on the flight's map track.

## Multiple carriers

As of xng 0.43.1, multiple Aero P-channels can share a front end. Once a rate locks, xng pauses work on other rates and resumes searching when the channel goes quiet. Version 0.43.2 waits for a full sync word after a pause. See [shared radios](/docs/xng/station-file#several-modes-on-one-radio).
