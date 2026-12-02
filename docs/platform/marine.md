---
sidebar_position: 6
title: "Ships"
description: "AIS vessels and voyages on Airframes, from feeders and open national AIS sources, on Desktop, Mobile, Globe and the API."
---

# Ships

Ships broadcast AIS: their identity, position, course and speed, and details such as name, call sign, size and destination. Airframes collects AIS alongside aircraft, so ports and coasts show up on the same maps as the flights over them.

## Where the data comes from

- **Airframes feeders** running [xng, AIS-catcher or another AIS decoder](/docs/feeding/ais).
- **Open AIS sources**: national services that publish AIS openly, such as Fintraffic Digitraffic in Finland and the Norwegian Coastal Administration, plus AISStream. They appear as their own stations.

## Vessels and voyages

- A **vessel** is one ship by MMSI, with its name, call sign, IMO number, type, size and flag.
- A **voyage** is one trip of that vessel: its track, the destination and ETA it broadcast, and when it was last heard.

Ships are drawn at their real size and heading on the [Globe](/docs/platform/globe) and the [Desktop and Mobile](/docs/platform/desktop-mobile) maps, which also have a page per vessel with its voyage and track.

## API

The API lists active voyages, voyages in an area, a voyage's positions and AIS messages, vessels by MMSI, and the AIS a station received. See the [API reference](/api-reference).
