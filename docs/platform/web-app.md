---
sidebar_position: 2
slug: /using-airframes
title: "Web app"
description: "A tour of app.airframes.io: searching and watching messages, flights, aircraft, airports, route plans, military activity, space, stations, leaderboards, your account and referrals."
---

# The web app

[app.airframes.io](https://app.airframes.io) is the home of Airframes: every message the network hears, the flights built from them, and the stations that heard them. You can browse most of it without an account. Signing in adds your stations, saved searches, alerts and API keys.

## Messages

[Messages](https://app.airframes.io/messages) searches the archive of decoded ACARS, VDL2, HFDL, SATCOM and Iridium messages, or watches them arrive live. Switch between **Live** and **Archive** at the top.

Type in the search bar and each condition becomes a badge. You can type conditions as text too:

```text
tail:N123AB label:H1,4A alt:>30000 (role:tanker OR role:isr) -station:TEST-1 "AIR REFUEL"
```

- Words in quotes search the message text.
- `-` or `NOT` excludes a condition, `OR` and parentheses group them.
- **Advanced** opens a builder with every field, grouped by subject.

| Subject | Some of the fields |
|---------|--------------------|
| Aircraft | `tail`, `hex` (ICAO address), `type`, `airline`, `callsign` |
| Flight and route | `flight`, `from`, `to`, `airport` |
| Message | `label`, `text`, `dir` (uplink or downlink), `mode` (ACARS, VDL2, HFDL, SATCOM, Iridium, ADS-C) |
| Decoded content | `decoded` (OUT, OFF, ON, IN, position, ETA, gate, loadsheet, maintenance, CPDLC, route plan...), `cpdlc`, `loadsheet`, `wxobs`, `clearance`, `route_plan` |
| Military | `military`, `role` (tanker, transport, ISR...), `country`, `operator`, `mission_code`, `mission_from`, `mission_to` |
| Location | `alt`, `near`, `area`, `has_position` |
| Reception | `station`, `feeder`, `station_country`, `freq`, `level`, `errors`, `decoder` |

Signed in, you can save a search under a name and come back to it. The URL always holds the search, so you can bookmark or share it. Open a message to see its decoded fields, the flight it belongs to, and every station that heard it. Long messages sent in several blocks are shown joined.

The older Messages pages with sidebar filters are still at [Messages (Classic)](https://app.airframes.io/messages-legacy).

## Brief interruptions and maintenance

Live views reconnect automatically after a temporary network interruption. When
planned handoffs are enabled, the website can reconnect after a short randomized
delay during a deployment. Your page stays open; a full-page reload is not needed.
The connection indicator may briefly show disconnected while the new connection
is established. Logging out or entering a sign-in page stops the live connection.

After successful chat authentication, the updated client refreshes conversations,
unread activity, presence and the open conversation. If that refresh fails, a
warning asks you to reopen the conversation to try again. Live feed events missed
while disconnected are not automatically replayed. Use historical search for
persisted messages rather than expecting the live display to fill every gap.

If the connection stays offline, see [live connection troubleshooting](/docs/troubleshooting#live-website-connection).
Developers can follow the [API reconnect guide](/api/realtime#reconnecting-and-planned-maintenance).

## Flights

[Flights](https://app.airframes.io/flights) lists flights heard over datalink, with a live map. A flight's page brings together everything Airframes knows about it:

- **Status and times**: scheduled, estimated and actual departure and arrival, from OUT/OFF/ON/IN reports, ETAs and schedules the aircraft or airline sent; gates, terminals and baggage belts when they were named.
- **Event timeline**: each [decoded event](/docs/platform/decoded-data) in order: pushback, takeoff, position reports, CPDLC clearances, datalink switches, loadsheets, maintenance faults, landing.
- **Map and track**: positions from position reports, ADS-C and weather observations, with the planned route ahead.
- **Route plans**: the filed and active routes and every reroute (see [Route plans](#route-plans-fixes-and-airways)).
- **Faults**: the warnings and failures the aircraft reported on the flight, live or in its post-flight report (see [Faults](#faults)).
- **Legs**: through flights that keep their number across several legs are split into one flight per leg and linked.
- **Heard by**: which stations received the flight, on which modes.
- **Messages**: every message of the flight.

Because Airframes builds flights from datalink and not ADS-B, it follows flights over oceans and polar routes through HFDL and satellite links.

## Aircraft, airlines and airports

- [Aircraft](https://app.airframes.io/airframes): look up an aircraft by registration or ICAO address for its type, operator, photos, recent flights and messages.
- [Airlines](https://app.airframes.io/airlines): each airline's activity, flights and aircraft.
- [Airports](https://app.airframes.io/airports): an airport's departures and arrivals, weather, charts (linked from their official sources) and the stations near it.

## Faults

[Faults](https://app.airframes.io/faults) shows the faults aircraft reported over datalink: Airbus warnings and failures (live and from the post-flight report), Boeing PLF and FDE faults, Bombardier MDC faults and Boeing 717 fault lists. To narrow the list:

- search by text, ATA reference, tail or flight
- filter by kind, ATA chapter, aircraft type, airport or time

A summary shows the most common systems and the aircraft with the most faults. Each fault opens with its evidence: the messages that reported it, with the station that heard each one, and its flight. Faults are linked from flight pages (the Faults card), aircraft pages (fault history) and message pages. See [aircraft faults](/docs/platform/decoded-data#aircraft-faults).

## Route plans, fixes and airways

- [Route plans](https://app.airframes.io/route-plans): flight routes heard over datalink: FMS flight plans, departure, oceanic and CPDLC clearances, crew requests and ADS-C predicted routes, with every reroute kept as a new version and the difference shown.
- [Fixes and navaids](https://app.airframes.io/fixes): waypoints, VORs, NDBs and airways from public sources (FAA NASR and OurAirports), plus positions learned from flight plans. A fix's page shows the airways through it and the flights routed over it. Fixes in route plans link here.

## Military activity

[Military](https://app.airframes.io/military) shows military aircraft and their datalink traffic: mission reports (departure, position, approach, OUT/OFF/ON/IN, flight plans, weather requests), routes and the aircraft involved, by role (tanker, transport, ISR and others) and country. Aircraft are identified from published military ICAO address blocks and registries.

Its tabs:

- **Orbits:** racetracks and circles flown by tankers, surveillance and patrol aircraft, found in their tracks. Each shows its size, place, laps, time on station and altitude. Holding patterns near airports are marked.
- **Airlift and surges:** mission departures and arrivals by airport and route, compared with the four windows before. A surge is at least twice the usual traffic and at least five mission legs.
- **Base watch:** a page for each airport, for example [ETAR](https://app.airframes.io/military/bases/ETAR). It shows daily missions, connected airports, aircraft types, forces and military flights inbound now.
- **Forces:** military aircraft in the air now by country, category and type, and the forces sending mission reports.
- **Naval:** warships and naval auxiliaries on AIS, typed as military or carrying a navy prefix in their name.
- **Space:** military launches (by provider, mission or payload) and military satellites by owner.

## Datalink networks

- [VDL2 ground stations](https://app.airframes.io/vdl): the VDL2 ground station network and which stations aircraft are talking to.
- [HFDL](https://app.airframes.io/hfdl): HFDL ground stations, frequencies in use, and messages.
- [Frequency usage](https://app.airframes.io/frequency-usage): activity by protocol, frequency and country.

## Space

[Space](https://app.airframes.io/space) covers rocket launches (schedule and history), satellites (where each one is now, its ground track, orbit and radio frequencies), spaceports and launch pads, and space companies and agencies. Orbits come from CelesTrak.

## Stations and the community

- [Stations](https://app.airframes.io/stations): every feeder station, with what it hears, its modes and its uptime. Also [by country](https://app.airframes.io/stations/by-country). Each station page has an **Activity** section covering up to 90 days: messages per day by feed, the last 24 hours by hour, hours on the air, farthest reception (VHF and HFDL), aircraft heard for the first time, and the airlines, aircraft types, airports by country and frequencies it hears most. The same data is at [`GET /v1/stations/{id}/activity`](/api).
- [Leaderboard](https://app.airframes.io/leaderboard): top stations and feeders, with streaks and rank changes. Signed in, your own rows are highlighted and you can jump to them.
- [Patches](https://app.airframes.io/patches): badges that stations and feeders earn for what they receive and how long they keep at it, shown on station pages and public profiles. See [Patches](#patches) below.
- [Ingest stats](https://app.airframes.io/ingest-stats): what the network is receiving right now, by mode and ingest.
- [Community](https://app.airframes.io/community): members, direct messages and community tools.

## Patches

Patches are earned, never bought, and never taken away. Each one has a family (its outline), a tier (its border: bronze, silver, gold, then aurora for the rarest) and a signal (its color). Most are worked out every night from the day's data: how much a station hears and how far, how many aircraft, airlines, airports, countries and ships, how many days in a row it stayed on the air, and some rare catches. A few unusual ones are checked by a person before they are awarded. Nothing rewards switching a station off, and there are no negative patches.

Each patch page shows how rare it is: the share of active stations (or feeders with an active public station) that hold it. When you earn a patch, or the next tier of one, you get an email; choose daily or a weekly roundup under [Email preferences](https://app.airframes.io/user/settings/email-preferences#patch-emails).

## Your account

Your [dashboard](https://app.airframes.io/user/dashboard) shows your stations and their health. To add a station, see [Your station](/docs/feeding/your-station). In settings you can:

- create **API keys** for the [API](/docs/platform/data-access)
- choose **notifications**: station outage alerts by email, browser push or webhook
- link **connected accounts** (Google, GitHub, Discord) to sign in with them
- manage your **plan and billing**, see [Feeder Pro](https://app.airframes.io/feeder-pro) eligibility, and set **email preferences** and **privacy**
- connect a device such as an ATC feeder at [app.airframes.io/device](https://app.airframes.io/device)

## Refer a friend

[Refer a friend](https://app.airframes.io/refer) (in the user menu) gives you a personal link, a QR code and a short code to share. **Show QR full screen** turns the page into a card someone can scan from your phone, and the share cards on the home page and your dashboard use your link while you are signed in.

- **Your friend** gets a discount on their first Pro or Business payment when they subscribe within 90 days of joining. The link only works for new accounts. A friend who signed up without it can type your code under Refer a friend within 14 days.
- **You** earn a share of every plan payment they make, before tax, for as long as they keep paying. The share goes up once five or more friends are paying, so five friends on Pro cover a Pro plan.
- **Credit** is added to your Airframes billing account 30 days after each payment and comes off your next invoices: a plan, an upgrade or a sponsorship. It has no cash value. Refunded or disputed payments earn nothing.
- **Stats**: the page counts link opens and QR scans each day, sign-ups, paying friends, credit added and credit still waiting, with a 30-day chart. A monthly summary email can be turned off under [Email preferences](https://app.airframes.io/user/settings/email-preferences).

The current percentages are shown on the page. Referrals that share a payment card or sign-up address with yours are checked by hand before credit is added. The full rules are in the [Terms & Conditions](https://app.airframes.io/terms) under "Referral program". In the desktop and mobile apps, **Account > Plan and billing > Refer a friend** opens the same page.

### Perks

Once your credit pays for your plan, you keep earning perks as more friends pay. A friend **counts** once credit from one of their payments has been added (30 days after they paid). Perks you reach are yours to keep, like patches.

| Friends who count | Level | Perks |
|---|---|---|
| 1 | Bronze | Ambassador patch |
| 5 | Silver | Silver patch |
| 10 | Gold | 1.5x your plan's API limits, 180 days of message history, a personalized [Airframes Shop](https://shop.airframes.io) item |
| 25 | Aurora | Twice your plan's API limits, 365 days of history, a second Shop item |
| 50 | Legend | Business API limits (or twice your plan's, if higher), an engraved trophy |

API limits and history apply to your account automatically. When you reach a level with an item, we email you, then get in touch to help you choose it and to ask where to send it. Refer a friend shows your level, how many more friends the next one needs, and the items you earned. You can also choose to appear on the **Top sharers** list, which shows only your username, level and number of friends who count.

## Tips

- **Times are UTC** throughout the app.
- **Message labels** such as `H1`, `SA` and `5Z` tell you what kind of message it is. See the [glossary](/docs/glossary) and the [ACARS message documentation](https://github.com/airframesio/acars-message-documentation).
