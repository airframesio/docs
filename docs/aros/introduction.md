---
sidebar_position: 1
title: Airwaves OS
description: Airwaves OS is an operating system for radio receivers - flash it, open a web page, and receive and feed ACARS, VDL2, HFDL, AIS, ATC audio, balloons and more with no command line.
---

# Airwaves OS

**Airwaves OS** is an operating system for radio receivers. Flash it to a Raspberry Pi, a mini PC or a virtual machine, open its web page, and it finds your radios, works out what you can receive where you live, and runs the decoders for you. Tagline: radio software that just works.

It is built on Armbian, keeps the host minimal, and runs every decoder as a container from an app catalog. [xng](/docs/xng) is its default decoder and the easiest way to feed Airframes, and the familiar decoders and feeders (acarsdec, dumpvdl2, dumphfdl, AIS-catcher, readsb, ADS-B Ultrafeeder, tar1090, dump978, ACARS Hub, ACARS Router, rtl_airband, rtl_433, SatDump, radiosonde_auto_rx, Ship Feeder, the ADS-B Networks Feeder and feeders for Plane.Watch, Airplanes.live and nine more ADS-B networks) are in the catalog too. It isn't tied to Airframes: feed any aggregator, or none.

Start with [Airwaves Flasher](https://flasher.airwavesos.com/) or follow the [manual installation guide](/docs/aros/download). If you already run Airwaves OS, use **Updates** in the device dashboard to read release notes and update in place. You don’t need to flash the card again.

Website: [airwavesos.com](https://airwavesos.com). Source: [github.com/airframesio/airwaves-os](https://github.com/airframesio/airwaves-os).

## What it does

- **Guided setup.** Checks the device and its radios, asks what you want to receive (aircraft datalinks, ATC voice, ships, balloons, ADS-B for partners), and proposes a plan that fits your radios, which you can adjust before applying.
- **Radios.** Identifies each SDR model (including telling an Airspy R2 from a Mini, and a HackRF Pro from a HackRF One), assigns radios by serial number, checks the antenna by listening for real signals, and diagnoses USB bandwidth, dropped samples and decoder load per radio. Each radio has its own settings: bias tee power for LNAs and active antennas, gain stages or automatic gain, the IF filter, the antenna port and notch filters, as that model offers them.
- **Feed Airframes.** One page sets up xng for every mode, with your station names, position and airband channels from the Airframes ATC catalog near you.
- **Live views.** A dashboard with live messages, a map of aircraft, ships, balloons and mesh nodes, and per-app status.
- **Radiosondes.** radiosonde_auto_rx installs from the catalog with a guided setup, and a Radiosondes page shows each balloon's telemetry and predicted burst and landing. Its balloons are on the map with their tracks and predicted paths, next to the ones xng hears.
- **Military.** A page of the military aircraft and naval vessels your own radios hear, with their tracks, their roles and the orbits tankers and surveillance aircraft fly. It is built on the device from what it receives and nothing is fetched from the internet.
- **App catalog.** Install, configure, update and remove decoder and feeder apps, each with its own settings page. Apps that need another app's data (Plane.Watch needs an ADS-B source) say so and set themselves up from it, and apps with their own web interface (xng, tar1090, AIS-catcher, ACARS Hub) are listed under **App sites** in the sidebar.
- **Updates.** The OS and its apps update from the web page, on the stable, beta or dev channel, with release notes for every version and every change in an app since the version you run.
- **Your Airframes account (optional).** Sign in to put your stations and device on your account, keep cloud backups, see device analytics and, on plans that include it, manage the device remotely from Airframes. Everything else works without an account. Feeds you turn on send to Airframes whether or not you sign in; signing in puts those stations on your account.
- **Fleet.** Several Airwaves OS devices can be paired and watched from one.

<div className="af-cards">
  <a className="af-card" href="/docs/aros/download"><strong>Install</strong><span>Download, verify and flash an image, or install over the network from Desktop.</span></a>
  <a className="af-card" href="/docs/aros/setup"><strong>Set up and feed</strong><span>First boot, guided setup, Feed Airframes, apps and updates.</span></a>
  <a className="af-card" href="/docs/aros/compatibility"><strong>Hardware</strong><span>Supported boards, radios and system requirements.</span></a>
</div>
