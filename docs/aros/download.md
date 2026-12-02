---
sidebar_position: 2
title: Install Airwaves OS
description: Download, verify and flash Airwaves OS for Raspberry Pi, Rock 5B, Orange Pi 5 or x86 PCs and VMs, or install it over the network from Airframes Desktop.
---

# Install Airwaves OS

## 1. Download an image

Images are on the [releases page](https://github.com/airframesio/airwaves-os/releases), one per board, as compressed `.img.xz` files with a `.sha256` checksum:

| Your hardware | Image |
|---|---|
| Raspberry Pi 3, 4 **or 5** | `airwaves-os-raspberrypi-3-4-5` |
| Rock 5B | `airwaves-os-rock-5b` |
| Orange Pi 5 | `airwaves-os-orangepi5` |
| Mini PC, server or VM (x86-64, UEFI) | `airwaves-os-uefi-x86` |

There is no separate Pi 5 image: the Raspberry Pi image boots every 64-bit Pi.

## 2. Check the download

```bash
sha256sum -c airwaves-os-<...>.img.xz.sha256          # Linux
shasum -a 256 -c airwaves-os-<...>.img.xz.sha256      # macOS
```

On Windows, compare `Get-FileHash .\airwaves-os-<...>.img.xz -Algorithm SHA256` with the `.sha256` file. A mismatch means a corrupt download: get it again.

## 3. Flash it

Use a **16 GB or larger** SD card, USB drive or SSD (32 GB or more if you'll run several apps).

- **balenaEtcher** (any computer): select the `.img.xz` directly, choose the drive, flash.
- **dd**: `xz -d` the image, then `sudo dd if=airwaves-os-<...>.img of=/dev/sdX bs=4M status=progress conv=fsync`. Check `/dev/sdX` twice.

**Virtual machines** (Proxmox, VMware): the x86 image needs UEFI firmware, and the virtual disk must be enlarged to at least 16 GB.

## Or: install over the network from Desktop

[Airframes Desktop](https://app.airframes.io/desktop) can install Airwaves OS on a mini PC over your local network, with no SD card or USB stick: the PC network-boots from Desktop, which serves a signed installer. In Desktop, open **Network install**, turn on install mode, and start the PC with network boot (PXE) enabled. Desktop shows each PC as it asks to boot, and installs only those you approve.

## 4. First boot

Plug in Ethernet (recommended the first time) and your SDRs, then power on. The first boot takes a few minutes: it expands the file system, names the device `airwaves-XXXXXX` (from its network address), loads the containers and starts advertising itself on the network.

Next: [Set up and feed](/docs/aros/setup).
