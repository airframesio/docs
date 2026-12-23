---
sidebar_position: 6
---

# Troubleshooting

Common issues and solutions for setting up and running an Airframes feeder station.

## Start here

Most problems show up in one of these checks:

- **Installed with the installer?** Run `curl -sSL https://install.airframes.sh/installer | bash -s -- status` for a report (safe to paste on Discord: no passwords or tokens), and `... -- fix` to repair the usual problems: stopped xng, missing udev rule, the TV tuner driver holding an RTL-SDR, a wrong clock, a swapped SDR.
- **Running xng?** `xng devices` should list every radio, `xng status` shows what each one decodes, and the dashboard's radio panel (or `GET /api/radios`) shows dropped samples, USB overflows and the noise floor per radio.
- **On Airwaves OS?** Open **SDR diagnostics**: it marks each radio over, OK, under or unused, and says why.
- **On Airframes**: search for your ident on [app.airframes.io/stations](https://app.airframes.io/stations) and check "last heard" per mode.

## Live website connection

A brief disconnected indication during maintenance or a network change normally
recovers automatically. Keep the page open for a few seconds. If it stays offline:

- Check that your network permits WebSocket connections to `ws.airframes.io`.
- Return to the tab after a network interruption. Ordinary network failures use
  automatic retry backoff; repeatedly clicking or refreshing is unnecessary.
- If your session expired, sign in again. An authentication or access rejection
  deliberately stops retries until access/credentials are resolved.
- If chat warns that recent activity could not be refreshed, reopen the
  conversation to retry its persisted history. Avoid resending a message merely
  because the live connection dropped; it might already have been accepted.
- For persistent failures, contact support with the time, page and visible error.
  Never share passwords, JWTs or API keys.

Reconnection does not replay missed live events or change a feeder decoder's
configuration. [Historical search](/docs/using-airframes#messages) can
help find persisted messages. For custom clients, see the
[streaming and reconnect reference](/api/realtime#reconnecting-and-planned-maintenance).

## xng

### Local messages but no feed

Check the station name, UUID and latest timestamp on [your station](/docs/feeding/your-station). For multiple modes use `[outputs.airframes]` with `enabled = true`. The older `feed-airframes = true` in `[outputs]` is ACARS-only. Review [router destinations](/docs/xng/migrate#router) and [Iridium metadata versus ACARS](/docs/feeding/iridium#streams) before changing gain.

### xng can't open an RTL-SDR

Another program holds it (an old decoder, or the TV tuner driver). Stop the old decoder, then blacklist the driver: `echo blacklist dvb_usb_rtl28xxu | sudo tee /etc/modprobe.d/blacklist-rtl.conf` and replug the dongle. If two dongles share a serial, give one a new serial with `rtl_eeprom -s 00000002`.

### xng stops at startup after an update

From xng 0.44.0, a station file whose Airframes feed targets could never deliver is refused when it loads. Run `xng station /etc/xng/station.toml` by hand (with Docker, read `docker logs xng`): the message names the block. The usual causes are `targets` beside `host` or `port`, an empty `targets` list, or a `gateway://` target with `transport = "ports"`. See [what is checked](/docs/xng/feeding#several-destinations-per-mode).

### Signals read slightly off frequency

A radio without a TCXO can be a few ppm off, which matters most at L-band. Add `ppm=` to the radio's `--sdr` string: on the native Airspy R2, Mini and HackRF, carriers that read 2 ppm high need `ppm=-2`. The native Airspy backend takes it from xng 0.44.0.

### Sessions don't fit the radio

Sessions that share an SDR must fit in one capture. xng says so and stops. Move a mode to another radio, list fewer channels, or use a wider radio (an Airspy R2 holds ACARS and VDL2 together).

### Dropped samples

The radio delivers fewer samples than asked: usually too many radios on one USB bus, a weak power supply, or a slow CPU. `GET /api/radios` shows `dropped_samples` and USB `overflows` per radio and CPU per mode. Spread radios across USB buses, use a powered hub, or lower the sample rate.

### xng's QUIC feed won't connect

Since xng 0.35.2, xng feeds over QUIC on port 5580 and falls back to TLS over TCP on the same port, then to the per-mode ports, so ACARS, VDL2, HFDL, Aero, Iridium, AIS and sondes keep flowing. STD-C and the other QUIC-only modes wait for the connection. Check that outbound UDP and TCP 5580 are allowed, that the clock is right (TLS fails on a wrong clock), and run `xng airframes ingests` to see how each mode would be sent.

### Feeds go to the wrong station

Each mode needs its own ident (`auto-suffix = true` does it). If you renamed a station on the website and its feed split, set the station's UUID in the station file (`station-uuid`); see [Feeding Airframes from xng](/docs/xng/feeding#station-uuids).

### Balloons don't show up

Sondes are heard only around launch times (usually 00 and 12 UTC, plus a climb of about 90 minutes) and only from sites within range. Check which types your nearest sites fly: xng 0.35.1 and newer decode the common types; older versions decode only the RS41. LMS6-1680 sondes need an L-band antenna and LNA, not a 400 MHz antenna.

### My ATC frequency isn't on atc.airframes.io

The feed has to be signed in (`xng atc login`) and its channels must match the Airframes ATC catalog: the xng log says `accepted as fd_...` for each frequency it matched. Unmatched frequencies are still heard locally on xng's `/airband` page. See [ATC audio](/docs/feeding/atc).

## SDR and Hardware

### SDR not detected

**Symptom:** `rtl_test` fails or the decoder can't find the device.

**Solutions:**
- Verify the SDR is connected: `lsusb` should show a device from Realtek (RTL-SDR) or your SDR vendor
- Create a udev rule for RTL-SDR devices:
  ```bash
  sudo sh -c 'echo "SUBSYSTEM==\"usb\", ATTRS{idVendor}==\"0bda\", ATTRS{idProduct}==\"2838\", MODE=\"0666\"" > /etc/udev/rules.d/rtl-sdr.rules'
  sudo udevadm control --reload-rules
  sudo udevadm trigger
  ```
- Blacklist the kernel DVB-T driver which conflicts with SDR use:
  ```bash
  sudo sh -c 'echo "blacklist dvb_usb_rtl28xxu" > /etc/modprobe.d/blacklist-rtlsdr.conf'
  ```
- Reboot after making udev or blacklist changes
- Ensure no other software (like another decoder instance, or `rtl_test`) is using the SDR

### Multiple SDRs not working

**Symptom:** Only one SDR works, or decoders grab the wrong device.

**Solutions:**
- Assign unique serial numbers to each SDR:
  ```bash
  rtl_eeprom -d 0 -s ACARS01
  rtl_eeprom -d 1 -s VDL201
  ```
  Unplug and re-plug the SDRs after changing serials.
- Reference SDRs by serial number instead of device index in your decoder configuration
- Use a powered USB hub if running 3+ SDRs to avoid power issues

### Poor reception / low message count

**Solutions:**
- **Antenna placement:** Move your antenna outdoors and as high as possible. Even a few feet of elevation makes a significant difference for VHF
- **Gain adjustment:** Try different gain values. Too high causes overload near strong transmitters; too low misses weak signals. Start around 40 dB and adjust
- **FM interference:** If you have strong FM broadcast towers nearby, add a [Nooelec Flamingo+ FM notch filter](/docs/hardware#filters-and-lnas)
- **Cable quality:** Use quality coaxial cable (RG-6 or LMR-240) and keep runs as short as practical. Every 10 feet of cheap cable loses signal
- **Check frequencies:** Make sure you're monitoring frequencies active in your region. See the frequency tables in the individual decoder guides

## Decoder Issues

### No messages received but decoder is running

**Possible causes:**
- Wrong frequencies for your region — check the frequency lists in the [acarsdec](/docs/decoders/install-acarsdec#common-acars-frequencies), [dumpvdl2](/docs/decoders/install-dumpvdl2#common-vdl2-frequencies), or [dumphfdl](/docs/decoders/install-dumphfdl#hfdl-ground-stations-and-frequencies) guides
- Gain set too low or too high
- Low air traffic in your area — try during peak hours (morning and evening) when commercial flights are active
- For HFDL: poor propagation conditions. Lower frequencies work better at night, higher during the day. Check [hfdl.observer](https://hfdl.observer) for active frequencies

### Decoder crashes or uses excessive CPU

**Solutions:**
- Ensure you're running the latest version of the decoder
- For HFDL: reduce the number of monitored frequencies to stay within your SDR's bandwidth
- Check system memory: `free -h`. If running low, reduce the number of simultaneous decoders
- Monitor CPU usage: `htop`. An RTL-SDR-based decoder typically uses 5–15% of one CPU core on a Raspberry Pi 4

## Feeding Issues

### Messages not appearing on Airframes

**Possible causes:**
- **Firewall:** Allow outbound traffic to `feed.airframes.io`: UDP and TCP 5580 for xng's QUIC feed, and the port of each decoder you run (UDP 5550, 5552, 5555, 5561, 5571, 5573, 5597; TCP 5553, 5556, 5590; HTTP 5599). ATC audio also needs `atc-ingest.airframes.io` port 4433 (UDP and TCP). The full list is in the [Ingest reference](/docs/feeding/ingest)
- **Wrong output configuration:** Verify the `--output` or `-j` flag matches the [Airframes ingest endpoints](/docs/feeding/ingest)
- **Station ID missing:** Some ingests require a station ID. Make sure `-i` or `--station-id` is set
- **JSON output not enabled:** For acarsdec, make sure `-o 4` is included (enables JSON output)

**To verify connectivity:**
```bash
# Test UDP connectivity
echo "test" | nc -u feed.airframes.io 5550

# Test TCP connectivity
nc -z feed.airframes.io 5553 && echo "Connected" || echo "Blocked"
```

### Station not showing on app.airframes.io

- It can take a few minutes for a new station to appear
- Make sure your station ID is set and consistent across decoder restarts
- Check that you're actually sending messages (verify in decoder logs that messages are being decoded)
- A station you set up without signing in shows up as anonymous until you claim it. Open [app.airframes.io/myip](https://app.airframes.io/myip) from the same network, or see [Your station](/docs/feeding/your-station)

## Docker Issues

### Containers can't access SDR

**Solutions:**
- Make sure the `device_cgroup_rules` and `/dev/bus/usb` volume mount are in your `docker-compose.yml`:
  ```yaml
  device_cgroup_rules:
    - "c 189:* rwm"
  volumes:
    - /dev/bus/usb:/dev/bus/usb:ro
  ```
- Stop any host-level decoders that might be holding the SDR device
- Restart the container after plugging in/unplugging SDR hardware

### ACARS Hub dashboard shows no messages

- Check container logs: `docker compose logs -f acarshub`
- Verify the `ACARS_CONNECTIONS` and `VDLM_CONNECTIONS` environment variables point to the correct `acars_router` endpoints
- Ensure decoder containers are running and producing output: `docker compose logs acarsdec`

## System Issues

### Timestamps are wrong

Accurate timestamps matter for ACARS message correlation. See the [time synchronization guide](/docs/feeding/Docker#setting-up-time-synchronization) for NTP setup.

### Service doesn't start on boot

If your systemd service isn't starting:
```bash
# Check service status
sudo systemctl status acarsdec

# View logs
sudo journalctl -u acarsdec -f

# Common fix: reload and re-enable
sudo systemctl daemon-reload
sudo systemctl enable acarsdec
sudo systemctl start acarsdec
```

## Still stuck?

- Search the [Airframes Community Forum](https://community.airframes.io) — someone may have encountered the same issue
- Ask in the [Airframes Discord](https://discord.gg/airframes) — the community is active and helpful
- Check the [thebaldgeek documentation](https://thebaldgeek.github.io/) for detailed hardware and software setup guides
