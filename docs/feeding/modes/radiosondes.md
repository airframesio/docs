---
sidebar_position: 9
slug: /feeding/radiosondes
title: Radiosondes (weather balloons)
description: Feed weather balloon (radiosonde) reports to Airframes with xng or radiosonde_auto_rx, over UDP or QUIC.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Weather services launch radiosondes on balloons, usually twice a day, from hundreds of sites. Each one radios its position, temperature, humidity and pressure as it climbs to 30 km or more, bursts, and falls back on a parachute. Airframes shows those flights on its maps and keeps each balloon's weather profile.

<dl className="af-facts">
  <div className="af-fact"><dt>Band</dt><dd>400–406 MHz (some US sites use 1680 MHz)</dd></div>
  <div className="af-fact"><dt>Hardware</dt><dd>RTL-SDR, a 400 MHz antenna (a quarter-wave ground plane is ideal)</dd></div>
  <div className="af-fact"><dt>Feed to</dt><dd><code>feed.airframes.io</code> UDP 5573 (auto_rx payload summary), or QUIC 5580 from xng</dd></div>
  <div className="af-fact"><dt>Shows up as</dt><dd>Balloon flights with track, burst and landing, and a temperature, humidity and pressure profile</dd></div>
</dl>

## Why feed it

Most balloon data on Airframes comes from [SondeHub](https://sondehub.org) (CC BY-SA 2.0). Feeding your own reception adds balloons SondeHub doesn't have and credits them to your station. Each flight on Airframes keeps:

- its **track**, **maximum altitude**, **burst** point and where it landed or was last heard;
- a **weather profile**: temperature, humidity, dew point and pressure at each height, the same sounding meteorologists use (see the [balloon API](/api-reference) `GET /v1/sonde/flights/:id/profile`);
- the sonde **type and firmware**, and extra sensors some flights carry (ozone, for example).

Balloon data is uncalibrated hobby reception. Use it for tracking and interest, not for forecasting.

## What you need

- An RTL-SDR. Sondes are slow (4800 bps), so a Pi 3 is plenty.
- A 400 MHz antenna. Balloons are high, so range is long; what matters most is catching the last part of the descent near the ground.
- Check what your nearest launch sites fly. Most fly 400–406 MHz sondes. Many US National Weather Service sites launch LMS6-1680 sondes near 1680 MHz instead, which need an L-band antenna and LNA; xng decodes those too (a 192 kS/s capture is enough).
- Your station's position, so landing distance and bearing are right.

:::tip Shopping list
[RTL-SDR Blog V4](https://www.amazon.com/dp/B0CD745394?tag=airframes05-20), a 400 MHz quarter-wave (18 cm elements) or a [Tram 1411 discone](https://www.amazon.com/dp/B00QVNI1V0?tag=airframes05-20), and a [RTL-SDR Blog wideband LNA](https://www.amazon.com/dp/B07G14Q6XX?tag=airframes05-20) at the antenna if the cable is long. More in [Hardware](/docs/hardware#shopping-lists-by-mode).
:::

## Feed it

<Tabs groupId="decoder" queryString>
<TabItem value="xng" label="xng" default>

xng watches the part of the 400–406 MHz band its capture holds and starts a decoder for every sonde it finds, so you don't need to know the exact launch frequency. An RTL-SDR holds about 2 MHz of the band, so center it on the frequencies used near you; an Airspy R2 covers all of it.

```bash
xng listen --sdr driver=rtlsdr --mode sonde -r 2400000 -c 403.0M \
  --receiver-pos 47.6,-122.3,120 \
  --feed-airframes --station-id XX-KSEA-SONDE
```

Each frame with a GPS fix goes to Airframes as an auto_rx payload summary, with temperature, humidity and pressure where the sonde sends them (calibrated for the RS41). Since xng 0.35.2 it travels on the [QUIC feed](/docs/xng/feeding#one-connection-for-every-feed-quic) with your other feeds, falling back to UDP 5573.

xng is also a complete balloon station on its own: it keeps every flight's history, predicts the landing without internet access, draws a Skew-T, and can upload to SondeHub and APRS-IS when you turn them on. See [Radiosonde station](/docs/xng/sonde-station).

**Why xng, and when not:** since xng 0.35.1 it decodes the sondes flown at nearly every launch site: Vaisala RS41, Graw DFM (06, 09, 17, PS-15), Meteomodem M10 and M20, InterMet iMet-1, iMet-4 and iMet-54, Lockheed Martin LMS6 at 403 and 1680 MHz, Meteo-Radiy MRZ, Meteosis MTS01, and Meisei iMS-100 and RS-11G. Soft-decision decoding holds on to weak signals longer than hard-decision decoders, which matters most for the last part of the descent. It shares one radio with your other modes. **radiosonde_auto_rx** is still the choice for the RS92 and the rarer types xng doesn't decode yet, and it is the most proven; run it alongside if a site near you flies those.

</TabItem>
<TabItem value="autorx" label="radiosonde_auto_rx">

[radiosonde_auto_rx](https://github.com/projecthorus/radiosonde_auto_rx) sends a "payload summary" packet for every decoded frame. In `station.cfg`:

```ini
[habitat]
# Your Airframes station ident
uploader_callsign = XX-KSEA-SONDE

[oziplotter]
payload_summary_enabled = True
payload_summary_host = feed.airframes.io
payload_summary_port = 5573
```

Restart auto_rx. Keep SondeHub uploads on if you like: Airframes stores each balloon once, whichever copy arrives first.

auto_rx sends payload summaries to one host only. If you also use Chasemapper on your network, which listens for the same packets, run a small UDP relay that sends each packet to both.

</TabItem>
</Tabs>

:::note MQTT ingest (preview)
Airframes also runs an MQTT broker (`mqtts://mqtt.airframes.io:8883`, TLS only) that takes the same payload summaries, one per message, on `ingest/sonde/<station>/<serial>`. Sign in with an [API key](https://app.airframes.io/user/settings/api-keys) as both username and password to publish for your own stations; without one, publishing is anonymous. Reports sent there are received and kept but not added to the map yet, so use QUIC or UDP 5573 for now.
:::

## Your station

Reports are credited to the station ident you send. If no station has that ident yet, Airframes creates one on first contact; claim it like any other station ([Your station](/docs/feeding/your-station)). If the ident already belongs to one of your non-balloon stations (for example your ACARS station), the reports go to `<ident>-SONDE` instead. Placeholder callsigns (`CHANGEME`, `N0CALL`, `auto_rx`) are credited to `SONDE-<a>-<d>`, made from your public address.
