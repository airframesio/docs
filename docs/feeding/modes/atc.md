---
sidebar_position: 8
slug: /feeding/atc
title: ATC audio
description: Feed live air traffic control audio to Airframes ATC with xng, with channel picking, transcripts and several radios.
---

[Airframes ATC](https://atc.airframes.io) plays live air traffic control from receivers run by volunteers, with captions and a replay of recent calls. If you have an SDR and an airband antenna near an airport, you can feed its tower, ground, approach and center frequencies with [xng](/docs/xng).

<dl className="af-facts">
  <div className="af-fact"><dt>Band</dt><dd>118–137 MHz AM voice (8.33 and 25 kHz channels)</dd></div>
  <div className="af-fact"><dt>Hardware</dt><dd>RTL-SDR (a V4 is fine) or Airspy, airband or discone antenna</dd></div>
  <div className="af-fact"><dt>Feed to</dt><dd><code>atc-ingest.airframes.io:4433</code>, QUIC or TLS, signed in</dd></div>
  <div className="af-fact"><dt>Shows up as</dt><dd>Live audio, captions and replays on atc.airframes.io, Desktop and Mobile</dd></div>
</dl>

## Why feed it

- **Listening.** Anyone can open an airport and hear it live, from a browser or the apps.
- **Context.** Each call is matched to the published frequency in the Airframes ATC catalog (airport, position, service), and the flight-follow view puts the transcript beside the flight's ACARS and track.
- **Coverage gaps.** Many busy airports have nobody feeding them. On [atc.airframes.io](https://atc.airframes.io), search for an airport: "No receiver yet" means yours would be the first.

Audio goes out only while someone is talking (the squelch closes between calls), so a quiet frequency costs almost no bandwidth.

## What you need

- An RTL-SDR or Airspy. One RTL-SDR covers about 1.75 MHz of usable band, so the channels it feeds must sit within that window. Several dongles cover more.
- An airband or discone antenna. Tower and ground need line of sight to the airport; approach and center carry farther.
- A Linux box, a Raspberry Pi (Pi OS Bookworm), a Mac or a Windows PC.
- A free Airframes account. Feeding is signed in, so the feed is yours and you can hide your username.

xng is the only feeder for Airframes ATC. RTLSDR-Airband and similar tools play and record airband well, but they don't speak the ATC ingest protocol.

:::tip Hardware options
As an Amazon Associate, Airframes earns from qualifying purchases.

[RTL-SDR Blog V4](https://www.amazon.com/dp/B0CD745394?tag=airframes05-20) and a [Tram 1411 discone](https://www.amazon.com/dp/B00QVNI1V0?tag=airframes05-20). A [mini PC](https://www.amazon.com/dp/B0CLNTGPM8?tag=airframes05-20) has room for captions made on your own station. More in [Hardware](/docs/hardware#shopping-lists-by-mode).
:::

## The easy way

The [installer](/docs/feeding/installer) and [Airwaves OS](/docs/aros/introduction) both offer airband: they sign you in, pick channels near you from the ATC catalog, and split them across your radios. Use them unless you want to run xng by hand.

## By hand with xng

### 1. Install and sign in

Install xng ([Install xng](/docs/xng/install)), then sign in once:

```bash
xng atc login      # prints a link and a code; approve it with your Airframes account
xng atc status     # checks the sign-in
```

The sign-in is kept in `~/.config/xng/atc.json` (only a rotating refresh token is stored).

### 2. Let xng pick channels

xng asks the Airframes ATC catalog what is near you and picks up to eight channels that fit one radio: tower first, then approach and departure, ground, center and delivery. It never picks ATIS, AWOS, VOLMET, emergency or military channels.

```bash
xng atc nearby --lat 37.62 --lon -122.38   # preview the pick and the equivalent command
```

```bash
xng listen --sdr driver=rtlsdr --mode airband -r 2400000 --channels auto \
  --receiver-pos 37.62,-122.38 --atc-feed
```

### Several radios

`xng atc setup` plans every SDR on the station at once. Each radio takes the busiest slice of the band the others left, so no channel is fed twice, and it writes a station file:

```bash
xng atc setup --lat 37.62 --lon -122.38 --station-name "SFO west ridge"
xng station ~/.config/xng/atc-station.toml
```

### Choosing channels yourself

```bash
xng listen --sdr driver=rtlsdr --mode airband -r 2400000 -c 121.15 \
  --channels 120.5,121.8 --labels "121.8=SFO Ground" \
  --receiver-pos 37.62,-122.38 --atc-feed --atc-station-name "My station"
```

- `--receiver-pos` is required: xng matches each channel to the catalog entry by frequency and position (for example `airport:KSFO:TWR:120500`).
- When two nearby airports share a frequency, the label decides ("SFO Ground", "OAK Tower"). If it is still unclear, the log lists the candidates and skips that channel. Fix it with a label or `--atc-frequency 121.8=airport:KSFO:GND:121800`.
- `xng atc match --lat 37.62 --lon -122.38 120.5 "121.8=SFO Ground"` shows what each channel would be fed as.
- The published position is rounded to 100 m. `--atc-hide-username` shows "Anonymous feeder" instead of your name.

### 3. Add transcripts (optional)

Add `--transcribe` to the working `xng listen` command above.

Release builds include an ATC-tuned speech model (about 137 MB, downloaded once on first use). Transcripts are sent with each call and appear as captions for everyone, and calls where the model heard no speech (static, carrier only) are hidden. On a 32-bit Pi, use a Whisper server instead with `--whisper-url http://host:port`. Listeners without a feeder transcript get captions made in their own browser.

### 4. Check it's live

The log shows `atc feed: KSFO TWR (120.500) accepted as fd_...` and `connected to atc-ingest.airframes.io:4433`. Open [atc.airframes.io](https://atc.airframes.io), find your airport and listen. xng's own dashboard (`--http 0.0.0.0:8080`, page `/airband`) plays the same audio locally.

### 5. Keep it running (Linux)

`/etc/systemd/system/xng-atc.service`:

```ini
[Unit]
Description=xng ATC feed
After=network-online.target

[Service]
User=pi
ExecStart=/usr/bin/xng listen --sdr driver=rtlsdr --mode airband -r 2400000 --channels auto --receiver-pos 37.62,-122.38 --atc-feed
Restart=always

[Install]
WantedBy=multi-user.target
```

Run `xng atc login` as that same user first, then `sudo systemctl enable --now xng-atc`.

## Which frequencies help most

Busy airports with no receiver yet, then the positions nobody feeds at airports that have one: each airport page on [atc.airframes.io](https://atc.airframes.io) shows which frequencies are live and which have no feed. If a frequency you hear is missing from the catalog, report it from the ATC site so it can be added.
