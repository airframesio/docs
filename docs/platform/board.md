---
sidebar_position: 9
title: "Airport Board"
description: "board.airframes.io is a live split-flap departures and arrivals board for any airport, powered by Airframes live flights."
---

# Airport Board

[board.airframes.io](https://board.airframes.io) is a live split-flap departures and arrivals board for any airport in the world, built from the flights Airframes hears. Put it on a laptop, a tablet or a TV.

## Using it

- **Pick an airport**: search more than 20,000 airports by IATA or ICAO code, city or country. With nothing typed you get **Popular**, **Nearby** and **Recent** airports. Press `/` to search from anywhere.
- **Departures and arrivals** update the moment the data changes, with split-flap animation and optional sounds and voice announcements. The board shows as many rows as fit the screen and flips through the rest.
- **Weather**: the airport's current METAR, with its flight category (VFR, MVFR, IFR, LIFR), wind and temperature.
- **Flight details**: click a flight for its aircraft photo, registration, ICAO address and status.
- **Watch a flight**: tap **Watch** and the board chimes (and can speak) when its status changes. `?watch=BA178` makes a single-flight page you can share or pin to your home screen.
- **Several airports** side by side, a **kiosk** mode that pages through departures then arrivals, and a **TV mode** (`?tv=1`) for across-the-room displays.
- Many airports have their own look, and units and clocks (local and UTC) follow the airport and your region; change them in Settings.
- **3D view**: press **3D** in the top bar (or `3`, or open `?view=3d`) for a slowly orbiting 3D view of the airport and the airspace within 60 NM, with live aircraft, their recent trails, arrivals in mint and departures in amber. It works in kiosk mode too, so a small screen can show it all day. The map comes from OpenStreetMap ([OpenFreeMap](https://openfreemap.org)) and the terrain from Terrain Tiles on AWS.
- **Phones**: on a phone the board switches to a layout made for the small screen.
- Install it as an app (Add to Home Screen).

Departures drop off 30 minutes after they leave, and arrivals an hour after they land.

## Signing in

Sign in with your Airframes account (or paste an API key) for your plan's features. The board never sees your password.
