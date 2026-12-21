---
sidebar_position: 1
slug: /feeding/acars
title: VHF ACARS
description: Feed VHF ACARS to Airframes with xng or acarsdec. Frequencies, hardware, station names and how to check it works.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

VHF ACARS (ARINC 618) is the original airline datalink, and still the busiest one over land. Aircraft and ground stations swap short messages on a handful of channels between 129 and 137 MHz, readable by any receiver in line of sight of the aircraft, often 150 to 250 nm away at cruise.

<dl className="af-facts">
  <div className="af-fact"><dt>Band</dt><dd>129–137 MHz, AM MSK at 2400 bps</dd></div>
  <div className="af-fact"><dt>Hardware</dt><dd>Any RTL-SDR, Airspy or SDRplay, and a VHF airband antenna</dd></div>
  <div className="af-fact"><dt>Feed to</dt><dd><code>feed.airframes.io</code> UDP 5550 (acarsdec JSON), or QUIC 5580 from xng</dd></div>
  <div className="af-fact"><dt>Shows up as</dt><dd>Messages, flights, OOOI and gate events, positions, weather observations</dd></div>
</dl>

## Why feed it

ACARS is where most of what Airframes knows about a flight comes from:

- **Out, Off, On and In times** (OOOI), delays and estimated arrival times, which fill the flight's times on the web app, Desktop and the Airport Board.
- **Gates and stands**, from the airline's gate uplinks and pre-departure clearances.
- **Positions** in free-text position reports, which put aircraft on the map where nobody receives ADS-B.
- **Weather observations**: winds and temperatures aircraft report in climb, cruise and descent (see [Weather observations](/docs/feeding/weather-observations)).
- **Flight plans and clearances**: FMS route uplinks, pre-departure and oceanic clearances, which become route plans with versions.
- **Loadsheets, maintenance and engine reports**, decoded into fields rather than raw text.
- **CPDLC and ADS-C** over FANS-1/A, the controller-pilot messages and automatic position contracts used over oceans.

Every one of these is decoded on Airframes from the raw text you send, so even a single channel near a busy airport adds a lot.

## What you need

- An SDR. A plain RTL-SDR (Blog V3 or V4) is enough. Don't use a dongle with a 1090 MHz filter; those block VHF.
- An airband or wideband VHF antenna, as high and clear as you can mount it. A quarter-wave ground plane cut for 131 MHz works well and costs very little.
- A Raspberry Pi 3 or newer, or any Linux, macOS or Windows computer.

One RTL-SDR covers about 2 MHz, so the channels it decodes must fit in a 2 MHz window. An Airspy covers 6 to 10 MHz and can run ACARS and VDL2 at the same time with xng.

:::tip Hardware options
As an Amazon Associate, Airframes earns from qualifying purchases.

[Orange SDR](https://www.amazon.com/dp/B09NJWMY56?tag=airframes05-20) or [RTL-SDR Blog V4](https://www.amazon.com/dp/B0CD745394?tag=airframes05-20), a [Tram 1411 discone](https://www.amazon.com/dp/B00QVNI1V0?tag=airframes05-20) or a homemade quarter-wave, and a [Flamingo+ FM filter](https://www.amazon.com/dp/B07XKY8YKB?tag=airframes05-20) if FM broadcast towers are near. More in [Hardware](/docs/hardware#shopping-lists-by-mode).
:::

## Frequencies

| Region | Main channels (MHz) |
|---|---|
| North America | 129.125, 130.025, 130.425, 130.450, 131.125, 131.550 |
| Europe | 131.525, 131.725, 131.825, 131.850, 136.900 |
| Asia-Pacific | 131.550, 131.450, 129.125, 130.025 |
| Middle East and Africa | 131.550, 129.125, 130.025 |

These vary by airport and airline. Don't guess: let xng find what you can hear (`xng scan` or `xng survey`, below), or look at what nearby stations use on [app.airframes.io/stations](https://app.airframes.io/stations).

## Feed it

<Tabs groupId="decoder" queryString>
<TabItem value="xng" label="xng (recommended)" default>

[xng](/docs/xng) decodes as many ACARS channels as fit the capture from one radio, repairs bit errors, and reassembles long messages before they leave your station.

Find the channels you hear first. `xng survey` watches the whole ACARS plan for 15 minutes, picks the gain, and prints a ready-to-run command:

```bash
xng survey --sdr driver=rtlsdr --mode acars --tune-gain
```

Then run it, feeding Airframes:

```bash
xng listen --sdr driver=rtlsdr -r 2400000 -c 130.500M \
  --channels 130.025,130.425,130.450,131.125 \
  --feed-airframes --station-id XX-KSEA-ACARS
```

For a permanent setup, put it in a [station file](/docs/xng/station-file) and run `xng station`, or let the [installer](/docs/feeding/installer) or [Airwaves OS](/docs/aros/introduction) write it for you.

**Why xng here:** it matched 18 acarsdec frames on the reference recording. Use `--udp` for compatible JSON and check custom text consumers separately. What it adds: many channels from one capture, ACARS and VDL2 on one Airspy, a live web dashboard, and one process for every other mode you add later.

</TabItem>
<TabItem value="acarsdec" label="acarsdec">

[acarsdec](https://github.com/f00b4r0/acarsdec) is the long-standing multichannel ACARS decoder. Install it with the [acarsdec guide](/docs/decoders/install-acarsdec), then:

```bash
acarsdec --output json:udp:host=feed.airframes.io,port=5550 \
  -i XX-KSEA-ACARS -g 42 \
  --rtlsdr 0 130.025 130.425 130.450 131.125
```

- `--output json:udp:host=feed.airframes.io,port=5550` sends acarsdec JSON to the Airframes ACARS ingest.
- `-i` is your station ident. Messages without one land on an anonymous station.
- Older acarsdec builds (3.x) use `-j feed.airframes.io:5550` instead of `--output`, and `-r 0` instead of `--rtlsdr 0`.

Run it as a systemd service so it starts at boot (the guide has a unit file).

</TabItem>
<TabItem value="docker" label="Docker (ACARS Hub)">

With [ACARS Hub](/docs/feeding/Docker), the `acarsdec` container sends to `acars_router`, and the router feeds Airframes:

```yaml
acars_router:
  environment:
    - AR_SEND_UDP_ACARS=feed.airframes.io:5550
```

Let the router be the only thing that sends to Airframes. Don't also set `SERVER=feed.airframes.io` on the decoder container.

</TabItem>
</Tabs>

## Check it works

1. Within a minute of the first message, your station appears on [app.airframes.io/stations](https://app.airframes.io/stations). Search for your ident.
2. Open the station page. The message count and "last heard" should be moving.
3. Claim the station so it is yours: see [Your station](/docs/feeding/your-station).

Nothing arriving? Run the decoder in the foreground and check it prints messages. If it does, check that outbound UDP 5550 isn't blocked. More in [Troubleshooting](/docs/troubleshooting).
