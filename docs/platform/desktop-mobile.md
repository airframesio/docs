---
sidebar_position: 7
title: "Desktop and Mobile"
description: "Airframes Desktop for macOS, Windows and Linux, and Airframes Mobile for iPhone, Apple Watch and Android: live map, messages, ATC with captions, boards, watchlist and your own receivers."
---

# Desktop and Mobile

Airframes Desktop and Mobile are one native app for macOS, Windows, Linux, iPhone, Apple Watch and Android. It has everything on the web app, plus things only a native app can do: notifications, a menu bar view, captions made on your own device, and watching your own receivers even with no internet.

The apps are free and in **alpha**: they change often, sometimes several times a day, and update themselves.

## Get it

| Platform | Requirements | Where |
|----------|--------------|-------|
| macOS | macOS 11 or later, Apple silicon and Intel (one universal app) | [app.airframes.io/desktop](https://app.airframes.io/desktop) |
| Windows | Windows 10 and 11, 64-bit | [app.airframes.io/desktop](https://app.airframes.io/desktop) |
| Linux | x86-64: AppImage, `.deb` (Debian, Ubuntu) or `.rpm` (Fedora, RHEL) | [app.airframes.io/desktop](https://app.airframes.io/desktop) |
| iPhone and Apple Watch | iOS 16 or later, through Apple's TestFlight beta | [app.airframes.io/mobile](https://app.airframes.io/mobile) |
| Android | Android 8 or later, 64-bit (arm64), direct download (APK) | [app.airframes.io/mobile](https://app.airframes.io/mobile) |

The apps aren't in the App Store or Google Play yet. On Android the app checks for new versions and offers to install them; on iPhone and Apple Watch, TestFlight delivers updates. You don't need an account to browse. Signing in (in your browser, so the app never sees your password) adds your stations, watchlist sync and your plan's features.

## What it does

- **Live map**: up to 15,000 aircraft plus ships and weather balloons, drawn at their real size. Light, dark, streets, satellite and terrain maps. **Track** mode follows one aircraft. Map settings are remembered.
- **Messages**: decoded ACARS, VDL2, HFDL and SATCOM with flight events, positions, loadsheets, gates and ETAs, searchable as they arrive, with the same search as the [web app](/docs/using-airframes#messages).
- **Flights**: status and times, the event timeline, track and route ahead, route plans and their changes, faults, legs and who heard it. Open any flight in its own window.
- **ATC**: tower, ground and approach audio with captions from the feeder or from a speech model on your device. Scan a whole airport at once, get alerts on guard and emergency words, and like calls to keep them (they appear under **Liked calls**, shared with the ATC site). See [ATC](/docs/platform/atc).
- **Faults**: the fault history of every aircraft and the faults on each flight, searchable by ATA chapter, type, airport and text, with the messages that reported them. See [aircraft faults](/docs/platform/decoded-data#aircraft-faults).
- **Airport boards and charts**: departures and arrivals for any airport, with gates and delays, plus the airport diagram and charts.
- **Watchlist and notifications**: watch a flight number or tail and get a notification when it shows up live and when it leaves the feed. The Apple Watch app shows your watched flights with route, altitude and speed.
- **Search everything** from the keyboard (`⌘K` on a Mac): flights, aircraft by tail or ICAO address, stations, airports, pages and actions.
- **Military activity**: mission reports, orbits flown by tankers and surveillance aircraft, airlift surges, base watch pages, forces, naval vessels and military space, the same views as the [web app](/docs/using-airframes#military-activity).
- **Space**, **ships** and **balloons**, each with their own pages.
- **Your stations**: status and message counts, alerts when one goes quiet, 90 days of activity charts (messages by feed, hours on the air, farthest reception, new aircraft, airlines and frequencies), leaderboards and patches.
- **Send to TV**: show a flight, aircraft, airport or station on a TV signed in to your account.
- **Menu bar or tray quick view**, keyboard shortcuts, and light and dark themes.

## On your TV

A lean-back version for TVs shows the live map, your stations, flights and boards, and is controlled with the remote. On Google TV it is part of the Android app; Apple TV and Samsung TV versions are in testing. Sign in by scanning a QR code with your phone, and the TV appears under **Devices** on your dashboard, where you can remove it.

## Your own receivers

The **Receiver** page shows what your own decoders hear, live, even with no internet:

- point acarsdec, dumpvdl2, dumphfdl, JAERO or xng JSON output at the app (UDP or TCP)
- connect to a feeder that serves JSON, such as acars_router on Airwaves OS
- or stream your own Airframes stations

The app only watches: it never feeds Airframes. To feed, use [Airwaves OS, the installer or xng](/docs/feeding/how).

## Airwaves OS from your phone or computer

Desktop and Mobile can install Airwaves OS on a mini PC over your local network (network boot, no SD card or USB stick), and show your Airwaves OS devices' analytics. See [Install Airwaves OS](/docs/aros/download).

## Plans

The app is free. Some extras that cost money to run, such as streaming every aircraft on the map and more ATC channels at once, come with paid plans; feeders get many of them free with [Feeder Pro](/docs/feeding/your-station#feeder-pro). Plans are managed on [app.airframes.io](https://app.airframes.io/pricing), not in the app stores.
