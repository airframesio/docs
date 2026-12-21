---
sidebar_position: 6
slug: /feeding/inmarsat-std-c
title: Inmarsat STD-C
description: Feed Inmarsat STD-C and EGC maritime safety broadcasts to Airframes with xng.
---

Inmarsat C carries the Enhanced Group Call (EGC) broadcasts ships receive at sea: SafetyNET navigational and weather warnings, search and rescue alerts, and FleetNET messages, sent in plain text from each ocean region's land earth stations.

<dl className="af-facts">
  <div className="af-fact"><dt>Band</dt><dd>1537–1542 MHz, 1200 sym/s BPSK</dd></div>
  <div className="af-fact"><dt>Hardware</dt><dd>RTL-SDR with an L-band patch and LNA (the same setup as Inmarsat Aero)</dd></div>
  <div className="af-fact"><dt>Feed to</dt><dd>QUIC 5580 from xng only</dd></div>
  <div className="af-fact"><dt>Shows up as</dt><dd>STD-C messages, stored per message with repeat counts</dd></div>
</dl>

## Why feed it

STD-C is the safety net of shipping: NAVAREA warnings, weather forecasts and distress relays, each tagged with the area it applies to. Airframes stores every message once, counts how many stations heard it, and keeps the area as coordinates, so warnings can be placed on a map beside the ships they concern.

## Feed it with xng

STD-C has no legacy Airframes port; it goes over xng's [QUIC feed](/docs/xng/feeding#one-connection-for-every-feed-quic), which is on by default since xng 0.35.2 (`--airframes-transport quic` turns it on in older versions).

```bash
xng listen --sdr driver=rtlsdr --mode std-c -r 2400000 -c 1537.500M \
  --channels 1537.700,1537.100 \
  --feed-airframes --station-id XX-KSEA-STDC
```

Check the patch and amplifier power requirements. Use `bias=1` only with a compatible radio, driver and antenna chain. An external bias tee is another option.

The NCS channel for your ocean region is the busiest; the scanner finds it (`xng scan --modes std-c`).

**Why xng:** it decodes EGC with named services, priorities and machine-readable areas, matching the reference decoders field for field, and it is the only decoder that feeds STD-C to Airframes.

:::info Other decoders
Scytale-C and stdcdec decode STD-C but have no Airframes output. Run xng for this mode.
:::

## Multiple carriers

As of xng 0.43.1, multiple STD-C carriers can share a receiver when they fit one capture. Check each carrier separately, then watch the radio loss counters as you add channels. See [shared radios](/docs/xng/station-file#several-modes-on-one-radio).
