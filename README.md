# Correspondences

An interactive art project inspired by Charles Baudelaire's poem *Correspondances* — exploring the synaesthetic bridge between sound and image.

A modular synthesizer speaks through voltage. A small computer card translates those voltages into MIDI. A browser sketch listens, and draws. The mapping between signal and shape is left for the viewer to discover.

## How it works

The system has three layers:

1. **Firmware** — runs on a [Music Thing Modular Workshop System](https://www.musicthing.co.uk/workshopsystem/) Computer Card (RP2040). Reads all physical inputs at audio rate and sends them as MIDI CC over USB.

2. **MIDI** — the bridge. CC messages carry continuous control values from the physical world into the browser.

3. **Sketch** — a p5.js generative visual that receives MIDI CC and responds. What each control does to the image is part of the piece — not documented here.

## Firmware: MIDI CC mapping

The card reads every input on the Workshop System and maps it to a MIDI CC number on channel 1. All values are 7-bit (0–127), derived from 12-bit hardware readings.

| Input | CC | Notes |
|---|---|---|
| Main Knob | 34 | |
| Knob X | 35 | |
| Knob Y | 36 | |
| Switch | 37 | Momentary down toggles state |
| Audio In 2 | 38 | Zero-crossing rate (20ms window) |
| Audio In 1 | 39 | Envelope follower (~85ms release) |
| CV In 1 | 40 | |
| CV In 2 | 41 | |
| Pulse In 1 | 42 | Rising edge, 10ms hold |
| Pulse In 2 | 43 | Gate (high/low) |
| Card ID | 44–48 | 5 × 7-bit (35 bits), sent once at startup |

The card also passes knob values through to hardware outputs for chaining:

- Main Knob → Audio Out 1
- Knob X → CV Out 1
- Knob Y → CV Out 2

## Building the firmware

Requires the Pico SDK.

```
./build.sh
```

The output UF2 is in `build/`.

## Running the sketch

Open `sketch/index.html` in a browser that supports WebMIDI (Chrome, Edge). Connect the Workshop System card over USB. Click to allow MIDI access.

The sketch also runs without MIDI — it will animate with default parameters.
