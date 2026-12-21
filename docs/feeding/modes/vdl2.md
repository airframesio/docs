---
sidebar_position: 2
slug: /feeding/vdl2
title: VDL Mode 2
description: Feed VDL Mode 2 to Airframes with xng, dumpvdl2 or vdlm2dec, including ATN CPDLC and ADS-C.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

VDL Mode 2 is the digital successor to VHF ACARS: 31.5 kbps D8PSK on a few channels just under 137 MHz. In much of Europe and North America it now carries more airline traffic than plain ACARS, and it is the only VHF link that carries ATN (Baseline 1) CPDLC and ADS-C.

<dl className="af-facts">
  <div className="af-fact"><dt>Band</dt><dd>136.6–137 MHz, D8PSK at 10.5 ksym/s</dd></div>
  <div className="af-fact"><dt>Hardware</dt><dd>RTL-SDR or Airspy, VHF airband antenna</dd></div>
  <div className="af-fact"><dt>Feed to</dt><dd>UDP 5552 or TCP 5553 (dumpvdl2 JSON), UDP 5555 (vdlm2dec JSON), or QUIC 5580 from xng</dd></div>
  <div className="af-fact"><dt>Shows up as</dt><dd>ACARS messages, CPDLC, CM logons, ADS-C positions, VDL2 ground stations</dd></div>
</dl>

## Why feed it

- **Everything ACARS gives**, because most VDL2 frames carry ACARS inside (see [VHF ACARS](/docs/feeding/acars)).
- **ATN CPDLC and Context Management logons**: controller clearances, handoffs and logons in European upper airspace, decoded into readable text and saved as flight events (clearances, frequency handoffs, connects and disconnects).
- **ADS-C over ATN**: position reports with predicted route, shown on the flight's track.
- **Ground stations and link changes**: which VDL2 station each aircraft is talking to, and when it switches between VHF, SATCOM and HF.

## What you need

The same as ACARS: an RTL-SDR and an airband antenna. VDL2 is weaker and more bursty than ACARS, so a good antenna and a low-noise site matter more. Keep the gain moderate: strong ADS-B or FM nearby swamps a dongle turned all the way up.

:::tip Hardware options
As an Amazon Associate, Airframes earns from qualifying purchases.

[Orange SDR](https://www.amazon.com/dp/B09NJWMY56?tag=airframes05-20) or [RTL-SDR Blog V4](https://www.amazon.com/dp/B0CD745394?tag=airframes05-20) and a [Tram 1411 discone](https://www.amazon.com/dp/B00QVNI1V0?tag=airframes05-20). An Airspy R2 holds ACARS and VDL2 together on one radio. More in [Hardware](/docs/hardware#shopping-lists-by-mode).
:::

## Frequencies

| Region | Channels (MHz) |
|---|---|
| Worldwide | **136.975** (Common Signalling Channel, always include it) |
| North America | 136.650, 136.700, 136.800 |
| Europe | 136.725, 136.775, 136.825, 136.875 |
| Asia-Pacific | 136.700, 136.750 |

All of these fit in one RTL-SDR capture centered near 136.8 MHz.

## Feed it

<Tabs groupId="decoder" queryString>
<TabItem value="xng" label="xng (recommended)" default>

```bash
xng listen --sdr driver=rtlsdr --mode vdl2 -r 2400000 -c 136.800M \
  --channels 136.650,136.700,136.800,136.975 \
  --feed-airframes --station-id XX-KSEA-VDL2
```

xng sends dumpvdl2-format JSON over the gateway by default and uses UDP 5552 as its fallback, so Airframes treats it like any dumpvdl2 feed. On an Airspy, one radio can run ACARS and VDL2 side by side (see [Station file](/docs/xng/station-file#several-modes-on-one-radio)).

**Why xng here:** on the shared off-air benchmark it decodes 44 VDL2 frames to dumpvdl2's 41. It also decodes the whole ATN stack (X.25, CLNP, COTP, protected CPDLC with all its elements and arguments, CM logons) into readable text, which is what Airframes turns into CPDLC events.

</TabItem>
<TabItem value="dumpvdl2" label="dumpvdl2">

[dumpvdl2](https://github.com/szpajder/dumpvdl2) is the reference VDL2 decoder. Install it with the [dumpvdl2 guide](/docs/decoders/install-dumpvdl2), then:

```bash
dumpvdl2 --rtlsdr 0 --gain 40 --station-id XX-KSEA-VDL2 \
  --output decoded:json:udp:address=feed.airframes.io,port=5552 \
  136650000 136700000 136800000 136975000
```

Use **either** UDP 5552 **or** TCP 5553 (`decoded:json:tcp:address=feed.airframes.io,port=5553`), never both. TCP is the better choice on a lossy link.

</TabItem>
<TabItem value="vdlm2dec" label="vdlm2dec">

[vdlm2dec](https://github.com/TLeconte/vdlm2dec) is lighter than dumpvdl2 and has its own JSON format and port:

```bash
vdlm2dec -j feed.airframes.io:5555 -i XX-KSEA-VDL2 -g 400 -r 0 \
  136.650 136.700 136.800 136.975
```

See the [vdlm2dec guide](/docs/decoders/install-vdlm2dec). vdlm2dec decodes ACARS inside VDL2 but not the ATN applications, so CPDLC and ADS-C over ATN only come from xng or dumpvdl2.

</TabItem>
<TabItem value="docker" label="Docker (ACARS Hub)">

In [ACARS Hub](/docs/feeding/Docker) the `dumpvdl2` or `vdlm2dec` container feeds `acars_router`, which sends to Airframes:

```yaml
acars_router:
  environment:
    - AR_SEND_TCP_VDLM2=feed.airframes.io:5553
```

</TabItem>
</Tabs>

## Check it works

Your station shows up on [app.airframes.io/stations](https://app.airframes.io/stations) with VDL2 counts. The [VDL2 page](https://app.airframes.io/vdl) shows the ground stations heard across the network. See [Your station](/docs/feeding/your-station) to claim it.
