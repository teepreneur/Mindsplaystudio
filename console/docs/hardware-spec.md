# MP-1 hardware specification, version 0.1

MP-1 is the working name for the MindsPlay console. This is the document a factory quotes against. Every number marked *estimate* is a planning figure to be replaced by a factory quotation or by our own measurement.

## Product in one paragraph

A handheld learning console for ages 6 to 17. It runs Android with the MindsPlay home screen in place of the normal Android one, starts straight into the game library, and plays every MindsPlay game offline. No app store, no browser, no adverts, no camera. A parent sets limits behind a PIN and sees the same learning report as the web dashboard.

## Why Android on an ARM chip

All six games are Unity projects (the browser builds on the website load `createUnityInstance`). Unity exports to Android directly, and the Shenzhen handheld factories all build Android devices on phone chips. Windows builds cannot run on those chips, and Unity's Linux support for ARM is a separate enterprise product. So the port is Unity to Android, 64-bit ARM.

## Requirements

| Area | Must have | Why | Nice to have |
|---|---|---|---|
| Screen | 5.5 to 6 inch IPS, 1280 × 720, touch, toughened cover glass | 720p keeps the graphics chip load and the price down; touch is needed for Xed and Inkbound | 1080p only if it costs under $2 more and the games hold 30 fps |
| Chip | 8-core phone chip with a Mali-G57 class graphics unit or better (MediaTek Helio G99/G100 or Unisoc T820 class) | Brightside and Sworld are 3D open worlds; this is the cheapest class that runs Unity 3D comfortably | Decide only after the frame-rate test in stage 0 |
| Memory | 4 GB RAM | Unity plus Android | 6 GB if the price gap is under $4 |
| Storage | 64 GB, plus a microSD slot | Six games are about 0.5 GB today; 64 GB leaves room for 50+ games and updates | 128 GB |
| Controls | D-pad, A B X Y, two analogue sticks (Hall-effect sensors), L1 R1 L2 R2, Start, Select, Home, volume, power | Hall sticks do not develop drift; children are hard on sticks | Rumble |
| Sound | Two front-facing speakers, 3.5 mm headphone socket, volume limit of 85 dB on headphones | Every line in Xed and Lamplight is read aloud; classrooms need headphones | Bluetooth audio |
| Radio | Wi-Fi 5 (2.4 and 5 GHz), Bluetooth 5 | Game downloads, progress sync, a second controller for two-player GranED Prix | none |
| Not included | Mobile data (SIM), camera, microphone, GPS | Lower cost, simpler approvals, and nothing that records a child | USB-C video out to a TV (ask each factory; only some chips support it) |
| Battery | 5,000 mAh lithium polymer with protection circuit, USB-C charging at 10 W or more, 5+ hours of play | Power cuts are part of life; the console must outlast them | 18 W fast charge |
| Body | ABS + polycarbonate shell, rounded edges, survives a 1 metre drop onto concrete six times, battery reachable only with a screwdriver, no small parts that come loose | Children drop things; toy-safety rules ask for the battery and small-parts points | Silicone bumper in the box |
| Size and weight | Under 260 mm wide, under 330 g | Small hands | |
| Software | Android 14 or newer (AOSP, no Google apps), our home screen as the only launcher, bootloader locked, our own update server | See `android-port-checklist.md` | |
| In the box | Console, 1 m USB-C cable, quick-start card, safety leaflet, 12-month warranty card | A wall charger is optional; most homes have one | Charger with Ghana (type G) plug |

## Frame-rate target the chip must meet

Measured on the real device, at 1280 × 720, medium quality, after 20 minutes of play (so the chip is warm):

| Game | Target | Heaviest scene to test |
|---|---|---|
| Xed | 60 fps | A boss fight |
| GranED Prix | 60 fps single player, 30 fps split screen | A full grid on the busiest track |
| Inkbound | 60 fps | Any level |
| Lamplight | 30 fps | The largest open area |
| Sworld | 45 fps | A room with the most enemies |
| Brightside | 30 fps | The town centre |

If the cheapest chip passes all six, buy the cheapest chip.

## Factory cost per console (estimate, 1,000 to 3,000 units, late 2026 prices)

See `bom-estimate.csv`. The total is about $62 to $95, with $76 as the planning figure. Memory prices rose through 2026 and move the total more than any other line, so every quotation should state how long its price is held.

## Open questions for the factory

1. Which of your existing handheld models is closest to this specification, and what would change?
2. Do we get the full firmware source or a build service? Who signs the firmware and who controls updates?
3. Can the bootloader be locked with our key and ADB switched off in production units?
4. Does the chip support video out over USB-C?
5. Which test reports do you already hold for the base model (FCC, CE-RED, RoHS, UN 38.3, IEC 62133)? Can they be reissued under our brand and model number?
6. Price at 500, 1,000 and 3,000 units, held for how long?
