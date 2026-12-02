---
sidebar_position: 4
title: "ATC"
description: "Listen to live air traffic control on atc.airframes.io: towers, approaches and centers side by side, a scanner, captions linked to flights, replay, alerts and flight follow."
---

# ATC

[atc.airframes.io](https://atc.airframes.io) plays live air traffic control audio from Airframes feeders: towers, ground, approach, departure and centers, several at once. Every frequency comes from a volunteer receiver running [xng airband](/docs/feeding/atc), so coverage grows with every feeder.

## Finding a frequency

Search for an airport, a facility (such as a TRACON or center) or a frequency, or pick an airport on the map. Each airport has its own page with its frequencies, the approach and departure facilities serving it, its airport diagram and charts, and what is live right now. Frequencies nobody feeds yet say so, with how to put them on the air.

## Listening

- **Board**: put any number of live frequencies side by side. Each tile shows a live trace, the words of the last transmission and its controls.
- **Scanner**:
  - **Scan** plays one frequency at a time and jumps to whoever keys up, holding through the reply (the hold time is adjustable).
  - **Focus** sticks to one frequency, and can scan the others while it is quiet.
  - **Mix** plays everything at once, spread across the stereo field; balance it with each tile's volume.
  - **Priority** channels cut in, **locked-out** channels are skipped, and **Duck others** keeps the rest faintly audible.
- **Best feed, or your pick**: when several receivers feed a frequency, the best one plays automatically. You can pin a particular receiver instead.

A frequency's own page adds a spectrogram, airtime and listener stats, every receiver feeding it with its quality, its transcript, and the facility's other frequencies.

Visitors hear one frequency at a time. Sign in with your Airframes account to hear several and use the scanner; paid plans and [Feeder Pro](/docs/feeding/your-station#feeder-pro) get more.

## Captions and linked transcripts

Each transmission is captioned. Captions come from the feeder when its xng transcribes, or from a speech model that runs in your browser (the model downloads once and is cached; audio never leaves your browser).

Captions are written the way controllers mean them and linked: "lufthansa four fifty five" becomes *Lufthansa 455* (DLH455), and flights, airlines, registrations, runways, taxiways, headings, altitudes and flight levels, speeds, wind, frequencies, squawks, ATIS letters and times are highlighted. Each opens a card, such as the flight's status, route and aircraft, with links into the web app. **Raw** shows the words as transcribed.

## Replay

Missed something? A frequency keeps its last 10 minutes of calls. Press play to see them and hear any call again; live audio is turned down while you replay.

## Alerts

Press the bell on a frequency to get an alert when it goes active. Desktop and Mobile can also alert on guard (121.5) and emergency words.

## Follow a flight

**Follow** takes a callsign, registration or airport and keeps you on the right frequency as the flight moves: ground, tower, departure, center and approach. It is part of the paid plans and Feeder Pro.

## Keyboard

`Space` play or pause, `S` / `F` / `M` scan, focus and mix, `1` to `9` focus a tile, `N` skip, `P` priority, `L` lock out, `/` search, `?` help.

## Also in the apps

[Desktop and Mobile](/docs/platform/desktop-mobile) include ATC with the same scanner and captions, plus a speech model that runs on your computer, and scanning every position at an airport at once.

## Put a frequency on the air

All it takes is an RTL-SDR, an airband antenna and xng: see [Feeding ATC audio](/docs/feeding/atc).
