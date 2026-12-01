---
sidebar_position: 20
---

# Space Data

Airframes tracks space alongside aircraft, vessels and weather balloons. Everything about it lives under the **space** namespace: the `/v1/space/*` API, the `space_*` tables, and the Space layers on the Globe.

## What is covered

| Data | Where it comes from | Updated |
|------|---------------------|---------|
| Space companies, agencies and operators | GCAT, plus Airframes corrections | Weekly |
| Spaceports (launch sites) and their pads | GCAT, with Launch Library 2 pads matched to them | Weekly |
| Launch vehicles | GCAT | Weekly |
| Launches: the full log since 1957, upcoming launches and their missions | GCAT for history and outcomes, Launch Library 2 for schedules and status | Every 30 minutes for upcoming launches |
| Satellites, rocket bodies and debris | GCAT and CelesTrak SATCAT | Daily |
| Orbits (orbital elements) | CelesTrak; every element set is kept | Every 2 hours |
| Satellite radio transmitters | SatNOGS DB | Daily |

## Positions

Satellite positions and ground tracks are computed with SGP4, the model the published orbital elements are made for, from each object's newest element set. Near the element set's epoch that is accurate to about a kilometer for low orbits. Each position says which model made it (`model: "sgp4"`); in the rare case SGP4 cannot use an element set, a simpler estimate is used and the position is marked `approximate: true`.

## Events

The platform publishes space events on NATS under `v1.space.*`, alongside `v1.aircraft.*` and `v1.marine.*`:

| Subject | When |
|---------|------|
| `v1.space.launch.created` | A launch is first seen |
| `v1.space.launch.updated` | A launch's status or time changes (with the previous status and time) |
| `v1.space.object.created` | A newly catalogued object appears in the orbital elements |
| `v1.space.object.decayed` | An object reenters |
| `v1.space.orbits.synced` | A round of orbital elements was loaded |

## API

The endpoints are listed under **Space** in the [API reference](/api). A few examples:

- `GET /v1/space/positions?group=stations,visual` gives the current positions of the space stations and the brightest satellites.
- `GET /v1/space/objects/25544` returns the ISS with its latest orbit, approximate position, transmitters and launch.
- `GET /v1/space/launches?when=upcoming` lists the next launches.
- `GET /v1/space/sites/KSC` gives the Kennedy Space Center with its pads and launches.
- `GET /v1/space/sources` lists every source with its license and the credit to show.

## Credits

Show these wherever you show the data (`/v1/space/sources` has the exact text):

- **GCAT**, the General Catalog of Artificial Space Objects by Jonathan C. McDowell ([planet4589.org/space/gcat](https://planet4589.org/space/gcat/)), CC BY 4.0.
- **CelesTrak** ([celestrak.org](https://celestrak.org/)) for orbital elements and the satellite catalog.
- **Launch Library 2** by The Space Devs ([thespacedevs.com](https://thespacedevs.com/llapi)).
- **SatNOGS DB** ([db.satnogs.org](https://db.satnogs.org/)), CC BY-SA 4.0.
