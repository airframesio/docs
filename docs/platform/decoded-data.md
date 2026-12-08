---
sidebar_position: 3
title: "Decoded data"
description: "What Airframes reads out of datalink messages: flight events, positions, route plans, CPDLC and ADS-C, gates, loadsheets, maintenance, weather observations and datalink switches."
---

# Decoded data

A raw ACARS message is a few lines of airline shorthand. Airframes decodes each message as it arrives and turns what it finds into **flight events** on the flight it belongs to, and into a few dedicated datasets (route plans, weather observations, CPDLC, D-ATIS). That is what fills a flight's timeline, times, track and route in the web app, Desktop, Mobile, Globe and Board, and what you can search for with `decoded:` on the [Messages](/docs/using-airframes#messages) page.

The same decoders are open source: [acars-decoder-typescript](https://github.com/airframesio/acars-decoder-typescript) (used by the web app and many community tools) and the decoders built into [xng](/docs/xng), which share their test messages.

## Flight events

| Event | What it is | Comes from |
|-------|------------|------------|
| **OUT, OFF, ON, IN** | Gate departure, takeoff, landing, gate arrival, often with fuel on board, door, parking brake, engine start and APU details | OOOI reports in dozens of airline layouts |
| **ETA, ETD, STD, STA** | Estimated and scheduled times | ETA reports, dispatch releases, delay summaries, clearances |
| **POS** | A position, with altitude and often wind, temperature, speed, fuel and ETA | Position reports, ADS-C, weather observations |
| **GTAS** | Gate, stand or parking position, terminal and baggage belt | Gate uplinks, pre-departure clearances, crew messages |
| **LOADSHEET** | Weights and balance: passengers, zero-fuel, takeoff and landing weights | IATA loadsheets (final and preliminary), crew acceptances |
| **MAINT, WRN, FLR** | Maintenance faults with ATA chapter, warnings and failures | Boeing, Airbus and Bombardier fault reports, including the Airbus post-flight report. See [aircraft faults](#aircraft-faults) |
| **DIVERT** | The flight is heading to an airport other than its destination (a diversion, or a return to its departure airport) | Progress and ETA reports naming the new airport |
| **ENGT, ENGX, APU, PERF** | Engine trend and exceedances, APU starts and hours, engine reports, performance snapshots, takeoff data (runway, V1, VR, V2) | Maintenance and engine reports, FMS takeoff data uplinks |
| **PWI** | Winds the airline sent to the FMS for climb, cruise and descent | ARINC 702 wind uplinks |
| **LOGON, CPDLC_CONNECT, CLEARANCE, HANDOFF** | Datalink logons, controller clearances (level, route, speed, squawk), frequency handoffs | CPDLC over ACARS (FANS-1/A) and VDL2 ATN |
| **DCL** | Departure clearance | FANS departure clearances and free-text PDCs |
| **ROUTE** | A new version of the flight's route | See [route plans](#route-plans) |
| **LINK** | The aircraft switched datalink, such as from SATCOM to HF | Media advisories (label SA) |
| **WXRQ** | The crew asked for weather | Weather requests |

Each event keeps the message it came from, and its time is the time in the report when the report has one (a landing reported ten minutes late still lands at the right time). Copies of the same report heard by several stations make one event.

### How events fill in a flight

- **Times**: actual departure and arrival come from OUT/OFF/ON/IN, estimates from ETA reports, scheduled times from schedule messages about the flight itself.
- **Airports**: routes in the message fill the flight's origin and destination.
- **Legs**: a flight number that continues to a next leg (a through flight) becomes a new flight once there is evidence the next leg has started, such as a takeoff report on the new route.
- **Gates**: the latest arrival gate assignment wins, as long as it is for the flight's destination.

## Positions

Airframes doesn't ingest ADS-B. Positions come from what aircraft report over datalink:

- **Position reports** in many airline layouts (label 16, 32, H1 `POS`, airline snapshots)
- **ADS-C**: FANS-1/A over ACARS and ATN over VDL2. Reports carry position, altitude, speed, wind and temperature, and the predicted route ahead with ETAs. This is how oceanic flights are tracked.
- **Weather observations** with a position and time

These make up the flight's track, shown on every map.

## Route plans

Route plans are flight routes heard over datalink, kept as versions per flight:

- **Filed and active** FMS flight plans (uplinked and downlinked `FPN`)
- **Departure clearances** (FANS and free-text PDCs) and **oceanic clearances**
- **CPDLC route clearances** and crew route requests
- **Logons** with their departure and arrival
- **Predicted routes** from ADS-C

A plan that only drops fixes the aircraft has already flown is the same version; anything else is a new version, with the fixes added and removed. Fixes are placed from the message, airports, published navigation data, or positions learned from earlier flight plans, and link to their [fix pages](/docs/using-airframes#route-plans-fixes-and-airways). Browse them at [Route plans](https://app.airframes.io/route-plans).

## Aircraft faults

Aircraft report faults over datalink while they fly and again after they land. Airframes keeps each fault once per flight, together with every message that reported it:

- **Airbus** CFDS warnings and failures, sent live as they happen.
- **The Airbus post-flight report**, sent after landing. It lists every warning and failure of the flight, including the ones that happened out of radio range.
- **Boeing** present leg faults (PLF) and flight deck effects (FDE).
- **Bombardier** maintenance computer (MDC) faults.
- **Boeing 717** fault lists.

Each fault has:

- its ATA chapter and reference (for example 34-10-00, Navigation)
- its text (`NAV ADR 2 FAULT`)
- the system that reported it
- the flight phase it happened in (engine start, cruise, landing...)
- whether it was heard live or only in the post-flight report

A live warning and the same entry in the post-flight report make one fault with both messages as evidence. Faults also appear as WRN, FLR and MAINT events on the flight's timeline.

Browse and search them at [Faults](https://app.airframes.io/faults), where you can filter by aircraft, type, airport, ATA chapter or text. A flight's page lists its faults, an aircraft's page shows its fault history, and each message links to the faults it reported.

## CPDLC and datalink ATC

Controller-pilot datalink messages are decoded into readable text: FANS-1/A CPDLC over ACARS (Inmarsat, Iridium, VHF) and ATN CPDLC over VDL2, with each element (`CLIMB TO FL350`, `CONTACT LONDON 132.840`) and its values. Logons, connects, disconnects and handoffs show which controller the aircraft is talking to. FANS text applications are decoded too: **D-ATIS** (digital ATIS for an airport, kept per airport and letter), **AFN** logons, and departure and oceanic clearances.

## Weather observations

Many airliners report winds, temperature and sometimes humidity and turbulence as they fly: AMDAR-style Boeing and Airbus ACMS reports, climb and descent reports, and weather track reports. Airframes stores each observation with its position, altitude and time (around 450,000 a day), and adds the positions to the flight's track. Feeding ACARS, VDL2, HFDL or SATCOM is enough; see [Weather observations](/docs/feeding/weather-observations).

## Military missions

Military mission messages (ARINC 702 "MD" reports: mission start, positions, approach, OUT/OFF/ON/IN, flight plans, weather requests, free text) are decoded into flight events like civil ones, with the mission callsign and route. See [Military activity](/docs/using-airframes#military-activity).

## Multi-block messages

Long messages are sent in several ACARS blocks, often received by different stations. Airframes joins the blocks back into one message, so a fault list or loadsheet is decoded whole.

## Getting at it

All of this is in the [API](/docs/platform/data-access): flight events on each flight, route plans, aircraft faults, weather observations, CPDLC messages and D-ATIS, and the decoded fields of each message.
