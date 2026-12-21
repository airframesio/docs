---
sidebar_position: 4
title: "ATC"
description: "Find live ATC on the map, tune an airport, replay a missed call, build a scanner board and share reviewed highlights."
---

# ATC

[Airframes ATC](https://atc.airframes.io/) plays live radio from volunteer receivers running [xng airband](/docs/feeding/atc). Choose **Listen** to follow one airport or **Scanner** to build a board across several airports.

## Listening

1. Select **Change airport** or press `/`. Search by name or code, such as `KSFO`, and choose an airport with a live receiver.
2. Press **Listen live**. **All positions** follows whoever is talking. For example, you might hear a pilot on Ground and then hear Tower clear another aircraft for takeoff.
3. To stay on one frequency, tap the dial near it or choose the exact row under **Positions**. Select **All positions** or press `0` to resume switching.

The dial selects the nearest available frequency. If two positions use the same frequency, choose by name in the list. Use **Share** to send someone a link to the airport.

## Finding a frequency

Open [Map](https://atc.airframes.io/map/) from the navigation bar on desktop or mobile. Choose **Has feeds** to hide airports with no live receivers. Select an airport, then **Listen here** to open it in Listen. Choose **All frequencies** to see the airport's full lineup, including its diagram and charts when available. Select an individual frequency for its spectrogram, airtime, receivers, transcript and listener counts.

Looking for gaps in coverage? **Needs feeds** shows airports where some frequencies are live and others still need a receiver. **All** also shows airports with no coverage. The **Receivers** toggle shows where volunteers are feeding from.

## Scanner

From **Listen**, choose a position and press **Add 1 to scanner**. With **All positions** selected, the button shows how many new frequencies will be added. Existing frequencies stay on your board. **Open scanner** appears when the selection is already there.

| To do this | Choose |
| --- | --- |
| Hear one active channel at a time | **Scan**. Adjust **Hold** in **Controls** to wait longer for a reply. |
| Stay with one channel | **Focus**. Turn on **Scan when quiet** in **Controls** to hear other channels between calls. |
| Listen to several channels together | **Mix** spreads channels across the stereo field. Use each tile's volume slider to balance them. |

Use **Priority** to let a channel cut in or **Lock out** to skip it. **Duck others** keeps other channels faintly audible in Scan or Focus. When several receivers feed a frequency, ATC picks the best feed automatically. You can pin a particular receiver instead.

Visitors hear one frequency at a time. Your account determines how many audio streams can play together. A tile marked **activity only** can show someone talking while the available audio streams are in use.

## Captions and linked transcripts

Some receivers include captions. For other calls, open **Browser captions** and select **Turn on captions** to download a speech model that runs in your browser. The download size appears before you start. Browser captions appear when a transmission ends.

When ATC recognizes a callsign, it can display “lufthansa four fifty five” as *Lufthansa 455* (DLH455). Select a highlighted flight, runway or frequency for more context. You can also explore registrations, taxiways, headings, altitudes, speeds, wind, squawks and ATIS letters. In the frequency's transcript panel, **Raw** shows the original words.

## Replay and earlier calls

- **Replay last** or `R` plays the latest available call for your selected position or airport. Press `R` again to return to live audio.
- **Replay by time** lines up the last two minutes of available calls across positions. Choose a mark to replay it. With a row focused, use the left and right arrows to move between calls, then press `Enter`.
- **Recent calls** covers the longer window shown beside the heading. Search by position or caption. For example, try `Ground` or `hold short`.

Live audio turns down during replay. For an older recording, open the frequency and look under **Earlier calls**. Transcript access for archived calls depends on your plan.

## Likes

Tap the heart on a call to keep it in [Liked calls](https://atc.airframes.io/liked/) beyond the usual 180 days. Likes sync with Desktop and Mobile and help other listeners discover calls in Highlights.

## Highlights

[Highlights](https://atc.airframes.io/highlights/) ranks recent calls across frequencies. To hear a specific instruction, try [reviewed hold-short calls from the past week](https://atc.airframes.io/highlights/?hours=168&tag=hold_short).

- **Time window** and **Region** narrow the list by when and where a call was heard.
- **Highlight reason** explains why a call stood out. A reason can come from a transcript match, listener likes or activity on guard.
- **Staff tag** selects calls reviewed by the Airframes team. Choose a tag such as **Handoff** or **Go-around** from the filter or select it on a call.

Filters work together. If the list is empty, try a longer window or **Reset**. **Share filters** includes the filters in the link. Words you type in the search box only narrow the results in your browser and stay out of the link.

## Alerts

Press the bell on a frequency to get an alert when it goes active. Desktop and Mobile can also alert on guard (121.5) and emergency words.

## Follow a flight

Open [Follow](https://atc.airframes.io/follow/) with a callsign, registration or airport to follow a flight across ground, tower, departure, center and approach frequencies. It is part of the paid plans and Feeder Pro.

## Keyboard

| Key | Listen | Scanner |
| --- | --- | --- |
| `Space` | Play or pause | Play or pause |
| `/` | Change airport | Search frequencies |
| `1` to `9` | Select a position | Focus a tile |
| `0` | Return to all positions | — |
| `R` | Replay last call or return to live audio | — |
| `N` | Skip while on All positions | Skip this conversation |
| `S`, `F`, `M` | — | Scan, Focus or Mix |
| `P`, `L` | — | Toggle priority or lock out the current channel |
| `?` | Show shortcuts | Show shortcuts |

## Also in the apps

[Desktop and Mobile](/docs/platform/desktop-mobile) include ATC with the same scanner and captions, likes and liked calls, plus a speech model that runs on your computer, and scanning every position at an airport at once.

## For developers

See the [example for finding reviewed ATC calls](/api/examples#find-reviewed-atc-calls). The API supports `GET /v1/atc/transmissions?frequency=<key>`, `GET /v1/atc/transmissions/highlights` and `POST /v1/atc/transmissions/{id}/like`. See the [API reference](/api-reference).

## Put a frequency on the air

To contribute audio with an RTL-SDR, an airband antenna and xng, see [Feeding ATC audio](/docs/feeding/atc).
