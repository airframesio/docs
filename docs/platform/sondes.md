---
sidebar_position: 5
title: "Radiosondes"
description: "Weather balloon flights on Airframes: live tracks, burst and landing, temperature, humidity, pressure and wind by altitude, from Airframes feeders and SondeHub."
---

# Radiosondes

Weather services launch radiosondes on balloons, usually twice a day from hundreds of sites. Each one measures temperature, humidity, pressure and wind on its way up to 30 km or more, bursts, and falls back under a parachute. Airframes follows every flight it hears about, from launch to landing.

## Where the data comes from

- **Airframes feeders** running [xng or radiosonde_auto_rx](/docs/feeding/radiosondes). Their stations are credited like any other feed.
- **[SondeHub](https://sondehub.org)**, the community radiosonde network, whose live feed Airframes imports. SondeHub data is CC BY-SA 2.0, and Airframes credits it wherever it is shown.

The same sonde heard by both is one flight.

## What you can see

For each flight:

- **Track**: the balloon's path, with altitude, on the [Globe](/docs/platform/globe) and the Desktop and Mobile maps.
- **Sonde**: serial number, type (RS41, DFM, M10, M20, iMet, LMS6, Meisei and others) and firmware.
- **Launch site**: where it came from, and the site's typical burst altitude.
- **Burst and landing**: the highest point it reached, where it burst, and where it came down.
- **Weather**: temperature, humidity, dew point and pressure on every position, with speeds, satellites and battery.

## Weather profile (sounding)

A sonde flight is a vertical weather profile. The API returns it ready for a Skew-T or profile chart: temperature, humidity, dew point, pressure and wind at each altitude step, from the ascent or the descent:

```text
GET https://api.airframes.io/v1/sonde/flights/{id}/profile?step=100&leg=ascent
```

Other endpoints list active flights, flights in an area, a flight's positions and telemetry, sondes by serial, and launch sites. See the [API reference](/api-reference).

If you run xng, its [sonde station](/docs/xng/sonde-station) shows the same on your own receiver: history, a landing prediction and a Skew-T, and can share to SondeHub and APRS if you opt in.
