---
sidebar_position: 4
title: Hardware
description: What to buy to feed Airframes - computers matched to the modes you decode (CPU and USB), SDRs, antennas, filters, LNAs, hubs, cables and complete shopping lists for every mode.
---

# Hardware

To feed Airframes (or ADS-B partner networks) you need three things: a radio (an SDR), an antenna, and a small computer that runs all day. This page explains [how much computer each mode needs](#choosing-a-computer), lists the hardware we use in our own stations or that experienced feeders rely on, then gives a [shopping list for each mode](#shopping-lists-by-mode).

As an Amazon Associate, Airframes earns from qualifying purchases.

:::tip Not sure where to start?
One **[RTL-SDR Blog V4](https://www.amazon.com/RTL-SDR-Blog-RTL2832U-Software-Defined/dp/B0CD745394?tag=airframes05-20)**, a VHF antenna and a Raspberry Pi gets you VHF ACARS or VDL2 in an afternoon. Add radios one mode at a time.
:::

## Choosing a computer

The computer runs the decoders around the clock. How much computer you need depends far more on **which modes** you decode than on how many radios you have. [xng](/docs/xng) needs much less than one program per mode, so a Pi handles more than you might expect, but some modes are simply heavier than others.

### What each mode asks of the computer

Two things run out: **CPU** (every channel and burst has to be demodulated in real time) and **USB bandwidth** (every sample the radio takes crosses the USB cable).

| Workload | Typical radio and rate | USB traffic per radio | CPU |
|---|---|---|---|
| VHF ACARS, VDL2, AIS, radiosondes, airband voice (a few channels) | RTL-SDR at 1–2.4 MS/s | about 2–5 MB/s | Light. A fraction of one Pi core per radio |
| HFDL on one band | RTL-SDR V4 or Airspy HF+ (under 1 MS/s) | under 5 MB/s | Light to moderate. Each HFDL channel runs its own equalizer |
| HFDL on many bands at once | SDRplay or Airspy R2 at 6–10 MS/s, or several radios | 20–40 MB/s | Heavy. Dozens of channels, each equalized |
| Inmarsat Aero and STD-C | RTL-SDR or Airspy on L-band | 5–40 MB/s | Moderate to heavy. Every carrier in the spot beam is decoded at once, and 10.5 kbps carriers are the most work |
| Iridium (the whole band) | Airspy R2 at 10 MS/s or HackRF at 10 MS/s or more | 30–40 MB/s | Heavy. Bursts are searched across the whole 10 MHz, then each one is demodulated |
| Drones, Bluetooth, wide airband | HackRF or another wideband radio at 20 MS/s or more | 40 MB/s or more | Heavy |
| On-device ATC captions | Any | n/a | Heavy while people talk. Speech recognition wants a fast x86 or ARM core and 8 GB or more |

xng spreads the work across cores (wideband Iridium and HFDL channels run in parallel), so **more cores** help the heavy modes more than a slightly higher clock does. On a busy band, a Pi 5 can fall behind on Iridium or many HFDL channels; an 8-core mini PC won't.

### USB: why "more ports" isn't the same as "more bandwidth"

Nearly every SDR is a **USB 2.0** device, and one USB 2.0 connection moves about 35–40 MB/s in practice. That is enough for about six RTL-SDRs, but only about **one** Airspy R2, HackRF or SDRplay running at full rate.

- **Radios behind the same hub share one connection.** A powered hub gives every radio enough power, but not more bandwidth. Put RTL-SDRs on a hub; plug each fast radio (Airspy, HackRF, SDRplay) **straight into the computer**.
- **Separate controllers are better than more ports.** On a Raspberry Pi 4 all four USB ports hang off one controller, and every USB 2.0 radio, in any of the four ports, shares a single USB 2.0 connection through its built-in hub. A Pi 5 has two controllers (one blue and one black port on each). Mini PCs with **USB4** or several USB 3 ports usually have two or more controllers, so two fast radios really do get their own bandwidth.
- **USB 3 ports still help USB 2 radios**: on a modern (xHCI) controller each port a radio is plugged into directly is its own USB 2.0 connection, instead of being shared as on older computers.
- [Airwaves OS](/docs/aros/setup#watch-it-work) and xng's `/api/radios` show the load on each USB bus and each radio's dropped samples, and tell a USB bottleneck from decoders that fall behind on CPU.

### Computer tiers

Prices are approximate US list prices in December 2026, and they move often (memory and SSD prices rose through 2026). Check the listing before you buy.

**Light: ACARS, VDL2, AIS, sondes, ATC audio (1–3 RTL-SDRs)**

| Item | CPU | Why it fits |
| ---- | --- | ----------- |
| [Raspberry Pi 4 4GB](https://www.amazon.com/dp/B07TC2BK1X?tag=airframes05-20) | 4 × Cortex-A72 | Still a good station for one or two VHF radios. All its USB 2.0 radios share one connection, so stick to RTL-SDRs. |
| [Raspberry Pi 5 8GB](https://www.amazon.com/dp/B0CK2FCG1K?tag=airframes05-20) | 4 × Cortex-A76 | The right choice for most feeders: two to three times a Pi 4, and two USB controllers. Add the [27W power supply](#for-a-raspberry-pi). |
| [Beelink Mini S12 Pro N100 + 16GB + 500GB SSD](https://www.amazon.com/dp/B0DZWX9H7M?tag=airframes05-20) (about $230) | 4 × Intel N100 | Often cheaper than a Pi 5 with its power supply, case and SD card, and several times faster. Boots from an SSD, which outlasts SD cards. |

**Mid: 3–6 radios, one band of HFDL, Inmarsat Aero, on-device ATC captions**

| Item | CPU | Why it fits |
| ---- | --- | ----------- |
| [Raspberry Pi 5 16GB](https://www.amazon.com/dp/B0DSPYPKRG?tag=airframes05-20) | 4 × Cortex-A76 | The best Pi for several radios. Handles ACARS + VDL2 + one HFDL radio comfortably. |
| [Beelink EQ14 N150 + 16GB + 500GB SSD](https://www.amazon.com/dp/B0DP22KW5H?tag=airframes05-20) (about $230) | 4 × Intel N150 | Built-in power supply (no brick), two network ports, upgradable memory. |
| [GMKtec G3 Plus N150 + 16GB + 256GB SSD](https://www.amazon.com/dp/B0F6CPHY48?tag=airframes05-20) | 4 × Intel N150 | A budget N150 with 2.5 Gb Ethernet. 256 GB is plenty for a station. |
| [TRIGKEY Green G4 N100 + 16GB + 500G SSD](https://www.amazon.com/dp/B0CLNTGPM8?tag=airframes05-20) | 4 × Intel N100 | Room for many VHF decoders and on-device airband captions. |

An N100 or N150 has four cores and a single USB controller for most of its ports, so it is happiest with RTL-SDRs plus at most one fast radio plugged in directly.

**Heavy: multi-band HFDL, wideband Iridium, Inmarsat, drones, or many radios at once**

| Item | CPU | USB | Why it fits |
| ---- | --- | --- | ----------- |
| [Beelink SER5 Pro, Ryzen 7 5825U + 16GB + 500GB SSD](https://www.amazon.com/dp/B0D728Y6PL?tag=airframes05-20) (about $350) | 8 cores, 16 threads | 3 × USB 3, 1 × USB 2, USB-C | The budget way into eight cores: twice the cores of an N150 for wideband Iridium or several HFDL bands. |
| [Beelink SER8, Ryzen 7 8845HS + 32GB + 1TB SSD](https://www.amazon.com/dp/B0CGMXTK2J?tag=airframes05-20) (about $750) | 8 cores, 16 threads, up to 5.1 GHz | 2 × USB 3, 2 × USB 2, USB4, USB-C | Fast enough to run HFDL across many bands, Iridium and Inmarsat together. The USB4 port is on its own controller, a good home for an Airspy or HackRF. Two memory slots. |
| [GMKtec K8 Plus, Ryzen 7 8845HS + 16GB + 1TB SSD](https://www.amazon.com/dp/B0H5K2KZV8?tag=airframes05-20) (from about $780) | 8 cores, 16 threads, up to 5.1 GHz | 2 × USB 3, 2 × USB 2, 2 × USB4 | The same CPU with **two** USB4 ports and two 2.5 Gb network ports: three fast radios can each get a connection of their own. Up to 96 GB of memory. |

Any of these runs the [Airwaves OS](/docs/aros/introduction) x86 image or any Linux. A Ryzen mini PC draws more power than an N100 (roughly 10 W idle and 35–65 W flat out, against 6–15 W), so pick the heavy tier only for the heavy modes.

:::tip Which tier?
Feeding ACARS or VDL2 with one or two RTL-SDRs? A Pi or an N100 is plenty. Adding HFDL on one band, AIS or Inmarsat Aero? An N150 or a Pi 5 16GB. Want HFDL on every band, Iridium from a whole-band capture, several fast radios, or drones? Get an 8-core Ryzen with USB4, and plug each fast radio straight into its own port.
:::

### For a Raspberry Pi

A Pi with several SDRs draws a lot of power, and SD cards wear out under constant logging. These avoid the two most common causes of a station that stops by itself.

| Item | Why |
| ---- | --- |
| [Raspberry Pi 5 27W USB-C power supply](https://www.amazon.com/Raspberry-Pi-Official-Power-Supply/dp/B0HJPK4Z77?tag=airframes05-20) | A Pi 5 with USB radios needs the full 5 A; weaker phone chargers cause dropped samples and random reboots. |
| [SanDisk High Endurance 64GB microSD](https://www.amazon.com/dp/B07P3D6Y5B?tag=airframes05-20) | Made for continuous writing. Airwaves OS needs 16 GB or more, 32 GB or more for several apps. |

## Software defined radios (SDR)

The SDR receives the radio signals and hands them to the decoder.

| Item | Type | Best for | Notes |
| ---- | ---- | -------- | ----- |
| [RTL-SDR Blog V4](https://www.amazon.com/RTL-SDR-Blog-RTL2832U-Software-Defined/dp/B0CD745394?tag=airframes05-20) | RTL-SDR | ACARS, VDL2, HFDL, AIS, ATC, sondes | R828D tuner, 1 PPM TCXO, built-in HF upconverter (no extra hardware for HFDL), improved filtering and an SMA connector. The best all-round choice. |
| [RTL-SDR Blog V4 with dipole antenna kit](https://www.amazon.com/RTL-SDR-Blog-RTL2832U-Software-Defined/dp/B0CD7558GT?tag=airframes05-20) | RTL-SDR + antenna | Getting started | The V4 with a multipurpose telescopic dipole that can be set for airband, AIS or 400 MHz sondes. A great first kit. |
| [ADSBExchange.com Orange SDR](https://www.amazon.com/ADSBexchange-com-Orange-R860-RTL2832U-TCXO/dp/B09NJWMY56?&_encoding=UTF8&tag=airframes05-20&linkCode=ur2&linkId=b8c22b69822d02b6f223318844d22d08&camp=1789&creative=9325) | RTL-SDR | ACARS, VDL2 | The co-branded Orange SDR from ADS-B Exchange and Airframes. Unfiltered (unlike the Blue SDR), ideal for VHF ACARS or VDL2. |
| [Nooelec NESDR SMArt v5](https://www.amazon.com/Nooelec-RTL-SDR-SDR-100kHz-1-75GHz-Enclosure/dp/B01HA642SW?tag=airframes05-20) | RTL-SDR | ACARS, VDL2, AIS, sondes | Aluminum case, 0.5 PPM TCXO, SMA input. Also sold [with three antennas](https://amazon.com/NooElec-NESDR-SMArt-Enclosure-R820T2-Based/dp/B01GDN1T4S?tag=airframes05-20). |
| [RTL-SDR Blog V4 (USB-C)](https://www.amazon.com/RTL-SDR-Blog-RTL2832U-Software-Defined/dp/B0F6MQ5N5W?tag=airframes05-20) | RTL-SDR | ACARS, VDL2, HFDL, AIS, ATC, sondes | The same V4 with a USB-C plug, for computers with USB-C ports and short cables. |
| [Nooelec NESDR SMArTee v2](https://www.amazon.com/NooElec-NESDR-SMArTee-SDR-R820T2-Based/dp/B079C3FHPG?tag=airframes05-20) | RTL-SDR | Sondes, Inmarsat L-band, any mode with an LNA | Like the SMArt v5 with an always-on bias tee, so it powers an LNA such as a SAWbird over the coax with no setup. Don't connect it straight to a DC-shorted antenna. |
| [Nooelec NESDR Nano 3](https://www.amazon.com/NooElec-NESDR-Nano-Enclosure-R820T2-Based/dp/B073JZ8CC2?tag=airframes05-20) | RTL-SDR | ACARS, VDL2, AIS | Tiny, with a 0.5 PPM TCXO and a heatsink case. Fits beside other radios on a crowded hub. Comes with an MCX-to-SMA adapter. |
| [Nooelec NESDR SMArTee XTR](https://www.amazon.com/NooElec-NESDR-SMArTee-XTR-SDR/dp/B06Y1D7P48?tag=airframes05-20) | RTL-SDR | Inmarsat L-band | E4000 tuner that reaches 2.3 GHz, with a bias tee. Good for L-band; no HF, and a gap around 1.1–1.25 GHz. |
| [RTL-SDR Blog V3](https://www.amazon.com/RTL-SDR-Blog-RTL2832U-Software-Defined/dp/B0BMKZCKTF?tag=airframes05-20) | RTL-SDR | ACARS, VDL2 | Previous generation with the R820T2 tuner. Still solid; HF needs direct sampling or an upconverter. |
| [Nooelec HackRF One Complete Bundle](https://www.amazon.com/NooElec-HackRF-Complete-Bundle-Enclosure/dp/B0BKJGKCDP?tag=airframes05-20) | Wideband SDR | Iridium, drones, wide airband | 1 MHz–6 GHz with 20 MHz of bandwidth, metal case, 0.5 PPM TCXO. Holds the whole Iridium band in one capture, and runs xng's drone and Bluetooth modes. Only 8 bits, so it needs a filtered LNA on L-band, and its 40 MB/s wants a USB port of its own. |
| [ADSBExchange.com Blue SDR](https://www.amazon.com/ADSBexchange-com-RTL2832U-Antenna-Software-Industrial/dp/B09F2ND4R6?&_encoding=UTF8&tag=airframes05-20&linkCode=ur2&linkId=3f770a9f2aa2cb592f7cd490064b55f7&camp=1789&creative=9325) | RTL-SDR | ADS-B (to partners) | Filtered for 1090 MHz, for feeding [ADS-B partner networks](/docs/feeding/adsb). **Not for ACARS or VDL2**: the filter blocks VHF. |
| [FlightAware Pro Stick Plus](https://www.amazon.com/FlightAware-Stick-Receiver-Built-Filter/dp/B01M7REJJW?tag=airframes05-20) | RTL-SDR | ADS-B (to partners) | Amplified and filtered for 1090 MHz, for [ADS-B partner networks](/docs/feeding/adsb). Like the Blue SDR, not for VHF modes. |

**Airspy, SDRplay and HackRF Pro.** An [Airspy R2](https://airspy.com/airspy-r2/) captures 10 MHz at once, enough for ACARS and VDL2 together on one radio, or the whole Iridium band; an Airspy Mini captures 6 MHz. The [Airspy HF+ Discovery](https://airspy.com/airspy-hf-discovery/) is the classic single-band HFDL receiver. [SDRplay RSP](https://www.sdrplay.com/) receivers (RSP1B, RSPdx-R2, RSPduo) cover HF to 2 GHz with up to 10 MHz at once, so one can watch several HFDL bands; xng and Airwaves OS support them from xng 0.40.0, after you accept SDRplay's license. The [HackRF Pro](https://greatscottgadgets.com/hackrf/) is supported alongside the HackRF One. Buy these from the makers or their listed dealers: most marketplace listings for Airspy and SDRplay radios are copies, so we don't link them.

:::tip Several radios
Give every RTL-SDR its own serial number (`rtl_eeprom -s 00000002`, then replug) so each mode always gets the right one. Airwaves OS has a wizard that does this for you.
:::

## Antennas

Your antenna matters more than your SDR. Height and a clear view of the sky come first.

| Item | Frequency | Best for | Notes |
| ---- | --------- | -------- | ----- |
| [Tram 1411 discone](https://www.amazon.com/Tram-1411-Discone-Scanner-Antenna/dp/B00QVNI1V0?tag=airframes05-20) | 25–1300 MHz | ACARS, VDL2, ATC, AIS, sondes | One outdoor antenna for every VHF and UHF mode. A favorite for stations that run several modes from one mast (use a splitter or one antenna per radio). |
| [Shakespeare 5215-AIS](https://www.amazon.com/Shakespeare-5215-AIS-3-Vhf-Ais/dp/B007SW9M3Y?tag=airframes05-20) | 156–162 MHz | AIS | A marine VHF whip tuned for AIS. Mount it high with a view of the water. |
| [MLA-30+ active loop](https://www.amazon.com/ERYUE-Antenna-Receive-Antennas-Frequency/dp/B0BRMY8P8B?tag=airframes05-20) | 0.5–30 MHz | HFDL | A budget active loop that fits a balcony or garden and rejects some local noise. Mount it away from the house. A long wire works too. |
| [ADSBExchange 26-inch 1090/978 MHz antenna](https://www.amazon.com/ADSBexchange-5-5dBi-N-Type-Female-Antenna/dp/B089Q4BVCB?tag=airframes05-20) | 1090, 978 MHz | ADS-B (to partners) | Outdoor N-type antenna for ADS-B and UAT. |
| [Nooelec Inmarsat patch antenna (1550 MHz)](https://www.amazon.com/dp/B07YYMVFQV?tag=airframes05-20) | 1525–1575 MHz | Inmarsat Aero, STD-C | Passive patch. Point it at the satellite and add a [SAWbird+ iO](#filters-and-lnas) right behind it. |
| [Nooelec active Iridium reception bundle](https://www.amazon.com/dp/B08FD2YPQT?tag=airframes05-20) | 1616–1626 MHz | Iridium | A 1620 MHz patch with a filtered LNA module, DC block, cables and adapters: everything between the sky and the SDR. Face it straight up with a clear view. |
| Quarter-wave ground plane (homemade) | any | Testing, single mode | Four wires and a connector. 53 cm elements for airband, 46 cm for AIS, 18 cm for 400 MHz sondes. |

| Band | Antenna type | Used for |
|------|--------------|----------|
| VHF (118–137 MHz) | Quarter-wave, collinear or discone | ACARS, VDL2, ATC audio |
| VHF marine (156–162 MHz) | Marine whip or collinear | AIS |
| UHF (400–406 MHz) | Quarter-wave ground plane or discone | Radiosondes |
| HF (2–22 MHz) | Long wire, loop or active HF antenna | HFDL. Longer and higher is better |
| L-band (1.5–1.6 GHz) | Patch, helix or small dish, with an LNA | Inmarsat Aero, STD-C, Iridium, LMS6-1680 sondes |
| C-band (3.4–4.2 GHz) | 1.8 m or larger dish, LNB with a GPS-locked reference | Inmarsat C-band Aero |

## Filters and LNAs

Filters keep strong unwanted signals out of the SDR; LNAs (low noise amplifiers) lift weak signals before the cable loses them.

| Item | Type | Purpose | Notes |
| ---- | ---- | ------- | ----- |
| [Nooelec Flamingo+ FM](https://www.amazon.com/Flamingo-FM-Applications-Problematic-SMA-Connected/dp/B07XKY8YKB?&_encoding=UTF8&tag=airframes05-20&linkCode=ur2&linkId=b8c22b69822d02b6f223318844d22d08&camp=1789&creative=9325) | FM notch filter | FM broadcast rejection | Near FM broadcast towers, this stops the SDR overloading and brings back ACARS, VDL2 and ATC. |
| [RTL-SDR Blog Wideband LNA](https://www.amazon.com/RTL-SDR-Blog-Wideband-Amplifier-Powered/dp/B07G14Q6XX?tag=airframes05-20) | LNA | Long cable runs, weak signals | Powered over the coax by the V4's bias tee (`bias=1` in xng). Put it at the antenna end. |
| [Nooelec SAWbird+ IR](https://www.amazon.com/Nooelec-SAWbird-IR-Ultra-Low-Applications/dp/B07K1LW983?&_encoding=UTF8&tag=airframes05-20&linkCode=ur2&linkId=b8c22b69822d02b6f223318844d22d08&camp=1789&creative=9325) | LNA + filter | Iridium, Inmarsat L-band | Filtered LNA for 1542 and 1620 MHz. A must for Iridium. |
| [Nooelec SAWbird+ iO](https://www.amazon.com/clp/B07K1NMC23?tag=airframes05-20) | LNA + filter | Inmarsat L-band | Centered on 1542 MHz for Inmarsat Aero and STD-C. |
| [RTL-SDR Blog ADS-B triple filter LNA](https://www.amazon.com/Performance-Triple-Amplifier-RTL-SDR-Blog/dp/B078TBG4H8?tag=airframes05-20) | LNA + filter | ADS-B (to partners) | Filtered 1090 MHz LNA for ADS-B receivers. |
| [Crowhriedar Filtar 1090 MHz cavity filter (Lothar)](https://shop.airframes.io/products/crowhreidar-filtar-1090-mhz-filter) | Cavity filter | ADS-B (1090 MHz) | Tuned, quality-checked filter. Buy it from the [Airframes Shop](https://shop.airframes.io) to support both Airframes and Lothar. |
| [Nooelec SAWbird+ NOAA](https://www.amazon.com/Nooelec-SAWbird-NOAA-Ultra-Low-Applications/dp/B07TWPR871?&_encoding=UTF8&tag=airframes05-20&linkCode=ur2&linkId=b8c22b69822d02b6f223318844d22d08&camp=1789&creative=9325) | LNA + filter | NOAA, experimental | Made for NOAA weather satellites; can help weak VHF signals in some places. |
| [Nooelec Flamingo+ AM](https://www.amazon.com/dp/B0BHXFLB72?tag=airframes05-20) | AM notch filter | HFDL near AM broadcast stations | Blocks 0.3–1.9 MHz, where strong AM stations overload an HF receiver and hide HFDL. |
| [RTL-SDR Blog broadcast AM high-pass filter (2.6 MHz)](https://www.amazon.com/dp/B01N9SHS7P?tag=airframes05-20) | High-pass filter | HFDL | Removes everything under 2.6 MHz; every HFDL frequency is above it. A good first filter for a long wire. |
| [Nooelec Ham It Up Plus v2](https://www.amazon.com/Ham-Up-Plus-Upconverter-Enclosure/dp/B076CYK8XZ?tag=airframes05-20) | HF upconverter | HFDL with a V3 or Nooelec | Moves HF up into the RTL-SDR's range. Not needed with the RTL-SDR Blog V4. Also sold [as a bundle with a NESDR SMArt v5](https://www.amazon.com/Nooelec-NESDR-Smart-Bundle-100kHz-1-7GHz/dp/B0BBNNX6N4?tag=airframes05-20). |

## From the Airframes Shop

The [Airframes Shop](https://shop.airframes.io) sells antennas and filters picked for feeding. Every purchase goes straight to development and server costs. Stock changes often, so check the shop for what's available.

:::warning Vinnant antennas are on hold
Vinnant, the Slovak antenna maker, isn't shipping Airframes orders right now because of shipping problems. If you'd like one of their antennas, please email Vinnant at [vinnant@vinnant.sk](mailto:vinnant@vinnant.sk) and ask them to re-enable Airframes orders.
:::

| Item | Frequency | Best for | Notes |
| ---- | --------- | -------- | ----- |
| [Vinnant ACARS/VDL/Airband outdoor antenna (on hold)](https://shop.airframes.io/products/vinnant-acars-vdl-airband-outdoor-antenna) | 118–137 MHz | ACARS, VDL2, ATC | Outdoor omni made for the airband, N female. One antenna for all three VHF aviation modes. |
| [Vinnant AIS outdoor antenna (on hold)](https://shop.airframes.io/products/vinnant-ais-160mhz-outdoor-antenna) | 156–162 MHz | AIS | Outdoor marine VHF omni, N female. |
| [Vinnant ADS-B 1090 MHz outdoor antenna (on hold)](https://shop.airframes.io/products/vinnant-ads-b-1090mhz-outdoor-antenna) | 1090 MHz | ADS-B (to partners) | Outdoor collinear, 10 dBi, N female. |
| [Vinnant ADS-B 1090 MHz indoor antenna (on hold)](https://shop.airframes.io/products/vinnant-ads-b-1090mhz-indoor-antenna) | 1090 MHz | ADS-B (to partners) | For a window or attic when you can't mount outside. |
| [Airframes 1/4-wave antenna for ADS-B](https://shop.airframes.io/products/airframes-1-2-wave-1090mhz-antenna-for-ads-b) | 1090 MHz | ADS-B (to partners) | Simple quarter-wave, 5 dBi, N male. |
| [Airframes 1/4-wave antenna for UAT](https://shop.airframes.io/products/airframes-1-4-wave-antenna-for-uat) | 978 MHz | UAT (to partners, US only) | The same quarter-wave cut for 978 MHz. |
| [Boris the Spider ADS-B antenna kit](https://shop.airframes.io/products/boris-the-antenna) | 1090 MHz | ADS-B (to partners) | A build-it-yourself quarter-wave kit with F connectors and RG-6. |
| [Crowhriedar Filtar 1090 MHz cavity filter](https://shop.airframes.io/products/crowhreidar-filtar-1090-mhz-filter) | 1087–1093 MHz | ADS-B (to partners) | Lothar's tuned 4-pole cavity filter, SMA female. Keeps phone and paging signals out of an ADS-B radio. |
| [Crowhriedar Filtar 978 MHz UAT cavity filter](https://shop.airframes.io/products/crowheidar-filtar-978mhz-uat-filter) | 978 MHz | UAT (to partners) | The UAT version of the same filter. |

## Cables and adapters

Every meter of thin cable loses signal, and more of it the higher the frequency. Keep runs short, or use low-loss coax and put the LNA at the antenna.

| Item | Type | Purpose | Notes |
| ---- | ---- | ------- | ----- |
| [LMR-400 coax, N male to N male, 25 ft](https://www.amazon.com/MPD-Digital-LMR400-N-male-N-male-25-Connector/dp/B008B49AZI?tag=airframes05-20) | Low-loss coax | Antenna to radio | For outdoor antennas on a mast. Pair with an N-to-SMA adapter from the kit below. |
| [RTL-SDR Blog SMA pigtail adapter kit (RG402, 10 pc)](https://www.amazon.com/RTL-SDR-Blog-RG402-Pigtail-Adapters/dp/B082YPQPJY?tag=airframes05-20) | Adapter kit | Connector conversion | SMA to BNC, N, F and UHF. Connects almost any antenna to an SDR. |
| [RTL-SDR Blog SMA pigtail adapter kit (RG316)](https://www.amazon.com/RTL-SDR-Blog-RG316-Pigtail-Adapters/dp/B0132N1DM0?tag=airframes05-20) | Adapter kit | Connector conversion | The same variety in thinner, more flexible cable. |

## USB

| Item | Purpose | Notes |
| ---- | ------- | ----- |
| [Sabrent 10-port powered USB 3.0 hub, 60W (HB-B7C3)](https://www.amazon.com/dp/B0797NWDCB?tag=airframes05-20) | Several RTL-SDRs | Seven data ports, each with its own power switch, so you can power-cycle one stuck radio without unplugging it. Comes with a 60 W supply. |
| [Anker 10-port 60W data hub (7 USB 3.0)](https://www.amazon.com/Anker-PowerIQ-Charging-MacBook-Surface/dp/B00VDVCQ84?tag=airframes05-20) | Several RTL-SDRs | Powers the radios so they don't draw from the computer. |

A hub adds power, not bandwidth: every radio on it shares one USB 2.0 connection (see [USB](#usb-why-more-ports-isnt-the-same-as-more-bandwidth) above). Put RTL-SDRs on the hub and plug an Airspy, HackRF or SDRplay straight into the computer. Short, good USB cables matter too: a long thin cable drops samples before it drops the connection.

## Shopping lists by mode

Each list is one complete station for that mode. A Raspberry Pi 4 or 5 runs any of the VHF and UHF lists, and several at once with [xng](/docs/xng). For HFDL on many bands, Iridium or several fast radios, pick from the [heavy tier](#computer-tiers).

| Mode | Radio | Antenna | Extras | Guide |
|------|-------|---------|--------|-------|
| VHF ACARS | [Orange SDR](https://www.amazon.com/ADSBexchange-com-Orange-R860-RTL2832U-TCXO/dp/B09NJWMY56?tag=airframes05-20) or [RTL-SDR Blog V4](https://www.amazon.com/RTL-SDR-Blog-RTL2832U-Software-Defined/dp/B0CD745394?tag=airframes05-20) | [Discone](https://www.amazon.com/Tram-1411-Discone-Scanner-Antenna/dp/B00QVNI1V0?tag=airframes05-20) or a quarter-wave | [FM filter](https://www.amazon.com/Flamingo-FM-Applications-Problematic-SMA-Connected/dp/B07XKY8YKB?tag=airframes05-20) near FM towers | [VHF ACARS](/docs/feeding/acars) |
| VDL2 | Same as ACARS (a second radio, or an Airspy R2 for both) | Same as ACARS | | [VDL2](/docs/feeding/vdl2) |
| ATC audio | [RTL-SDR Blog V4](https://www.amazon.com/RTL-SDR-Blog-RTL2832U-Software-Defined/dp/B0CD745394?tag=airframes05-20) | [Discone](https://www.amazon.com/Tram-1411-Discone-Scanner-Antenna/dp/B00QVNI1V0?tag=airframes05-20) or airband quarter-wave | [N150 mini PC](https://www.amazon.com/dp/B0DP22KW5H?tag=airframes05-20) for on-device captions | [ATC audio](/docs/feeding/atc) |
| HFDL | [RTL-SDR Blog V4](https://www.amazon.com/RTL-SDR-Blog-RTL2832U-Software-Defined/dp/B0CD745394?tag=airframes05-20) (or Airspy HF+, SDRplay) | [MLA-30+ loop](https://www.amazon.com/ERYUE-Antenna-Receive-Antennas-Frequency/dp/B0BRMY8P8B?tag=airframes05-20) or a long wire | [AM high-pass filter](https://www.amazon.com/dp/B01N9SHS7P?tag=airframes05-20); [Ham It Up](https://www.amazon.com/Ham-Up-Plus-Upconverter-Enclosure/dp/B076CYK8XZ?tag=airframes05-20) only with a V3 or Nooelec; an [8-core mini PC](https://www.amazon.com/dp/B0CGMXTK2J?tag=airframes05-20) for many bands | [HFDL](/docs/feeding/hfdl) |
| AIS | [RTL-SDR Blog V4](https://www.amazon.com/RTL-SDR-Blog-RTL2832U-Software-Defined/dp/B0CD745394?tag=airframes05-20) or [NESDR SMArt v5](https://www.amazon.com/Nooelec-RTL-SDR-SDR-100kHz-1-75GHz-Enclosure/dp/B01HA642SW?tag=airframes05-20) | [Shakespeare 5215-AIS](https://www.amazon.com/Shakespeare-5215-AIS-3-Vhf-Ais/dp/B007SW9M3Y?tag=airframes05-20) | | [AIS](/docs/feeding/ais) |
| Radiosondes | [RTL-SDR Blog V4](https://www.amazon.com/RTL-SDR-Blog-RTL2832U-Software-Defined/dp/B0CD745394?tag=airframes05-20) | 400 MHz quarter-wave or [discone](https://www.amazon.com/Tram-1411-Discone-Scanner-Antenna/dp/B00QVNI1V0?tag=airframes05-20) | [Wideband LNA](https://www.amazon.com/RTL-SDR-Blog-Wideband-Amplifier-Powered/dp/B07G14Q6XX?tag=airframes05-20) for long cable runs | [Radiosondes](/docs/feeding/radiosondes) |
| Inmarsat Aero, STD-C | [RTL-SDR Blog V4](https://www.amazon.com/RTL-SDR-Blog-RTL2832U-Software-Defined/dp/B0CD745394?tag=airframes05-20) | [Inmarsat patch](https://www.amazon.com/dp/B07YYMVFQV?tag=airframes05-20) pointed at the satellite | [SAWbird+ iO](https://www.amazon.com/clp/B07K1NMC23?tag=airframes05-20) | [Inmarsat Aero](/docs/feeding/inmarsat-aero) |
| Iridium | [HackRF One](https://www.amazon.com/NooElec-HackRF-Complete-Bundle-Enclosure/dp/B0BKJGKCDP?tag=airframes05-20) or Airspy R2 | [Iridium patch bundle](https://www.amazon.com/dp/B08FD2YPQT?tag=airframes05-20) facing up | [SAWbird+ IR](https://www.amazon.com/Nooelec-SAWbird-IR-Ultra-Low-Applications/dp/B07K1LW983?tag=airframes05-20) (in the bundle), an [8-core mini PC](https://www.amazon.com/dp/B0CGMXTK2J?tag=airframes05-20) for the whole band | [Iridium](/docs/feeding/iridium) |
| ADS-B (to partners) | [Blue SDR](https://www.amazon.com/ADSBexchange-com-RTL2832U-Antenna-Software-Industrial/dp/B09F2ND4R6?tag=airframes05-20) | [1090 MHz antenna](https://www.amazon.com/ADSBexchange-5-5dBi-N-Type-Female-Antenna/dp/B089Q4BVCB?tag=airframes05-20) | [ADS-B LNA](https://www.amazon.com/Performance-Triple-Amplifier-RTL-SDR-Blog/dp/B078TBG4H8?tag=airframes05-20) or [cavity filter](https://shop.airframes.io/products/crowhreidar-filtar-1090-mhz-filter) | [ADS-B and UAT](/docs/feeding/adsb) |

### Starter stations

| Station | What to buy | About |
|---------|-------------|-------|
| **One radio (VDL2 or ACARS)** | Orange SDR or RTL-SDR Blog V4, VHF antenna, Raspberry Pi 4 or 5 | $100 |
| **Two radios (ACARS + VDL2)** | 2 × Orange SDR, a discone, Raspberry Pi 5, 27W power supply | $200 |
| **Three radios (ACARS + VDL2 + HFDL)** | 2 × Orange SDR, RTL-SDR Blog V4, discone, HF loop or wire, Pi 5 or mini PC | $300+ |
| **Everything on VHF/UHF** | 4 × RTL-SDR Blog V4 (ACARS, VDL2, ATC, AIS or sondes), discone, powered hub, N100 or N150 mini PC | $450+ |
| **Satellite station (Iridium + Inmarsat + multi-band HFDL)** | HackRF One or Airspy R2 with the Iridium bundle, RTL-SDR Blog V4 with an Inmarsat patch and SAWbird+ iO, an SDRplay or Airspy HF+ with an HF loop and AM filter, Ryzen 7 mini PC with USB4 | $1,500+ |

## Next steps

With your hardware in hand, follow [Getting started](/docs/getting_started). [Airwaves OS](/docs/aros/introduction) and the [installer](/docs/feeding/installer) recognize these radios and give each one a job. Not sure which modes suit your site? [Receiver systems](/docs/technology/receiver-systems) helps you choose.

## Affiliate links

Some of the links above are Amazon affiliate links: Airframes earns a small commission on purchases made through them, at no extra cost to you. It helps pay for development and hosting. If you'd rather buy elsewhere, we understand, and the [Airframes Shop](https://shop.airframes.io) supports us directly too.
