---
sidebar_position: 1
---

# Decoder Clients

Decoder clients are the software that receives raw radio signals from your SDR and converts them into structured messages. Here are the decoders Airframes takes, and how each one feeds.

## xng

[Switch a receiver to xng](/docs/xng/migrate) or [convert a command](https://xng.airframes.io/docs/migrate/#converter). Keep the old service definition and test your local apps before moving a live feed.

[xng](/docs/xng) is the Airframes decoder: one program for VHF ACARS, VDL2, HFDL, Inmarsat Aero and STD-C, Iridium, AIS, airband voice, radiosondes and more, on every SDR at once, with Airframes feeding built in. It is what [Airwaves OS](/docs/aros/introduction) and the [installer](/docs/feeding/installer) set up. The decoders below are the established, single-mode alternatives; each [mode guide](/docs/feeding/modes) compares them with xng.

## acarsdec

[acarsdec](https://github.com/f00b4r0/acarsdec) is a multi-channel VHF ACARS decoder with built-in support for RTL-SDR, Airspy, SDRplay, and SoapySDR devices. It can decode up to 8 channels simultaneously within a 2 MHz band and output messages in JSON format for feeding to aggregation services.

- [How to Install and Configure](install-acarsdec)

## dumpvdl2

[dumpvdl2](https://github.com/szpajder/dumpvdl2) is a VDL Mode 2 message decoder and protocol analyzer. It supports multiple simultaneous channels, flexible output configuration (text, JSON, UDP, TCP, ZeroMQ), and message enrichment with aircraft data. This is the recommended decoder for VDL2 reception.

- [How to Install and Configure](install-dumpvdl2)

## dumphfdl

[dumphfdl](https://github.com/szpajder/dumphfdl) is a multichannel HFDL (High Frequency Data Link) decoder. It receives ACARS messages, ADS-C position reports, and CPDLC communications from aircraft over HF radio, providing tracking data for flights over oceans and remote areas.

- [How to Install and Configure](install-dumphfdl)

## iridium-toolkit

[iridium-toolkit](https://github.com/muccc/iridium-toolkit) is a set of tools developed by the Chaos Computer Club Munich to parse and decode Iridium satellite frames. It processes demodulated Iridium packets (from gr-iridium or iridium-sniffer) and extracts ACARS messages transmitted over the Iridium satellite constellation.

- [How to Install](install-iridium-toolkit)

## iridium-sniffer

[iridium-sniffer](https://github.com/alphafox02/iridium-sniffer) is a standalone Iridium satellite burst detector and demodulator written in C. Created by Aaron (the developer behind DragonOS), it provides a lightweight alternative to gr-iridium that runs efficiently on lower-power systems like the Raspberry Pi without requiring GNU Radio. Compatible with HackRF, BladeRF, USRP, and SoapySDR (including RTL-SDR). Its output feeds directly into iridium-toolkit for ACARS decoding.

## JAERO

[JAERO](https://github.com/jontio/JAERO) is an open source decoder for Inmarsat AERO satellite signals. It demodulates and decodes ACARS messages, ADS-C position reports, and CPDLC from the Inmarsat satellite constellation's L-Band aeronautical channels. JAERO provides a GUI and feeds Airframes over UDP (see [Inmarsat Aero](/docs/feeding/inmarsat-aero)).

## satdump

[satdump](https://github.com/SatDump/SatDump) (also available as `satdump-cli`) is a general purpose satellite data processing application that can decode Inmarsat and other satellite signals. Airframes has no ingest for its output; use xng or JAERO to feed Inmarsat Aero.

## vdlm2dec

[vdlm2dec](https://github.com/TLeconte/vdlm2dec) is an older VDL Mode 2 decoder. For new installations, [dumpvdl2](#dumpvdl2) is recommended as it offers more features, better output options, and active development.

- [How to Install](install-vdlm2dec)

---

## Multi-Decoder Tools

These tools manage multiple decoders together and simplify complex setups.

### ACARS Hub

[ACARS Hub](https://github.com/sdr-enthusiasts/docker-acarshub) is a Docker-based all-in-one solution that runs acarsdec, dumpvdl2, and dumphfdl inside a single container with a built-in web dashboard. It handles decoder orchestration, message routing, and feeding to Airframes automatically. It is a good choice if you want a local message dashboard with Docker ([Docker setups](/docs/feeding/Docker)).

### acars_router

[acars_router](https://github.com/sdr-enthusiasts/acars_router) is a message router and deduplicator. When running multiple decoders with overlapping coverage, acars_router consolidates the output, removes duplicate messages, and forwards clean data to one or more destinations including Airframes. Supports UDP, TCP, and ZeroMQ.
