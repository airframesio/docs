---
sidebar_position: 10
slug: /feeding/weather-observations
title: Weather observations
description: How Airframes collects the winds and temperatures aircraft report in flight, from the ACARS you already feed.
---

Airliners measure the atmosphere as they fly, and many send it down: wind, temperature, sometimes humidity and turbulence, with the position and altitude, every few minutes in climb, cruise and descent. Airframes decodes these reports into weather observations, about half a million a day.

<dl className="af-facts">
  <div className="af-fact"><dt>Carried by</dt><dd>ACARS label H1 on any link: VHF ACARS, VDL2, HFDL, Inmarsat, Iridium</dd></div>
  <div className="af-fact"><dt>What to feed</dt><dd>Nothing extra. Any ACARS feed brings them</dd></div>
  <div className="af-fact"><dt>Shows up as</dt><dd>Observations per flight and by area in the API; points on the flight's track</dd></div>
</dl>

## There is nothing extra to set up

Weather observations aren't a separate radio mode. They ride inside the ACARS messages you already feed, so every [ACARS](/docs/feeding/acars), [VDL2](/docs/feeding/vdl2), [HFDL](/docs/feeding/hfdl) and [SATCOM](/docs/feeding/inmarsat-aero) station contributes. Airframes decodes them on its side, whichever decoder you run.

## What gets decoded

| Report | Sent by | Contents |
|---|---|---|
| Boeing ACMS (AMDAR style) `ABS` / `SB0` / `EB0` | American, United, Alaska, Southwest, WestJet, British Airways and many more | Position, altitude, wind, temperature, often humidity, one or many points per report |
| Climb and descent `A3M` / `D3M`, and Alaska `A3B` from the runway | American, Alaska and other US carriers | A profile of points every few hundred feet after takeoff and before landing |
| Weather track reports `TRP`, `TRP#` (Alaska), `A38` / `A39` `C1TRP` | Several carriers | Wind and temperature along the route in cruise |
| Airbus ACMS `WX02` | Airbus operators | Position, altitude, wind and temperature, alone or behind the ACMS header |
| Qantas `PO6` | Qantas | Position, wind and temperature |
| `WEATHER/POSITION REPORT` | Sun Country | Position, altitude, wind and temperature |

Each observation is stored with its own time (the report's time, completed to a date from when the message was received), position, altitude in feet, wind direction and speed, temperature and, when sent, humidity. Units differ between airlines and formats; Airframes converts them all.

## Where you see them

- **API**: `GET /v1/weather-observations` (by area and time) and `GET /v1/flights/:id/weather-observations`. See the [API reference](/api-reference).
- **Flight tracks**: observations with a position fill gaps in a flight's track where nobody receives ADS-B, except where a live position already covers that moment.

## Why it matters

These are the same aircraft reports (AMDAR) weather services feed into forecast models, normally only available to them. Every station that feeds ACARS helps put them in the open.

## Decoding them yourself

xng decodes the same reports into fields on your station (`weather_obs` in its ACARS output and dashboard), and so does the [acars-decoder-typescript](https://github.com/airframesio/acars-decoder-typescript) library Airframes uses. The three share their test cases, so they read every report the same way.
