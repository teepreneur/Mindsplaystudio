# Getting the six games onto the console

Stage 0 of the plan. Nothing here needs a factory. It needs Unity, one Android handheld bought at retail, and about two to four weeks.

## 1. Buy two development devices

Buy one cheap and one mid-priced Android handheld with built-in controls, so we learn the cheapest chip that works.

- Cheap: a Helio G90T or Unisoc T618/T620 class handheld, about $90 to $130 at retail in late 2026 (for example the AYANEO KONKR Pocket range).
- Mid: a Helio G99 or Unisoc T820 class handheld, about $150 to $200.

Check current models and prices before buying; this market changes every few months.

## 2. Make an Android build of each game

In each Unity project:

- [ ] Add the Android Build Support module (with OpenJDK, SDK and NDK) in Unity Hub
- [ ] Switch platform to Android
- [ ] Scripting backend IL2CPP, target architecture ARM64 only
- [ ] Graphics API: Vulkan first, OpenGL ES 3 as fallback
- [ ] Minimum API level Android 10 (API 29) or whatever the factory's Android version is
- [ ] Package name `com.mindsplay.<game>` (these names are placeholders in `launcher/games.js`; set them once and never change them, because updates and saves are tied to the name)
- [ ] Default orientation landscape left, resolution fixed at 1280 × 720
- [ ] Texture compression ASTC
- [ ] Build an APK, install with `adb install`, play for 20 minutes

## 3. Fix what the console changes

| Topic | What to check |
|---|---|
| Controller | Every menu and every action reachable with the built-in controls, with no touch needed. Inkbound already has controller support; do the same in the other five. |
| Button prompts | Show A, B, X, Y in the console's layout and colours, not keyboard keys. |
| Offline | The game starts, plays and saves with Wi-Fi off. Sign-in and licence checks must not block play. |
| Progress sync | Queue the "answer" and "mastered" events locally and send them to api.mindsplaystudiogh.com when Wi-Fi returns. |
| Player | The home screen tells the game which child is playing, so the game must not show its own sign-in. Agree one small interface (an Android intent extra with the child's id). |
| Quit | The Home button always returns to the home screen, and the game saves when it loses focus. |
| Voice | All read-aloud audio is in the build, not streamed. |
| Size | Note each APK's size. Target under 300 MB per game. |
| Frame rate | Record frames per second in the heaviest scene against the targets in `hardware-spec.md`. |

## 4. Results table (fill in)

| Game | Android build runs | Controller only | Offline | APK size | fps on cheap device | fps on mid device |
|---|---|---|---|---|---|---|
| Xed | | | | | | |
| GranED Prix | | | | | | |
| Inkbound | | | | | | |
| Lamplight | | | | | | |
| Sworld | | | | | | |
| Brightside | | | | | | |

**Stage 0 is passed when** all six rows are complete on at least one device and every game meets its frame-rate target. The cheapest device that passes sets the chip in the specification.

## 5. The home screen on a real device

`launcher/` is a working prototype of the home screen that runs in any browser. For stage 2 (family tests) it becomes a small Android app:

- [ ] An Android app that declares itself as the HOME screen (`android.intent.category.HOME`), so the console boots into it
- [ ] It reads the same game list as `launcher/games.js` and starts a game with `startActivity` on its package name
- [ ] It keeps the play-time count and stops play when the daily limit is reached
- [ ] On the factory firmware it is the only launcher, set as device owner so a child cannot leave it (Android "lock task" mode)
- [ ] Parent PIN is stored hashed, never in plain text

The prototype's screen design, wording and controller behaviour carry over as they are.

## 6. Licences to check before selling hardware

- Unity: confirm which Unity plan the studio needs once hardware revenue is added to game revenue.
- Fonts, music, voices and 3D models in each game: confirm each licence allows distribution preinstalled on a device.
- Android itself (AOSP) is free to ship. Google's apps and Play Store are a separate licence that we do not need.
