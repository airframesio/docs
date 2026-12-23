---
sidebar_position: 2
title: Install xng
description: Install xng on Debian, Ubuntu, Raspberry Pi OS, macOS, Windows or Docker.
---

# Install xng

The examples use [xng 0.44.0](https://github.com/airframesio/xng/releases/tag/v0.44.0). Check `xng --version` before following them. Newer releases are on [GitHub](https://github.com/airframesio/xng/releases/latest), each with a `SHA256SUMS` file to check downloads against.

## Debian, Ubuntu, Raspberry Pi OS

The `.deb` packages pull in the runtime libraries (SoapySDR and its RTL-SDR module, Airspy). Pick the one for your CPU: `amd64`, `arm64` (64-bit Pi OS, Pi 3 and newer), or `armhf` (32-bit Pi OS, Pi 2 and newer).

```bash
wget https://github.com/airframesio/xng/releases/download/v0.44.0/xng-0.44.0-arm64.deb
sudo apt install ./xng-0.44.0-arm64.deb
xng --version
```

The Linux builds run on Ubuntu 22.04+, Debian 12+ and Pi OS Bookworm. The armhf build has no local speech-to-text for airband (use a Whisper server with `--whisper-url`).

Tarballs (`xng-v0.44.0-x86_64-unknown-linux-gnu.tar.gz` and others) hold just the binary: copy it to `/usr/local/bin` and install `libsoapysdr` (plus `soapysdr-module-rtlsdr`, `libairspy`, `libairspyhf` as needed) yourself.

## macOS (Apple Silicon)

```bash
brew install soapysdr soapyrtlsdr airspy airspyhf
tar xzf xng-v0.44.0-aarch64-apple-darwin.tar.gz
sudo cp xng-v0.44.0-aarch64-apple-darwin/xng /usr/local/bin/
```

## Windows

Unzip the `x86_64-pc-windows-msvc` release. To use a radio, install [PothosSDR](https://downloads.myriadrf.org/builds/PothosSDR/), which provides SoapySDR with RTL-SDR, Airspy, HackRF and SDRplay modules; an RTL-SDR also needs the WinUSB driver (install it with Zadig). Without PothosSDR, `xng.exe` still runs and decodes recordings.

## Desktop app

**XNG desktop** is xng with a window, for macOS (Apple Silicon), Windows and Linux (x86-64 and arm64): pick a radio or an IQ recording, pick a signal, and watch a live map, the message stream, a spectrum and per-channel statistics. It runs the same decoders as the command line, so it decodes exactly what `xng listen` does. Installers are on each [release](https://github.com/airframesio/xng/releases/latest):

| Platform | File | Radios |
|---|---|---|
| macOS | `xng-desktop-<version>-aarch64-apple-darwin.dmg` | SoapySDR, Airspy and Airspy HF+ (`brew install soapysdr airspy airspyhf`) |
| Windows | `xng-desktop-<version>-x86_64-pc-windows-msvc.exe` | Install [PothosSDR](https://downloads.myriadrf.org/builds/PothosSDR/) first; RTL-SDRs also need the WinUSB driver (Zadig) |
| Debian, Ubuntu | `xng-desktop-<version>-x86_64-unknown-linux-gnu.deb`, `-aarch64-` for arm64 | SoapySDR, Airspy and Airspy HF+ |

The Debian package is `xng-desktop`, so it installs beside the command-line `xng` package. The Windows installer isn't code-signed yet: choose **More info**, then **Run anyway**. Without a radio library the app still opens and decodes recordings.

For a station that feeds Airframes around the clock, use the command line as a service ([station file](/docs/xng/station-file)), the [installer](/docs/feeding/installer) or [Airwaves OS](/docs/aros/introduction).

## Docker

Multi-arch images (amd64, arm64, armv7) are published for every release:

```bash
docker run --rm ghcr.io/airframesio/xng:latest --version
```

Pass the USB bus to the container for radios (`--device /dev/bus/usb`) and mount your station file. The amd64 and arm64 images include local airband transcription; keep downloaded models with `-v xng-models:/var/cache/xng`.

From xng 0.44.0 the images open the **Airspy HF+** with xng's native backend on all three architectures: use `driver=airspyhf`, or `driver=airspyhf,serial=0123456789ABCDEF` with your radio's hexadecimal serial to pick one of several. Leave off `backend=soapy`, because the image has no SoapySDR module for the HF+. Earlier images could not open an HF+.

## SDRplay radios

SDRplay's API is proprietary, so xng can't ship it. Everywhere except Docker, install the API for your system from [sdrplay.com/api](https://www.sdrplay.com/api/) (it includes the service the radios need), then the [SoapySDRPlay3](https://github.com/pothosware/SoapySDRPlay3) module (build it from source on Linux and macOS; PothosSDR includes it on Windows). xng then opens RSPs as `driver=sdrplay`.

The Docker image (xng 0.40.0 and later) has the SoapySDR module built in but not the API. Read SDRplay's license, then start the container with `XNG_SDRPLAY_LICENSE=accept`: it downloads the API from sdrplay.com once into `/var/cache/xng` and starts SDRplay's service itself.

```bash
docker run -d --name xng --device /dev/bus/usb \
  -e XNG_SDRPLAY_LICENSE=accept -v xng-models:/var/cache/xng \
  -v /etc/xng:/etc/xng ghcr.io/airframesio/xng:latest station /etc/xng/station.toml
```

[Airwaves OS](/docs/aros/setup#radios-and-their-settings) asks you to accept the license on its Radios page and does this for you.

## Check it

```bash
xng devices    # lists the SDRs xng can open
xng selftest   # runs the whole pipeline on built-in signals
```

On Linux, an RTL-SDR that `xng devices` can't open is usually held by the TV tuner driver: blacklist `dvb_usb_rtl28xxu` and replug it. The installer's `fix` command does this for you.

## Updating

Install the new `.deb` over the old one, or let the [installer](/docs/feeding/installer) do it (`update`, or weekly with `auto-update on`). Airwaves OS updates xng from its app catalog.
