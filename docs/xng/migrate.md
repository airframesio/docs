---
sidebar_position: 3.2
title: Switch decoders
description: Move one receiver to xng, preserve station identity and verify ACARS Hub, acars_router, HFDL Observer, AIS or ADS-B outputs.
---

# Switch decoders without losing your feed

If your only goal is to feed Airframes, you can [keep your current software](/docs/feeding/ingest). To try xng, choose the path that matches how you run the receiver.

| How you run it | First step |
|---|---|
| Linux service or Docker | The [installer](/docs/feeding/installer) can find acarsdec, dumpvdl2, vdlm2dec, dumphfdl and AIS-catcher. Review its proposed radio assignments. Leave off `-y` to keep the prompts. |
| A command you type | [Convert the command in your browser](https://xng.airframes.io/docs/migrate/#converter). Remove secrets first. Use the local test before enabling destinations. |
| Airwaves OS | Check **My apps** for the installed version. Save settings and release one radio from the old app before assigning it to xng. [Setup guide](/docs/aros/setup) |
| An existing log | Try [xng extern](/docs/xng/dashboard#running-your-existing-decoders-through-xng) on a copy without stopping a working receiver. |

## Save the working setup

Record the receiver serial, gain and its units, channel list, frequency correction and any converter offset. Save the service or Compose file and each listener’s format, transport, host and port. Preserve your **station ID and [UUID](/docs/xng/feeding#station-uuids)**. If the name already ends in `-VDL2`, leave automatic suffixes off.

Run `xng devices` to match the serial. Stop only the program reading that radio. A router or plotter can keep listening while you run a [local test](/docs/xng/examples).

## Match the format at each listener

| Previously running | Keep this connection |
|---|---|
| [acarsdec](/docs/feeding/acars) | Use `--udp 127.0.0.1:15550` for a local acarsdec JSON listener on that port. Check native text and PlanePlotter consumers separately. |
| [dumpvdl2](/docs/feeding/vdl2) | Use a [VDL2 target](#router) for the full dumpvdl2 JSON object including `vdl2.station`. |
| [vdlm2dec](/docs/decoders/install-vdlm2dec) | Change the consumer to dumpvdl2 JSON. Airframes UDP 5555 expects vdlm2dec. xng’s direct port for VDL2 is UDP 5552. |
| [dumphfdl](/docs/feeding/hfdl) | Add `--hfdl-output` for each listener. Keep [Observer](#observer) and your packet logs separate from the Airframes feed. |
| [AIS-catcher or rtl_ais](/docs/feeding/ais) | Use `--nmea-tcp 127.0.0.1:10110` for a local OpenCPN client, or `--nmea-udp host:port` for a UDP receiver. |
| [readsb, dump1090 or dump978](/docs/feeding/adsb) | Keep partner clients and MLAT. Verify Beast on 30005 or SBS on 30003 for 1090. Keep any raw UAT relay that your 978 client needs. |
| [JAERO](/docs/feeding/inmarsat-aero), [Scytale-C](/docs/feeding/inmarsat-std-c) or [iridium-toolkit](/docs/feeding/iridium) | Start from the radio and original carrier plan. A desktop audio pipeline or a raw burst file needs separate handling. |
| [radiosonde_auto_rx](/docs/feeding/radiosondes) or [RTLSDR-Airband](/docs/feeding/atc) | Recreate scan limits or voice channels. Check local results before moving uploads or ATC sign-in. |

For more clients and format limits, use the [decoder comparison](https://xng.airframes.io/docs/compare/).

## Keep ACARS Hub or acars_router {#router}

Check which component sends to Airframes. If the router forwards VDL2, this file sends **VDL2 packets only to that router**. Change the example ID and port and save it as `station.toml`. Run `xng station station.toml`.

A signed-in receiver can still synchronize its station name with Airframes. To skip that during a local test, set `XNG_STATION_SYNC=off` in the environment. On Linux or macOS, run `XNG_STATION_SYNC=off xng station station.toml`.

```toml
station-id = "MY-VDL2"

[outputs.airframes]
enabled = true
transport = "ports"

[outputs.airframes.vdl2]
targets = ["udp://127.0.0.1:15555"]

[[session]]
sdr = "driver=rtlsdr"
mode = "vdl2"
sample-rate = 2400000
center = "136.8M"
channels = ["136.650M", "136.975M"]
```

Check a fresh message at the router and confirm the station name. In Docker, use the destination service name on the shared network. Loopback addresses stay inside the current container. For several modes review [per-mode targets](/docs/xng/feeding#several-destinations-per-mode) before applying `transport = "ports"` to the whole station.

## Keep HFDL Observer {#observer}

If Observer controls tuning, keep its managed dumphfdl process. Changing `decoder_path` alone breaks the command line. For a receiver controlled by xng, leave that radio out of Observer’s local receivers. Keep its UDP listener running and use the actual address and port from `observer.hfdl_listener`.

```bash
xng listen --sdr driver=airspyhf --mode hfdl -r 768000 -c 10060k \
  --channels 10027k,10060k,10087k --hfdl-output udp://127.0.0.1:5542
```

This example uses an Airspy HF+ and a same-host listener on 5542. Match a new packet’s time and frequency to the heat map. Append `k` to dumphfdl’s kHz values, even above 10000. For piped IQ, multiple destinations, statsd and log rotation, see the [Observer guide](https://xng.airframes.io/docs/hfdl-observer/).

## Verify and roll back

Check fresh timestamps at the receiver, downstream app and [Airframes station](/docs/feeding/your-station). Disable duplicate senders before enabling automatic startup.

If the installer made the switch, review `/opt/airframes/config/old-decoders.tsv` and use its [restore-decoders command](/docs/feeding/installer). For a manual switch, stop xng, restore the saved configuration, start the original reader and check the timestamps again.
