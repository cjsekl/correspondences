# Correspondences

> *Like voices echoing in his senses from beyond*
>
> *Life's watery source, and which into one voice unite,*
>
> *Vast as the turning planet clothed in darkness and light,*
>
> *So do all sounds and hues and fragrances correspond.*
>
> — from Correspondences by Charles Baudelaire

Correspondences is an interactive art project that explores syneasthetic bridges between the senses.

CV and audio signals are translated to MIDI CC messages that control parameters in the P5 sketches. Not quite an audio visualizer, but a way to explore abstract connections between what you see and what your hear.

While some artists and composers like Kadinsky and Scriabin believed that associations between tones and colours were cosmic or divine objective truths, the associations in Correspondences are highly subjective. Each knob and CV output correspond to a parameter in the sketch, but what is patched into the input is up to the viewer. The sketches also use the physical card's unique ID as the random seed, meaning that no two cards will ever produce the same exact outputs.

As the same gestures shape both sound and image, the relationship runs both ways — the visuals become a kind of graphic score, suggesting where to take the sounds next.

## How it works

The Computer Card reads knobs, CV, audio, and pulses at audio rate and translates them into MIDI CC messages over USB. A p5.js sketch running in the browser listens to these messages and maps them to visual parameters. What each signal does to the image is left for the viewer to discover.

## Firmware: MIDI CC mapping

The card reads every input on the Workshop System and maps it to a MIDI CC number on channel 1. All values are 7-bit (0–127).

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
