---
sidebar_position: 3
title: Set up and feed
description: Find your Airwaves OS device, run guided setup, feed Airframes with xng, install apps, sign in, and keep it updated.
---

# Set up and feed

## Find the device

If you set a hostname in Flasher, use it in the browser and SSH commands below. For example, open `http://roof-radio.local` for a receiver named `roof-radio`.

Otherwise open **`http://airwaves-XXXXXX.local`** on the same network. The last six characters come from the device’s network address. You can find them in the following ways.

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

The page also shows xng's connection to Airframes: whether it is connected, the account it is linked to, and each feed with the health of its radio. Switches there turn xng's own web interface (port 8090) on or off and decide whether xng shares the drones it finds.

Keep the xng app up to date from **My apps**: newer versions bring new modes and decoders, and since xng 0.35.2 every feed goes to Airframes over one QUIC connection. A mode the installed xng doesn't have yet is refused with the version it needs.

Already feeding another aggregator? Its app keeps running; xng only takes the radios you give it.

## ADS-B networks

Airframes does not take ADS-B, so your ADS-B goes to the flight tracking networks you choose. From 1.0.81 the **ADS-B networks** tab in **Feeds** lists every network you can share with (49 in 1.0.85), with who runs each one, what it does with the data and whether it needs an account. Nothing is shared until you pick a network. [ADSB.world](https://adsb.world/) compares them.

- **Most networks** (38, among them adsb.lol, adsb.fi, ADS-B Exchange, TheAirTraffic, FlightDeck, Skydex and ADSB Italia, plus ADSB.co from 1.0.85): pick them on the tab and choose your ADS-B source (xng, readsb, Ultrafeeder or a receiver elsewhere on your network). One app, the **ADS-B Networks Feeder**, sends to all of them. Where a network runs MLAT you can turn it on for that network; it uses the antenna position under **Settings → Location**, so set the height carefully.
- **Feeder IDs.** Airwaves OS makes a feeder ID for each of those networks and keeps it, also while the network is off, so the network keeps seeing the same station. Some networks let you claim your station on their site with the ID the tab shows. Skydex hands out its own: add your station on the Skydex site first, then paste the ID it gives you.
- **Networks with their own feeder** (Flightradar24, FlightAware, Plane Finder, AirNav Radar, OpenSky Network, ADSBHub, RadarVirtuel, 1090MHz UK, sdrmap, Plane.Watch and Airplanes.live): install the feeder from **Apps**, choose your ADS-B source and enter the key or account the network gave you. The key is checked before the app is installed. ADSBHub reads SBS, which xng serves only while ADS-B is its only mode.
- **Is it working?** The tab shows each network's connection, MLAT state and uptime over the last 24 hours, the feeder IDs, and links to check your station on the network's own site. Keys are never shown whole.

ADSB Italia also takes ACARS, VDL2 and HFDL from xng; turn that on in the Feeds overview.

## Radios and their settings

**Radios** lists every SDR with its model, serial number and job. Open a radio's **Settings** to change what that model offers:

- **Bias tee**: powers an LNA or active antenna over the coax (RTL-SDR Blog, Airspy, HackRF, SDRplay). Leave it off for a plain antenna that is a DC short.
- **Gain**: the radio's own gain stages (the HackRF's amplifier, LNA and VGA; an RTL-SDR or Airspy gain), or automatic gain on SDRplay radios.
- **Filter, antenna port, notches**: the IF filter width, the RSP2 and RSPdx antenna inputs, and the FM and DAB notch filters.

xng restarts with the new settings when you save. Settings stay with the radio's serial number, so they follow it to another USB port.

**SDRplay radios** (RSP1, RSP1A, RSP1B, RSP2, RSPduo, RSPdx, RSPdx-R2) need SDRplay's own software, which can't be shipped with Airwaves OS. Accept SDRplay's license on the Radios page and xng downloads it from sdrplay.com on the device. They need xng 0.40.0 or newer. Images from 1.0.68 on also give access to the RSP1B, RSPdx and RSPdx-R2 and keep the kernel's TV driver off the RSP1: on a device flashed with an older image, flash a new one if one of these radios isn't found.

## Watch it work

- **Overview**: system health, radios, apps and message rates.
- **Live messages** and the **map**: what your station decodes right now, aircraft, ships, balloons and mesh nodes.
- **SDR diagnostics**: per radio, the USB bus load, dropped samples, decoder CPU, noise floor and signals heard, marked over, OK, under or unused, with suggestions. It tells a USB bottleneck from decoders that fall behind on CPU, which need a faster computer rather than another USB port.
- **Radiosondes** (with radiosonde_auto_rx installed): each balloon auto_rx tracks, with its latest telemetry, its track and the predicted burst and landing points.
- **Military**: the military aircraft (public military address ranges, the decoder's aircraft database, military callsigns and your own watch list) and naval vessels (AIS type 35) your device has heard. The map shows aircraft tracks for the last 90 minutes and vessel tracks for up to six hours, outlines orbits and racetracks with their laps, size, direction and altitude, and the list keeps everything heard in the last day. Add aircraft that fly on civil addresses to the watch list. It all stays on the device and starts over when the system manager restarts.

## Apps

The **App catalog** holds:

| Kind | Apps |
|---|---|
| Decoders | xng, acarsdec, dumpvdl2, dumphfdl, AIS-catcher, readsb, ADS-B Ultrafeeder, dump978, rtl_airband, rtl_433, SatDump, radiosonde_auto_rx |
| Feeders and routing | ADS-B Networks Feeder, the feeders for Airplanes.live, Plane.Watch and the other networks under [ADS-B networks](#ads-b-networks), Ship Feeder, ACARS Router |
| Viewers | ACARS Hub, tar1090 |

Each installs as a container with its own settings and, where it has one, its own screen in the control app. Only one app can use a given radio at a time.

- **App sites.** Apps that serve their own web page (xng's dashboard and airband page, tar1090, AIS-catcher, ACARS Hub) appear under **App sites** in the sidebar while they are installed, and open at `http://<device>:<port>`.
- **Apps that need another app.** A feeder that forwards another app's data says what it needs, and installing it is refused with the reason when nothing can provide it. **Plane.Watch** is the first: pick its ADS-B source (xng is recommended; readsb, Ultrafeeder or a receiver elsewhere on your network also work), paste your Plane.Watch API key, which is checked before install, and confirm the location MLAT needs. A **Plane.Watch** page then shows whether Plane.Watch is receiving your ADS-B and MLAT data. Whenever one of its radios is on ADS-B, xng serves Beast data to the other apps on the device.
- **radiosonde_auto_rx** (1.0.69 and later) scans 400-406 MHz for weather balloons with one to three RTL-SDRs of its own. Its guided setup covers the radios, scan range, callsign, SondeHub uploads (off by default), APRS-IS, ChaseMapper/OziMux output, e-mail alerts, a rotator and web control; the passwords stay in its config file, out of the container's environment. Its sondes appear on the map with tracks and predicted paths (SondeHub's prediction when uploads are on, otherwise one made on the device) and its frames on Live messages. A balloon xng also hears is shown once. auto_rx's own web page opens from **App sites**. To feed Airframes from it too, see [Radiosondes](/docs/feeding/radiosondes).
- **Updates.** When an app's version changes, the Updates page lists what changed in every version between yours and the new one.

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
