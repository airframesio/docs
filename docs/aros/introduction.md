---
sidebar_position: 1
title: Airwaves OS
description: Airwaves OS is an operating system for radio receivers - flash it, open a web page, and receive and feed ACARS, VDL2, HFDL, AIS, ATC audio, balloons and more with no command line.
---

# Airwaves OS

**Airwaves OS** is an operating system for radio receivers. Flash it to a Raspberry Pi, a mini PC or a virtual machine, open its web page, and it finds your radios, works out what you can receive where you live, and runs the decoders for you. Tagline: radio software that just works.

It is built on Armbian, keeps the host minimal, and runs every decoder as a container from an app catalog. [xng](/docs/xng) is its default decoder and the easiest way to feed Airframes, and the familiar decoders (acarsdec, dumpvdl2, dumphfdl, AIS-catcher, ADS-B Ultrafeeder, ACARS Hub, rtl_433 and others) are in the catalog too. It isn't tied to Airframes: feed any aggregator, or none.

Website: [airwavesos.com](https://airwavesos.com). Source: [github.com/airframesio/airwaves-os](https://github.com/airframesio/airwaves-os).

## What it does

- **Guided setup.** Checks the device and its radios, asks what you want to receive (aircraft datalinks, ATC voice, ships, balloons, ADS-B for partners), and proposes a plan that fits your radios, which you can adjust before applying.
- **Radios.** Identifies each SDR model (including telling an Airspy R2 from a Mini), assigns radios by serial number, checks the antenna by listening for real signals, and diagnoses USB bandwidth, dropped samples and decoder load per radio.
- **Feed Airframes.** One page sets up xng for every mode, with your station names, position and airband channels from the Airframes ATC catalog near you.
- **Live views.** A dashboard with live messages, a map of aircraft, ships, balloons and mesh nodes, and per-app status.
- **App catalog.** Install, configure, update and remove decoder and feeder apps, each with its own settings page.
- **Updates.** The OS and its apps update from the web page, on the stable, beta or dev channel, with release notes for every version.
- **Your Airframes account (optional).** Sign in to put your stations and device on your account, keep cloud backups, see device analytics and, on plans that include it, manage the device remotely from Airframes. Everything else works without an account. Feeds you turn on send to Airframes whether or not you sign in; signing in puts those stations on your account.
- **Fleet.** Several Airwaves OS devices can be paired and watched from one.

<div className="af-cards">
  <a className="af-card" href="/docs/aros/download"><strong>Install</strong><span>Download, verify and flash an image, or install over the network from Desktop.</span></a>
  <a className="af-card" href="/docs/aros/setup"><strong>Set up and feed</strong><span>First boot, guided setup, Feed Airframes, apps and updates.</span></a>
  <a className="af-card" href="/docs/aros/compatibility"><strong>Hardware</strong><span>Supported boards, radios and system requirements.</span></a>
</div>
