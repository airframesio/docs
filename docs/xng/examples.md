---
sidebar_position: 3.1
title: Common tasks
description: Get a first message, watch VDL2 in your browser, save ACARS to a file and check a live Airframes feed.
---

# Common tasks

Already have a decoder running? [Keep its listeners or switch to xng](/docs/xng/migrate). Otherwise, choose **one** test below. The first three keep messages on your computer.

## Check the installation without a radio

```bash
xng --version
xng selftest
```

Look for three example messages and `selftest passed`. That confirms the software can process a test signal. Connect your receiver, run `xng devices` and find its driver and serial.

For a real signal without an SDR, [download and decode an eight-second HFDL recording](https://xng.airframes.io/docs/examples/#recording). Look for Riverhead and frame 2397.

For the live tests, use an available RTL-SDR and a VHF antenna. If you have several dongles, change `driver=rtlsdr` to `driver=rtlsdr,serial=00000002` with the correct serial. Press Ctrl-C before using that receiver for the next test.

## Watch VDL2 in a browser

```bash
xng listen --sdr driver=rtlsdr --mode vdl2 -r 2400000 -c 136.8M \
  --channels 136.975M --http 127.0.0.1:8080
```

On the receiver, open `http://127.0.0.1:8080`. Look at the message times first. Many messages have no position to plot. If the port is busy, change 8080 in both places. On a headless Pi, use the address printed by the [installer](/docs/feeding/installer) for its existing dashboard instead of starting another copy.

## Save ACARS messages

```bash
xng listen --sdr driver=rtlsdr --mode acars -r 2400000 -c 131.5M \
  --channels 131.550M,131.725M --jsonl acars.jsonl
```

Run this from a folder you can write to. Each message adds one line to `acars.jsonl`. Stop the test and open the file in a text editor. No traffic? Try [local channel lists](/docs/feeding/acars) or [scan your area](/docs/xng/first-steps).

## Send my first live feed

Use the channels that worked locally. Replace `MY-ACARS` with your station ID. Skip this command if your router already sends those messages.

```bash
xng listen --sdr driver=rtlsdr --mode acars -r 2400000 -c 131.5M \
  --channels 131.550M,131.725M --feed-airframes --station-id MY-ACARS
```

1. Watch for a **new** decode on the receiver.
2. Open [your station](/docs/feeding/your-station) and check that the latest message time advances for the same ID.
3. If it stays quiet, run `xng airframes ingests`. This checks what the gateway accepts. The station timestamp confirms delivery.
4. Once it works, use a [station file](/docs/xng/station-file) for unattended operation.

## Do I need a new receiver?

Use the radio you have first. For ACARS and VDL2, an [RTL-SDR Blog V4](https://www.amazon.com/dp/B0CD745394?tag=airframes05-20) with a VHF antenna is one option. Check the [hardware guide](/docs/hardware) before choosing a receiver for HF or satellite signals.

This is an Amazon affiliate link. As an Amazon Associate, Airframes earns from qualifying purchases.

## Try another signal

| Goal | Next step |
|---|---|
| Display ships on a chart | [OpenCPN over NMEA](https://xng.airframes.io/docs/examples/#ais) |
| Keep an HFDL heat map | [HFDL Observer](/docs/xng/migrate#observer) |
| Hear a tower | [Airband and ATC audio](/docs/feeding/atc) |
| Track balloons | [Sonde types, position and uploads](/docs/xng/sonde-station) |
| Keep a partner feed | [ADS-B, Beast and UAT](/docs/feeding/adsb) |
| Diagnose Iridium traffic | [Check ACARS and metadata separately](/docs/feeding/iridium#streams) |
