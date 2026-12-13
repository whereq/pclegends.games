# WhereQ-DOSBox — the complete user-guide screenshots

Thirty-three frames for the user guide, taken on **2026-11-28** from the
**release-signed WhereQ-DOSBox 1.0.0.22 APK** — the artifact people download
from the GitHub Release, not a local build.

This set replaces the thirty-three before it. It is the whole app: the import,
the launch, Game Mode and the way out of it, **the save states and the way
back into them**, the durable saves, the settings, the keyboard layers, the
launcher, the app info page, the background notification and the narrow
screen.

What 1.0.0.22 added is in here too: the gamepad's **profile button is one
letter** now — **H** for Hybrid, **A** for Action, **P** for Point & click
(frames 08, 10 and 11) — because the name it used to spell did not fit a
narrow pad, and the **ESC** button's job is written down for the first time:
it sends the Escape key to the game, and it was never an app menu. What
1.0.0.21 added is still here too: the gamepad's **top bar has room** now —
the save button is a **floppy-disk icon** instead of the word *SAVE* (frame
13), every chip in the bar keeps its label whole, and a label that still does
not fit shrinks instead of being cut off. What 1.0.0.20 added is still here
too: the **green save chip** on the gamepad, **five** save slots instead of
three, and the **exact clock time** a slot carries once it is a day old
(frames 19 and 26).

`manifest.json` beside this file describes every frame (phase, file, caption,
url, orientation) in the house shape.

## The facts a guide needs

| | |
|---|---|
| **App** | WhereQ-DOSBox **1.0.0.22** (versionCode 1000022, minSdk 23 / Android 6.0) |
| **APK** | `whereq-dosbox-1.0.0.22.apk`, sha256 `af7ebb67d9b4fcb95e4b84611e62d1e13c48b26145649c532dd820d20a1952ca` |
| **Device** | Android emulator, API 37, x86_64, 2400×1080 landscape, density 420 |
| **Game** | **偷金子** (`tou-jin-zi`) — Lode Runner. The bundle is `tou-jin-zi.zip`, 49 883 bytes, 2 files: `LR.COM` (entry point) and `LODERUN.DAT` |
| **Where the bundle comes from** | `https://dos-bin.zczc.cz/%E5%81%B7%E9%87%91%E5%AD%90.zip` — the same download the [PC Legends page for 偷金子](https://pclegends.games/dos-games/tou-jin-zi/) offers |

The frames are the demo game **on purpose**: it is the game the PC Legends
main page shows, so a reader who follows the guide lands on the same game they
saw on the site.

## The flow the frames tell

1. **01 → 03 — import a bundle.** The gold **File** key opens the Files panel.
   **Install a bundle (.zip)** opens the Android file picker; pick
   `tou-jin-zi.zip` in Downloads; the bundle installs and stays installed.
2. **04 → 05 — launch it.** **Play** starts the entry point the page names,
   `LR.COM`. Android asks once for notification permission — the foreground
   service needs it.
3. **06 → 07 — the machine underneath.** The Files panel over the running
   game, and the DOSBox banner and the `C:\>` prompt.
4. **08 → 14 — Game Mode, and back out.** Type the Konami code on the
   **on-screen keyboard**: ↑ ↑ ↓ ↓ ← → ← →, then **B** and **A** (they have
   to be capital, so Caps Lock goes on first with a double-tap on Shift).
   Long-press the gold profile button — it carries the profile's letter, **H**,
   **A** or **P** — to switch between the Hybrid, Action and Point & click
   layouts, and to remap the buttons. The green **save** chip in the top bar —
   the floppy-disk icon — saves the running game without leaving the gamepad;
   a long press opens the Save states sheet over it. The **ESC** chip beside it
   sends the Escape key to the game: the game's own menu or cancel key, not an
   app menu. Leave with the
   **reverse** Konami code on the Game Mode pad: ↑ ↑ ↓ ↓ ← → ← →, then **X**
   and **Y**. There is deliberately no KBD button.
5. **15 → 19 — save a state and load it back.** The **States** button opens
   the sheet: five slots. **Save** freezes the whole machine into slot 1;
   the sheet then says how long ago that was, and **Load** puts it back.
   Two more saves, made *yesterday*, show the exact clock time — *Yesterday
   10:00* and *Yesterday 20:00* — so two saves from the same day can be told
   apart. The Files panel carries a **Resume** line naming the slot and its
   age.
6. **16 → 17 — keep the saves safe.** The app asks, once, for a folder of
   your own to mirror the slots into. Android will not hand an app the whole
   Download folder, so the app asks for a folder it made — **DOSSaves** —
   and then for access to it.
7. **20 → 22 — the settings.** **Config → Saves folder** shows the folder
   you chose, and says plainly what happens when there is none.
8. **23 → 26 — after a reinstall.** The folder is still on the phone after
   the app is uninstalled. Hand the same folder over again and the app finds
   the game, offers to restore it, and the restored slots **still know when
   they were made**.
9. **27 → 33 — the rest of the app.** The keyboard's punctuation and function
   layers, the launcher icon, the App info page, the ongoing notification
   that keeps the machine resident in the background, the tap that brings
   you back to the running game, and the app on an 18:9 screen.

## Two things worth saying plainly

- **Game Mode is entered and left with the Konami code, and both directions
  use the pads** — the detector behind it listens for taps on the on-screen
  keyboard and the Game Mode pad, not for key events. The exit code needs a
  profile that has a D-pad, so **Point & click** cannot take it: switch back
  to **Hybrid** first.
- **The background notification is the difference from A-DOS.** A-DOS has no
  foreground service: it runs in the foreground, and answers the same problem
  with its save state instead.

## The frames

| File | What it shows | Size |
|---|---|---|
| `01-files-panel-empty.png` | the Files panel on a fresh install, and the **Install a bundle (.zip)** button | 2400×1080 |
| `02-picker-download.png` | the system file picker, on Downloads, with `tou-jin-zi.zip` | 1080×2400 |
| `03-bundle-installed.png` | the bundle installed — `LR.COM`, and **Play / States / Launch… / Remove** | 2400×1080 |
| `04-notification-permission.png` | Android's notification permission prompt | 2400×1080 |
| `05-game-running.png` | 偷金子 running, framed by the on-screen keyboard | 2400×1080 |
| `06-files-panel-resume.png` | the Files panel over the running game, with **Resume tou-jin-zi** | 2400×1080 |
| `07-dos-prompt.png` | the DOSBox welcome banner and the `C:\>` prompt | 2400×1080 |
| `08-game-mode-hybrid.png` | Game Mode (HYBRID, the profile button showing **H**), with the green **save** chip (the floppy-disk icon) and the ESC chip in the top bar | 2400×1080 |
| `09-game-mode-profile-picker.png` | the Game profile picker — H for Hybrid, A for Action, P for Point & click | 2400×1080 |
| `10-game-mode-action.png` | Game Mode (ACTION, the profile button showing **A**) — d-pad and face buttons | 2400×1080 |
| `11-game-mode-point.png` | Game Mode (POINT & CLICK, the profile button showing **P**) — mouse buttons, no d-pad | 2400×1080 |
| `12-game-mode-remap.png` | remap mode — the changeable buttons outlined in gold | 2400×1080 |
| `13-game-mode-save-sheet.png` | the Save states sheet opened from the gamepad, over the running game | 2400×1080 |
| `14-game-mode-off.png` | back to the plain keyboard pads | 2400×1080 |
| `15-states-empty.png` | the Save states sheet, five empty slots | 2400×1080 |
| `16-saves-offer.png` | the **Keep your saves safe?** prompt | 2400×1080 |
| `17-folder-permission.png` | the Android access dialog for DOSSaves | 1080×2400 |
| `18-files-panel-resume-slot.png` | **Resume tou-jin-zi · slot 1 · just now** | 2400×1080 |
| `19-states-slot.png` | **Slot 1 · 2 minutes ago**, and two saves from yesterday with their clock times | 2400×1080 |
| `20-settings.png` | the Settings dialog | 2400×1080 |
| `21-saves-folder.png` | the Saves folder dialog, with a folder set | 2400×1080 |
| `22-saves-folder-unset.png` | the Saves folder dialog, with no folder set | 2400×1080 |
| `23-durable-folder-contents.png` | the folder after the app was uninstalled | 1080×2400 |
| `24-restore-games-offer.png` | the **Restore games** prompt | 2400×1080 |
| `25-games-restored.png` | **Restored 1 game(s). Your saves are ready.** | 2400×1080 |
| `26-states-restored-slot.png` | the restored slots, still saying when they were made | 2400×1080 |
| `27-keyboard-symbols.png` | the punctuation layer | 2400×1080 |
| `28-keyboard-functions.png` | the function layer, F1–F12 | 2400×1080 |
| `29-launcher-home.png` | the app's own icon on the launcher | 1080×2400 |
| `30-app-info.png` | the Android App info page | 1080×2400 |
| `31-running-in-background.png` | the ongoing notification in the shade | 1080×2400 |
| `32-tap-to-return.png` | back in the game after tapping the notification | 2400×1080 |
| `33-narrow-18x9.png` | the app on an 18:9 display | 2160×1080 |

## The pictures

The PNGs are palette-quantised to 256 colours, which is lossless to the eye
here and takes the set from 6.5 MB to 2.1 MB. Twenty-seven of the thirty-three
frames land at RMS ≤ 1.3 of 255. The six over the bar are the four Game Mode
frames — the game runs behind the gamepad now, and its cyan and magenta
dither at that size, at 1.33, 1.39, 1.47 and 1.63 — and the two that carry a
photograph: the launcher wallpaper and the blurred wallpaper behind the
notification shade, at 1.92 and 2.16.

The other copy of each frame lives in `static/img/playground/`, so the site
can serve them from its own domain. The two copies are byte-identical.

## The second set — the two game pages

Seven more frames, taken on **2026-12-10** from **WhereQ-DOSBox 1.0.0.24** —
the release-signed APK from the GitHub Release, not a local build. They are
the pictures on the two game pages that are written by hand: **决战富士山**
(Karateka) and **偷金子** (Lode Runner).

They are of 1.0.0.24 because of one key: the **⇄** key — the one that trades
the arrow pad and the action keys between the two thumbs — arrived in that
release, and it is the key the 决战富士山 page is about.

The four **偷金子** frames were taken again on **2026-12-12**, from the
release-signed **WhereQ-DOSBox 1.0.0.26** APK, and the three 决战富士山 ones
stay as they are. The reason is the D-pad: Lode Runner takes its keys from the
numeric keypad, so the frame that matters is the one where the chip under the
D-pad reads **NUMPAD** — and the frame that used to stand there showed the
on-screen keyboard instead, which cannot send a keypad key at all.

| | |
|---|---|
| **App** | WhereQ-DOSBox **1.0.0.24** (the release-signed APK from the GitHub Release) |
| **Device** | Android emulator, API 37, x86_64, 2400×1080 landscape, density 420 |
| **Games** | 决战富士山 (`jue-zhan-fu-shi-shan`) and 偷金子 (`tou-jin-zi`) |
| **Where the frames are used** | the two game pages, and nowhere else |

| File | What it shows | Size |
|---|---|---|
| `35-swap-key-normal.png` | 决战富士山 running, the keyboard in its normal state, with the ⇄ key on the top row of the left pad, next to RMB | 2400×1080 |
| `36-swap-key-swapped.png` | the same keyboard one tap on ⇄ later: the arrow pad under the right thumb, the action keys under the left, the key lit, the letters unmoved | 2400×1080 |
| `37-karateka-game.png` | 决战富士山 itself — the duel on the terrace, with Mount Fuji behind it | 1400×740 |
| `38-lode-runner-game.png` | 偷金子 in Game Mode, the D-pad chip at the bottom left reading NUMPAD, and the level behind it — the bricks, the ladders, the gold and the guards in pink | 2400×1080 |
| `39-game-mode-arrows.png` | the same gamepad with the chip reading ARROWS — the keys this game's own menu listens to | 2400×1080 |
| `40-game-mode-numpad.png` | the same chip, one tap later, reading NUMPAD — the numeric keypad this game reads | 2400×1080 |
| `41-lode-runner-speed.png` | the game's own menu, opened with Esc — `←→(gamespeed=5`, the arrows moving that number and nothing else | 2400×1080 |

These seven are palette-quantised to 256 colours, like the rest of the set. The
loss is at RMS 1.07, 0.65, 1.75, 1.43, 1.42, 1.42 and 1.34 of 255. The four
re-shot 偷金子 frames sit a little over the 1.3 bar the first set holds itself
to, like the Game Mode frames in it: the game runs behind the gamepad now, and
its cyan and magenta dither at that size.

The other copy of each frame lives in `static/img/playground/`, so the site can
serve them from its own domain. The two copies are byte-identical.

## The third set — the keyboard at 1.0.0.24

Four frames, taken on **2026-12-10** from the **release-signed WhereQ-DOSBox
1.0.0.24 APK** — the artifact people download from the GitHub Release, not a
local build. Two of them are new; two are re-shoots.

What 1.0.0.24 changed is in them. The **⇄** key — the one that trades the
arrow pad and the action keys between the two thumbs — is on the top row of
the left pad next to **RMB**, so every frame of the keyboard now carries a key
that did not exist in 1.0.0.22. That is why frames **27** and **28** were
taken again: the punctuation layer and the function layer, with the new key in
their top row.

| | |
|---|---|
| **App** | WhereQ-DOSBox **1.0.0.24** (versionCode 1000024) |
| **APK** | `whereq-dosbox-1.0.0.24.apk`, sha256 `014be32b8ed28cca5675cd17fbf115360a4243127016c09491a4f08769f4d9da` |
| **Device** | Android emulator, API 37, x86_64, 2400×1080 landscape, density 420 |
| **Where the frames are used** | the guide's walkthrough, beside the keyboard layers |

| File | What it shows | Size |
|---|---|---|
| `42-keypad-swap-normal.png` | the on-screen keyboard in the pads layout, with the ⇄ key on the top row of the left pad next to RMB — the arrow pad under the left thumb, the action keys under the right | 2400×1080 |
| `43-keypad-swap-swapped.png` | one tap on ⇄ later: the arrow pad under the right thumb, the action keys under the left, the key lit, and the letters exactly where they were | 2400×1080 |
| `27-keyboard-symbols.png` | re-shot: the punctuation layer, with the #+= key lit and the ⇄ key now in the top row beside it | 2400×1080 |
| `28-keyboard-functions.png` | re-shot: the function layer, with the Fn key lit and the ⇄ key in the top row beside it | 2400×1080 |

These four are palette-quantised to 256 colours, like the rest of the set.
The other copy of each frame lives in `static/img/playground/`, so the site can
serve them from its own domain. The two copies are byte-identical.

## The fourth set — the keys at 1.0.0.25

Nine frames, taken on **2026-12-11** from the **release-signed WhereQ-DOSBox
1.0.0.25 APK** — the artifact people download from the GitHub Release, not a
local build. Two of them are re-shoots; seven are new.

**The release is cut.** `v1.0.0.25` is on GitHub, and the APK that carries this
work is the one people download, so the house rule — a frame comes from the
artifact people download — holds from the first day. Five of the nine are
byte-identical to the frames taken from the build before the release: the app
draws the same pixels either way. The other four differ only in the game
animating behind the UI.

What the work adds is that a gamepad can be taught the keys a game actually
reads. That is four things in one: a **CUSTOM** D-pad, whose four directions
can each be given a key; a **press-a-key** capture for the keys the curated
list does not show; a **remap mode** for the on-screen keyboard itself; and the
**discoverability** to find any of it — the menu entry now reads *Remap buttons
& D-pad…*, the banner reads *Tap a button or the D-pad to remap*, the D-pad
wears a gold ring with **TAP MAP** in the middle, and the first time Game Mode
opens it says where the mapping lives.

| | |
|---|---|
| **App** | WhereQ-DOSBox **1.0.0.25** (versionCode 1000025) |
| **APK** | `whereq-dosbox-1.0.0.25.apk`, sha256 `b2eee7a94f076d5438e10434bc307fff7fadaba3763458191b21db45ec37923e` |
| **Device** | Android emulator, API 37, x86_64, 2400×1080 landscape, density 420 |
| **Game** | 偷金子 (Lode Runner), running behind the gamepad, so the frames match the rest of the set |
| **Where the frames are used** | the guide's walkthrough, beside the Game Mode and keyboard sections |

| File | What it shows | Size |
|---|---|---|
| `09-game-mode-profile-picker.png` | re-shot: the Game profile picker — the entry now reads *Remap buttons & D-pad…* | 2400×1080 |
| `12-game-mode-remap.png` | re-shot: remap mode — the banner now reads *Tap a button or the D-pad to remap*, and the D-pad wears a gold ring with **TAP MAP** | 2400×1080 |
| `44-game-mode-remap-hint.png` | the first-run hint: every button, and the D-pad, can be mapped to the keys this game reads | 2400×1080 |
| `45-dpad-map-direction.png` | the *Map D-pad direction* sheet — the four directions, one after another | 2400×1080 |
| `46-dpad-press-a-key.png` | a direction's own key list, with **⌨ Press a key…** for the keys it does not show | 2400×1080 |
| `47-key-capture.png` | the keyboard in capture mode: *Press a key to map it*, with **Cancel** | 2400×1080 |
| `48-dpad-custom.png` | the D-pad set to **CUSTOM** — the chip says CUSTOM and each arm shows the key it sends (up is **I**) | 2400×1080 |
| `49-keyboard-remap-mode.png` | the keyboard in remap mode: *Remap: tap a key, then pick what it sends* | 2400×1080 |
| `50-keyboard-remap-mapped.png` | the **j** key mapped to a space — and it says so, right on the key | 2400×1080 |

These nine are palette-quantised to 256 colours, like the rest of the set. The
other copy of each frame lives in `static/img/playground/`, so the site can
serve them from its own domain. The two copies are byte-identical.

## The fifth set — the gamepad grows, at 1.0.0.26

Seven frames, taken on **2026-12-11** from the **release-signed WhereQ-DOSBox
1.0.0.26 APK** — the artifact people download from the GitHub Release, not a
local build. Three of them are re-shoots; four are new.

**The release is cut.** `v1.0.0.26` is on GitHub, and the APK that carries
this work is the one people download, so the house rule — a frame comes from
the artifact people download — holds again.

What the work adds is that the gamepad can do more than one thing at a time.
The **Action profile** carries **six buttons** instead of four; a button can be
taught a **combo** of a modifier and a key — Ctrl+1, the way Red Alert assigns
a unit group — and it sends the whole thing; the **Y** and **X** buttons can be
taught any key like every other one, while the reverse Konami code still takes
the gamepad away, because it reads the two face buttons themselves; the
**profile and remap dialogs** are wide enough now to keep every name on one
line; and two controls that share a key no longer drop it early.

| | |
|---|---|
| **App** | WhereQ-DOSBox **1.0.0.26** (versionCode 1000026) |
| **APK** | `whereq-dosbox-1.0.0.26.apk`, sha256 `4c5e262d09be2d9fe44785634417585d555c924b1ef41c1575ecc61686986234` |
| **Device** | Android emulator, API 37, x86_64, 2400×1080 landscape, density 420 |
| **Game** | 偷金子 (Lode Runner), running behind the gamepad, so the frames match the rest of the set |
| **Where the frames are used** | the guide's walkthrough, in the Game Mode section |

| File | What it shows | Size |
|---|---|---|
| `09-game-mode-profile-picker.png` | re-shot: the Game profile picker, now wide enough that every name stays on one line | 2400×1080 |
| `10-game-mode-action.png` | re-shot: the Action profile, with its 2×3 grid of six buttons — USE and ENT, JUMP and E, the gold FIRE and R | 2400×1080 |
| `44-game-mode-remap-hint.png` | re-shot: the first-run hint, over the running game | 2400×1080 |
| `51-remap-combo-entry.png` | a button's own remap list, with the third entry: **Ctrl / Alt / Shift + key… (combo)** | 2400×1080 |
| `52-combo-builder.png` | the combo builder — the modifiers to hold with the key, and the base key to pick | 2400×1080 |
| `53-combo-applied.png` | the R button sending Ctrl+1 — and saying so in short: **C-1** | 2400×1080 |
| `54-y-remap.png` | the Y button taught another key: it reads **Z** now | 2400×1080 |

These seven are palette-quantised to 256 colours, like the rest of the set. The
other copy of each frame lives in `static/img/playground/`, so the site can
serve them from its own domain. The two copies are byte-identical.


## The sixth set — the runner walks, at 1.0.0.26

Four frames, taken on **2026-12-12** from the **release-signed WhereQ-DOSBox
1.0.0.26 APK** — the same artifact the last set came from — on the same
emulator, API 37, x86_64, 2400×1080 landscape, density 420. They are the
evidence for the one thing the 偷金子 page claims and could not show
before: that the numeric keypad moves the runner.

The measurement, on level 1: the runner stood at the far left of the bottom row
at x=514, the NUMPAD right of the D-pad was held for 1.8 seconds, and the runner
stood at x=1207 — **693 pixels** further right, with the level itself in exactly
the same place. The bricks, the ladders and the gold did not move, so the
distance is the runner’s own and not the scroll that follows it. The same
1.8-second hold with the chip on ARROWS, and then on WASD, moved the runner
**0 pixels**.

| File | What it shows | Size |
|---|---|---|
| `56-lode-runner-numpad-before.png` | the runner at the start of level 1, at the far left of the bottom row | 2400×1080 |
| `57-lode-runner-numpad-after.png` | the same runner 693 pixels further right, the level unmoved behind it | 2400×1080 |
| `58-lode-runner-numpad-press.png` | the right arm of the D-pad lit under the finger, the runner mid-stride behind the gamepad | 2400×1080 |
| `59-lode-runner-key-bindings.png` | the game’s own key setup screen — `Key to MOVE RIGHT is <6 num>` | 2400×1080 |

These four are palette-quantised to 256 colours, like the rest of the set. The
loss is at RMS 1.41, 1.42, 1.34 and 1.32 of 255. The other copy of each frame
lives in `static/img/playground/`, so the site can serve them from its own
domain. The two copies are byte-identical.

### The Num Lock trap these frames came out of

The first six inputs of that session moved the runner **0 pixels** — the NUMPAD
right of the D-pad among them — while the guards walked in towards it. The
guest’s **Num Lock** was off: the BIOS of a booted DOS hands a keypad key over
in its arrow form, with no ASCII behind it, and this game turns such a key into
one of its menu codes before it looks at it. Sending the guest a single Num
Lock key — the app’s own `numlock` — turned the keypad back into digits,
and the very same hold that had done nothing walked the runner 666 pixels. A
keypad key that does nothing is a Num Lock that is off, not a D-pad that is
broken.

