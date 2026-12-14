---
sidebar_position: 9
slug: /feeding/radiosondes
title: Radiosondes (weather balloons)
description: Feed weather balloon (radiosonde) reports to Airframes with xng or radiosonde_auto_rx, over UDP, QUIC or MQTT.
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

## Over MQTT (preview)

Airframes runs an MQTT broker for balloon reports. radiosonde_auto_rx **1.9.1 and later** can publish to it directly with its built-in MQTT client, and any other software can publish there too.

:::caution Preview
Reports sent over MQTT are received and kept, but not added to the map yet. Until this note goes away, keep UDP 5573 (above) or xng's QUIC feed on as well; Airframes stores each balloon once, whichever copy arrives first.
:::

| | |
|---|---|
| Broker | `mqtt.airframes.io`, port **8883**, TLS only (Let's Encrypt certificate; plain 1883 is not open) |
| Topic | `ingest/sonde/<station>/<serial>`: exactly two levels under `ingest/sonde/`, your station ident, then the sonde serial |
| Payload | one JSON object per message: SondeHub v2 telemetry (what auto_rx's MQTT client sends) or an auto_rx payload summary (what UDP 5573 takes) |
| QoS | 0 or 1, not retained. Messages up to 256 KB |
| Sign-in | an Airframes [API key](https://app.airframes.io/user/settings/api-keys) as **both** username and password, or no username at all (anonymous) |

**With an API key** you may publish only under stations on your account: the `<station>` level must be the ident of one of your own stations, and any other station is refused. The station has to exist and be claimed first: feed it once over UDP 5573 (or anonymously over MQTT) so Airframes creates it, then [claim it](/docs/feeding/your-station). Make a key just for this receiver, so you can revoke it on its own; a revoked key stops working within a minute.

**Without a username** publishing is anonymous, like UDP 5573: anyone can publish under any station ident, so reports are credited to the ident in the topic but the station isn't proven to be yours. Anonymous clients can publish to `ingest/sonde/+/+` only and cannot subscribe.

The station in the topic is the one credited, whatever the message body names.

### radiosonde_auto_rx

In `station.cfg` (auto_rx 1.9.1 or later), fill in the `[mqtt]` section:

```ini
[mqtt]
mqtt_enabled = True
mqtt_hostname = mqtt.airframes.io
mqtt_port = 8883
mqtt_use_ssl = True

# Your Airframes API key, as both username and password.
# For anonymous publishing, set mqtt_username = none instead.
mqtt_username = YOUR_API_KEY
mqtt_password = YOUR_API_KEY

# auto_rx publishes to <prefix><serial>. Put your station ident in the prefix,
# with the slashes at both ends.
mqtt_topic_prefix = ingest/sonde/XX-KSEA-SONDE/
```

Restart auto_rx. Its log shows `MQTT Client - Connected to mqtt.airframes.io:8883`; `Broker rejected connection: Not authorized` means the key is wrong. A key that is right but a station that isn't yours connects fine and then has its messages dropped by the broker, so check the station ident in the prefix against the stations on [your dashboard](https://app.airframes.io/user/dashboard).

auto_rx's web interface hides the MQTT settings, so the key stays in `station.cfg` on your receiver. MQTT runs alongside the payload summary output and SondeHub uploads; you can keep all three.

### Other software

Publish one JSON object per message to `ingest/sonde/<station>/<serial>`. For example, with Mosquitto's client:

```bash
mosquitto_pub -h mqtt.airframes.io -p 8883 --capath /etc/ssl/certs \
  -u "$AIRFRAMES_API_KEY" -P "$AIRFRAMES_API_KEY" \
  -t ingest/sonde/XX-KSEA-SONDE/W1234567 -f frame.json
```

A frame needs at least the sonde's serial, a UTC time and a position: `serial`, `datetime`, `lat`, `lon` (SondeHub layout) or `callsign`, `datetime` (or `time`), `latitude`, `longitude` (payload summary). Frames without a position, encrypted frames and frames more than a day from the current time are dropped. Each station may send up to 20 messages a second.

## Your station

Reports are credited to the station ident you send. If no station has that ident yet, Airframes creates one on first contact; claim it like any other station ([Your station](/docs/feeding/your-station)). If the ident already belongs to one of your non-balloon stations (for example your ACARS station), the reports go to `<ident>-SONDE` instead. Placeholder callsigns (`CHANGEME`, `N0CALL`, `auto_rx`) are credited to `SONDE-<a>-<d>`, made from your public address.
