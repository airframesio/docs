---
sidebar_position: 7
title: Radiosonde station
description: xng as a complete radiosonde station - band scan, flight history, landing prediction, Skew-T, exports, and opt-in SondeHub and APRS uploads.
---

# Radiosonde station

A `sonde` session in xng is a full balloon receiving station, not just a decoder.

- **Band scan.** It watches the part of 400–406 MHz its capture holds and opens a decoder on every sonde it finds, about a second after the first burst, without retuning, so it can share a radio with other modes. Frequencies that never decode are skipped for 10 minutes; encrypted (RS41-SGM) sondes for 3 hours. `lockout` keeps it off frequencies you name.
- **Sonde families.** RS41, RS92, DFM, M10, M20, iMet-1/4/54, LMS6 (403 and 1680 MHz), MRZ, MTS01, iMS-100 and RS-11G, all at once, on the same channels. See [Sonde types](#sonde-types).
- **Calibrated weather.** For Vaisala RS41 it collects the calibration data the sonde sends and reports real temperature, humidity, pressure and dew point, plus firmware and subtype. Other types report the weather values they send.
- **Weak signals.** Soft-decision RS41 decoding reaches about 2.7 dB weaker signals than the usual hard-decision decoders, and the other types have narrow filters and soft decoding of their own.
- **Every flight kept**: track, launch, burst, landing (or where the signal was lost), distance, bearing and elevation from your station, stored for 365 days by default.
- **Landing prediction without internet**, from the winds the sonde measured on its way up and the fall rate fitted to its descent.

The dashboard's `/sondes` page shows it all, and `/api/sondes` serves it (list, one flight, `/skewt` sounding, `/export.kml`, `/export.csv`).

## Configure

```toml
station-id = "MY-SONDE"

[[session]]
sdr = "driver=rtlsdr,serial=00000403"
mode = "sonde"
center = "403.0M"
receiver-pos = "47.6,-122.3"

[session.sonde]
scan = true                              # default
lockout = ["403.500", "401.100-401.200"]  # MHz; one frequency covers ±5 kHz
max-channels = 6

[outputs.sonde]
callsign = "KE7ABC"
antenna = "1/4 wave ground plane"
```

## Uploads

Each upload block below enables a separate network. Replace the sample callsigns, coordinates and email first. SondeHub shares station position by default. During a move from auto_rx, enable just one uploader at a time.

Feeding Airframes is described in [Radiosondes](/docs/feeding/radiosondes). xng can also upload to the community networks; both are off until you configure them:

```toml
[outputs.sonde.sondehub]
contact-email = "me@example.com"   # optional, lets SondeHub admins reach you

[outputs.sonde.aprs]
callsign = "KE7ABC-11"             # passcode computed unless `passcode` is set
```

On the command line: `--sondehub CALLSIGN` and `--aprs CALLSIGN`. SondeHub data is CC BY-SA 2.0; credit SondeHub where you show it. SondeHub asks new uploaders to get in touch first.

## Sonde types

| Maker | Types | Band |
|---|---|---|
| Vaisala | RS41-SG, RS41-SGP, RS41-SGM (encrypted, position not decoded), RS92 | 400–406 MHz |
| Graw | DFM-06, DFM-09, DFM-09P, DFM-17, PS-15 | 400–406 MHz |
| Meteomodem | M10, M20 | 400–406 MHz |
| InterMet | iMet-1-RS, iMet-4, iMet-54, iMet-50 | 400–406 MHz |
| Lockheed Martin | LMS6-403, LMS6-1680 | 403 MHz, 1680 MHz |
| Meteo-Radiy | MRZ-H1 | 400–406 MHz |
| Meteosis | MTS01 | 400–406 MHz |
| Meisei | iMS-100, RS-11G | 400–406 MHz |

**RS92** position fixes require GPS orbit data from a file or a download. Its auxiliary readings are raw. Check which fields your downstream tools require.

**RS41** on 0.43.2 uses GPS time from GPS-INFO or UTC from POSDATETIME for SondeHub. A missing or invalid timestamp can leave a visible local frame without an upload. POSDATETIME does not supply a satellite count. For **DFM-17**, identification uses polarity and serial number, so receiver inversion can affect the selected temperature calibration.
