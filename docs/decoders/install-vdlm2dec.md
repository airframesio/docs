---
sidebar_position: 5
---

# Install vdlm2dec

:::caution
vdlm2dec is an older VDL2 decoder that is no longer actively developed. For new installations, we recommend using [dumpvdl2](/docs/decoders/install-dumpvdl2) instead, which offers more features, flexible output options, and active maintenance.
:::

vdlm2dec is a lightweight VDL Mode 2 decoder. If you still need to use it, here are the installation steps for Ubuntu/Debian.

## Installation

### Install dependencies

```bash
sudo apt-get install build-essential cmake git libusb-1.0-0-dev librtlsdr-dev
```

### Install libacars

```bash
git clone https://github.com/szpajder/libacars.git
cd libacars
mkdir build && cd build
cmake ../
make
sudo make install
sudo ldconfig
```

### Build vdlm2dec

```bash
git clone https://github.com/TLeconte/vdlm2dec.git
cd vdlm2dec
mkdir build && cd build
cmake .. -Drtl=ON
make
sudo make install
```

## Basic Usage

```bash
vdlm2dec -j feed.airframes.io:5555 -i MY-STATION-VDL2 -g 400 -r 0 136.975
```

### Key options

| Option | Description |
|--------|-------------|
| `-r <device>` | RTL-SDR device number |
| `-g <gain>` | RTL gain in tenths of a dB in the upstream build (400 means 40 dB) |
| `-j <host:port>` | Send JSON via UDP |
| `-i <station_id>` | Station identifier |
| `-v` | Verbose output |

Use MHz for trailing channels with [upstream vdlm2dec](https://github.com/TLeconte/vdlm2dec). Check your build’s help for gain units. [Convert the command to xng](/docs/xng/migrate).

## Migrating to dumpvdl2

Change both the message format and destination. For the same tuning with dumpvdl2 use:

```bash
dumpvdl2 --rtlsdr 0 --gain 40 \
  --output decoded:json:udp:address=feed.airframes.io,port=5552 \
  --station-id MY-STATION-VDL2 \
  136975000
```

See the [dumpvdl2 installation guide](/docs/decoders/install-dumpvdl2) for the complete setup.
