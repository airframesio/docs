---
sidebar_position: 2
title: Install Airwaves OS
description: Download, verify and flash Airwaves OS for Raspberry Pi, Rock 5B, Orange Pi 5 or x86 PCs and VMs, or install it over the network from Airframes Desktop.
---

# Install Airwaves OS

**Back up your target drive first.** Flashing erases the entire SD card or USB drive. Use at least 16 GB, or 32 GB or more for several apps. Disconnect other removable drives to make the target easy to identify.

## Guided installation

[Airwaves Flasher](https://flasher.airwavesos.com/) is the desktop app for preparing a card or USB drive. Check the site for installers for your computer. If yours isn’t available, use the manual steps below.

1. Choose your **receiver board** and start with the **stable** channel. If you already downloaded and verified an image, choose **Use local file**.
2. Select the removable drive. Check its name and capacity before continuing.
3. Optionally set the hostname, Wi-Fi, time zone, update channel and SSH public keys for first boot.
4. Keep verification enabled. Wait for the write and read-back to finish before removing the drive. Continue to [First boot](#first-boot).

## Manual installation

### 1. Download a board image

Open [Airwaves OS releases](https://github.com/airframesio/airwaves-os/releases) and expand **Assets**. Find the newest stable release with a matching `.img.xz` and download its `.img.xz.sha256` file too. Some releases contain only updates. Skip those and look at earlier releases. You can update from the device dashboard after setup.

| Receiver | Look for this board name in the filename |
|---|---|
| Raspberry Pi 3 (64-bit) or 4 | `_Rpi4b_` (incompatible with Pi 5, 500 and CM5) |
| Mini PC, server or VM with x86-64 UEFI | `_Uefi-x86_` (the separate `LiveUSB` image is for the live installer) |
| Radxa ROCK 5B | `_Rock-5b_` |
| Orange Pi 5 | `_Orangepi5_` |

Availability varies by board and channel. If your exact board isn’t listed, don’t substitute an image for a similar model. A `.tar` update or network installer is not a disk image.

### 2. Check the download

Run the command for your platform from the download folder. Replace `IMAGE.img.xz` with the full filename.

```bash
sha256sum -c IMAGE.img.xz.sha256       # Linux
shasum -a 256 -c IMAGE.img.xz.sha256   # macOS
```

On Windows, compare the output of `Get-FileHash .\IMAGE.img.xz -Algorithm SHA256` in PowerShell with the hash in the `.sha256` file. If the check fails, stop and download both files again.

### 3. Write and verify

In **balenaEtcher**, select the compressed `.img.xz` file, confirm the target drive and click **Flash**. Wait for validation to finish before ejecting the drive.

**Virtual machines** (Proxmox, VMware): the x86 image needs UEFI firmware, and the virtual disk must be enlarged to at least 16 GB.

## Network installation from Desktop

[Airframes Desktop](https://app.airframes.io/desktop) can install Airwaves OS on a mini PC over your local network, with no SD card or USB stick: the PC network-boots from Desktop, which serves a signed installer. In Desktop, open **Network install**, turn on install mode, and start the PC with network boot (PXE) enabled. Desktop shows each PC as it asks to boot, and installs only those you approve.

<span id="4-first-boot" />

## First boot

Plug in Ethernet (recommended the first time) and your SDRs, then power on. The first boot takes a few minutes: it expands the file system, names the device `airwaves-XXXXXX` (from its network address), loads the containers and starts advertising itself on the network.

Continue to [Set up and feed](/docs/aros/setup).
