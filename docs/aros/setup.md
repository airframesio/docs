---
sidebar_position: 3
title: Set up and feed
description: Find your Airwaves OS device, run guided setup, feed Airframes with xng, install apps, sign in, and keep it updated.
---

# Set up and feed

## Find the device

Open **`http://airwaves-XXXXXX.local`** in a browser on the same network. The last six characters come from the device's network address; if you don't know them:

- macOS: `dns-sd -B _http._tcp` lists "Airwaves OS on …".
- Linux: `avahi-browse -art | grep -i airwaves`.
- Any network: look in your router's list of connected devices for a name starting with `airwaves-`, and open `http://<its address>`.
- With a monitor attached, the console prints the address.

## Change the default password

The device ships with the user `airwaves`, password `airwaves` (root too). **Change both right away**, since anyone on your network could log in with them:

```bash
ssh airwaves@airwaves-XXXXXX.local
passwd
sudo passwd root
```

## Guided setup

The web page opens with guided setup:

1. **Device check**: the board, storage and network, each radio found with its model, and an antenna check: each free radio listens briefly and reports whether it hears real signals or is quiet, so a loose cable shows up before you wait for messages.
2. **What to receive**: aircraft datalinks (ACARS, VDL2, HFDL), ATC voice, ships, weather balloons, ADS-B for partner networks.
3. **The plan**: which radio does what, sized to what each radio can capture (an Airspy can carry two modes). Change any of it.
4. **ATC**: the airband channels near you from the Airframes ATC catalog, split across the radios you gave to voice.
5. **Apply**: the apps are installed and started.

Your location (from the browser, from your internet address, or typed in) decides which channels and ATC frequencies are near you. Set it under **Settings → Location**; public maps show it rounded.

## Feed Airframes

**Feed Airframes** sets up xng for every mode you chose, with one station per mode, your position, and airband channels picked from the Airframes ATC catalog near you. Sign in on that page (or under **Settings → Airframes**) to put the stations and the device on your Airframes account; your feeds then show up as yours straight away. Radiosondes have their own section there: band scanning (xng finds every sonde in the part of the band the radio holds, and the page shows what it is tracking), frequencies to lock out, and optional SondeHub and APRS uploads.

Keep the xng app up to date from **My apps**: newer versions bring new modes and decoders, and since xng 0.35.2 every feed goes to Airframes over one QUIC connection.

Already feeding another aggregator? Its app keeps running; xng only takes the radios you give it.

## Watch it work

- **Overview**: system health, radios, apps and message rates.
- **Live messages** and the **map**: what your station decodes right now, aircraft, ships, balloons and mesh nodes.
- **SDR diagnostics**: per radio, the USB bus load, dropped samples, decoder CPU, noise floor and signals heard, marked over, OK, under or unused, with suggestions.

## Apps

The **App catalog** holds xng, acarsdec, dumpvdl2, dumphfdl, AIS-catcher, ADS-B Ultrafeeder, ACARS Hub, RTL Airband, rtl_433 and more. Each installs as a container with its own settings and, where it has one, its own screen in the control app. Only one app can use a given radio at a time.

## Your Airframes account

Optional. Signing in links the device to your account, which adds:

- **Backups**: download a backup file any time (no account needed); linked devices on plans with backups also keep cloud backups.
- **Device analytics**: message rates, signal levels and system health over time, on the web app and Desktop. It never sends message contents or positions.
- **Remote control**, on plans that include it: manage the device (apps, feeds, settings, updates, reboot) from app.airframes.io, Desktop or Mobile. It is off until you turn it on at the device, uses one outbound connection (no port forwarding), shows a banner while someone is connected, and keeps an audit log. Some actions (SSH, the terminal, sign-out) can never be done remotely.

Billing is a link to airframes.io; there is nothing to buy on the device.

## Updates

**Settings → System Update** shows the installed and available versions with release notes, and applies updates to the OS, the control app and the apps. Choose a channel:

- **stable**: production releases (default)
- **beta**: early access to the next release
- **dev**: the latest builds, which can break

Changes always reach dev first, then beta, then stable.
