---
sidebar_position: 5
slug: /feeding/iridium
title: Iridium
description: Feed Iridium channel metadata and ACARS to Airframes with xng or gr-iridium and iridium-toolkit.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Iridium is a constellation of 66 low-orbit satellites that covers the whole planet, poles included. Aircraft use it for ACARS over Short Burst Data (SBD), and its downlink is receivable with a small antenna anywhere with a view of the sky.

<dl className="af-facts">
  <div className="af-fact"><dt>Band</dt><dd>1616–1626.5 MHz (satellite downlink)</dd></div>
  <div className="af-fact"><dt>Hardware</dt><dd>Iridium patch or active antenna with LNA; RTL-SDR for part of the band, Airspy R2 for a wider capture</dd></div>
  <div className="af-fact"><dt>Feed to</dt><dd>TCP 5590 (iridium-toolkit ACARS JSON), or QUIC 5580 from xng</dd></div>
  <div className="af-fact"><dt>Shows up as</dt><dd>SATCOM ACARS, including polar and transoceanic flights</dd></div>
</dl>

## Check both Iridium streams {#streams}

With xng 0.43 or later, run `xng airframes ingests` and look under **The gateway takes**.

- `iridium iridium-toolkit` carries reassembled ACARS. The direct TCP 5590 fallback carries only this stream.
- `iridium xng` accepts additional metadata such as satellite positions, beam state, timing, channel types and reception quality. It uses the same station ID but reports availability independently.

A local ring alert can contribute metadata without producing an ACARS message. Check the station and the ACARS search separately. Keep the default gateway transport for both streams. Raw frames, subscriber IDs, pager contents, terminal positions, voice and IP payloads stay local.

## Why feed it

- **Global coverage**, including polar routes that Inmarsat's geostationary satellites can't see.
- **More aircraft every year**: many airlines have moved cockpit datalink to Iridium (Certus and SBD).
- A receiver in a city hears traffic relayed through satellites passing over it from aircraft far away, so every station adds unique messages.

## What you need

- An Iridium antenna with an LNA (passive patches need one; active antennas include it), with an open view of the sky.
- **RTL-SDR**: covers 2 MHz of the 10.5 MHz band. Center it near the top of the band (1626 MHz) where the simplex channels are.
- **Airspy R2**: 10 MS/s covers most of the downlink in one capture and catches far more traffic. Check for dropped samples on a busy band before choosing a [faster computer](/docs/hardware#computer-tiers). xng 0.38 and later decode a busy band about 13 times faster than before, and shed work instead of falling behind.
- **HackRF One or Pro**: also supports a wide capture. Since xng 0.40.0 it runs at 10 MS/s with gains set for L-band (amplifier 14 dB, LNA 40, VGA 20; the amplifier stays off when `bias=1` powers an active antenna), which catches many more frames than earlier versions. Give it a USB port of its own.

:::tip Hardware options
As an Amazon Associate, Airframes earns from qualifying purchases.

[HackRF One](https://www.amazon.com/dp/B0BKJGKCDP?tag=airframes05-20) or an Airspy R2 for a wide capture, and the [Nooelec active Iridium bundle](https://www.amazon.com/dp/B08FD2YPQT?tag=airframes05-20) (patch, filtered LNA, DC block and cables) or a patch with a [SAWbird+ IR](https://www.amazon.com/dp/B07K1LW983?tag=airframes05-20). More in [Hardware](/docs/hardware#shopping-lists-by-mode).
:::

## Feed it

<Tabs groupId="decoder" queryString>
<TabItem value="xng" label="xng (recommended)" default>

Wide capture on an Airspy R2:

```bash
xng listen --sdr driver=airspy --mode iridium -r 10000000 -c 1622.000M \
  --channels 1622.000 \
  --feed-airframes --station-id XX-KSEA-IRIDIUM
```

On an RTL-SDR, point at the top of the band:

```bash
xng listen --sdr driver=rtlsdr --mode iridium -r 2000000 -c 1626.000M \
  --channels 1626.000 \
  --feed-airframes --station-id XX-KSEA-IRIDIUM
```

Check the antenna and LNA power requirements before enabling bias power. On supported radios and drivers, `bias=1` in the SDR string controls antenna power.

Setting `--channels` equal to the center turns on wideband burst hunting across the whole capture. xng reassembles ACARS over SBD (including long multi-part messages) and sends iridium-toolkit-format ACARS JSON over its QUIC feed, or to TCP 5590. Its dashboard also draws the satellites, their spot beams and ring alerts.

**Why xng here:** on a shared 300-second capture it decodes 758 good frames to gr-iridium's 573, in one process with no GNU Radio install.

</TabItem>
<TabItem value="toolkit" label="gr-iridium + iridium-toolkit">

The classic chain is [gr-iridium](https://github.com/muccc/gr-iridium) (`iridium-extractor`) to find and demodulate bursts, then [iridium-toolkit](https://github.com/muccc/iridium-toolkit) to parse and reassemble ACARS. See the [iridium-toolkit guide](/docs/decoders/install-iridium-toolkit) for installing both. Use the extractor config for your SDR from gr-iridium's `examples/` folder, and run `iridium-parser.py` and `reassembler.py` from your iridium-toolkit checkout (or put it on your `PATH`). `-o line` keeps the parser writing to the pipe when it runs as a service.

```bash
iridium-extractor -D 4 --multi-frame /path/to/gr-iridium/examples/airspy.conf | \
  iridium-parser.py -p -o line | \
  reassembler.py -i /dev/stdin -m acars -a json --station XX-KSEA-IRIDIUM | \
  nc feed.airframes.io 5590
```

The last step sends one ACARS JSON object per line to TCP 5590. Wrap the pipeline in a systemd service, and use a reconnecting sender (`socat -u - TCP:feed.airframes.io:5590,forever`) so a network drop doesn't end it.

</TabItem>
</Tabs>

## Check it works

Iridium ACARS shows on your station page with the Iridium source, and in the messages search.
