---
sidebar_position: 2
title: Install Airwaves OS
description: Download, verify and flash Airwaves OS for Raspberry Pi, Rock 5B, Orange Pi 5 or x86 PCs and VMs, or install it over the network from Airframes Desktop.
---

# Install Airwaves OS

**Back up your target drive first.** Flashing erases the entire SD card or USB drive. For an installed system, use at least 16 GB, or 32 GB or more for several apps. Disconnect other removable drives to make the target easy to identify.

## Guided installation

[Airwaves Flasher](https://flasher.airwavesos.com/) is the desktop app for preparing a card or USB drive. Check the site for installers for your computer. If yours isn’t available, use the manual steps below. The Windows installer isn’t code-signed yet: if Windows says **Windows protected your PC**, choose **More info**, then **Run anyway**.

1. Choose **Airwaves OS releases**, then **stable** and your exact receiver board. The version selector starts on the newest flashable release for that board. Every release reaches dev and beta before stable, so the **beta** and **dev** tabs also list stable releases, marked with their channel. To use a file you already have, follow [Custom and offline images](#custom-and-offline-images).
2. Select the removable drive. Check its name and capacity before continuing.
3. Optionally set the hostname, Wi-Fi, time zone, update channel and SSH public keys for first boot. The update channel starts on the tab you chose in step 1.
4. Keep verification enabled. Wait for the write and read-back to finish before removing the drive. Continue to [First boot](#first-boot).

Flasher 0.2 checks the official release’s signed checksum list and the exact image filename before writing. An older image without a signed manifest may be available only as a manual download. If verification fails, stop and check the version and source. With caching enabled, retrying an interrupted download can resume it when the server supports partial transfers.

**Preparing more than one receiver?** Under **Saved profiles & first-boot recovery**, save common settings on your computer. Profiles can include your network name and public SSH keys. Re-enter your Wi-Fi password and choose a unique hostname for each receiver.

## Try Airwaves OS on a PC

On a 64-bit x86 PC with UEFI, choose **Airwaves OS releases** → **Choose x86 Live USB installer** to create a bootable USB stick. Use the direct `Uefi-x86` image for writing a system to its destination.

1. Back up the USB stick and confirm its name and capacity. Keep verification enabled.
2. After the write and verification finish, eject the stick. Insert it into the PC and select it in the UEFI boot menu.
3. Try the live system. If you decide to install, back up the internal disk and carefully check the installer’s target. Installing can erase that disk.

## Custom and offline images

Choose **Custom image** → **Choose image file** to write a local build, a downloaded release or another operating system. You can do this without connecting to the catalog. Use a whole-disk image for your hardware. Flashing a file does not make it bootable.

1. Select an `.img`, `.raw` or `.iso` file. Flasher also reads XZ, gzip, Zstandard and ZIP. A ZIP needs exactly one unencrypted disk image. Extract a multi-image archive yourself and choose the right file.
2. If the publisher supplies a SHA-256, paste its 64 hexadecimal characters into **File SHA-256**. Use the hash of the file you selected, including compression. A mismatch stops the operation before the drive is erased.
3. Leave **This file is an Airwaves OS image** off for other operating systems. Turn it on only for an Airwaves OS build you trust if you want to set first-boot options.
4. Back up the destination, select the drive, and review the filename, drive name and capacity. Keep **Verify after writing** on. Confirm **Erase & write** only when the target is correct.

Flasher checks the expanded size and reads through compressed data before writing. This can take a few minutes. Read-back verification checks that the drive contains the same image. It cannot establish whether the publisher is trustworthy or whether the image will boot. If a write is interrupted, flash the drive again before using it.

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

Plug in Ethernet (recommended the first time) and your SDRs, then power on. On first boot the receiver expands the file system, loads containers and advertises its hostname. Allow a few minutes. It uses the hostname you chose, or `airwaves-XXXXXX` based on its network address by default.

In Flasher, choose **Find receivers on this network**. Confirm the hostname before opening the dashboard. For example, if you chose `roof-radio`, open `http://roof-radio.local`. If local network discovery is blocked, find the IP address in your router’s client list.

Continue to [Set up and feed](/docs/aros/setup).

## Recover first-boot settings

If a receiver loses Wi-Fi access, first try Ethernet and open its dashboard to update network settings. For an internal-disk installation, use Ethernet or the local console and NetworkManager. The following offline steps are for receivers that boot from a removable card or USB drive.

1. In the Airwaves OS customization step, enter the corrected settings. Open **Saved profiles & first-boot recovery** and choose **Export recovery ZIP**. Including a Wi-Fi password stores it in plain text. Keep the ZIP private.
2. Power off the receiver, connect its boot drive to your computer and back up the **AWCFG** volume. Decline any prompt to format other partitions.
3. Extract `airwaves-install.json` and `apply.conf` to the root of **AWCFG**. Eject the drive, put it back in the receiver and boot. Airwaves OS applies the settings once and consumes `apply.conf`.
4. Confirm access. The extracted `airwaves-install.json` and any backups can still contain a plain-text password. After successful setup, power off, remove the sensitive JSON from AWCFG or clear its password, then eject the drive. Delete unneeded recovery ZIPs and backups.

After a failed flash, use **Diagnostics & export** on the result screen to review and save a report. The report omits raw logs, file paths, drive identifiers and first-boot settings. Never attach a recovery ZIP to a support request.
