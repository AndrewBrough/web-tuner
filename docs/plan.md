# Web Tuner: Build Plan

A mobile-first Next.js single page app that listens to the microphone and helps tune a 6-string guitar to a chosen tuning. Designed from the 1080x1920 mockups (pixel-accurate phone layout). Desktop layout comes later.

## Steps

### 1. Project setup and theme/component library
- Next.js (App Router, TypeScript), Tailwind and CSS modules.
- Font: Averia Serif Libre via `next/font/google`.
- Theme tokens and a 16px base font:

  | Token   | Colour    | Use                                        |
  | ------- | --------- | ------------------------------------------ |
  | bg      | `#FFF4E3` | Page background                            |
  | text    | `#232220` | Text and scale ticks                       |
  | note    | `#5B96D1` | Note button backgrounds                    |
  | warning | `#E17383` | Centre line when out of tune               |
  | success | `#73FFC2` | Centre line when in tune                   |

- Components:
  - `Button`: rounded pill that grows with its content, about 1rem padding.
  - `NoteButton`: circle showing only the note letter, with a focused state.
  - `TuningTab`: minimal bottom tab showing the current tuning name and a caret.
  - `TuningMenu`: centred list of tuning names that opens from the tab.

### 2. Main screen from the mockup, with fake pitch input
- Large readout of the live frequency in Hz (not a percentage).
- Horizontal scale with ticks and note labels placed at their real frequencies, with each note's Hz shown under it. The scale moves and the centre line stays centred.
- Row of 6 string buttons (letters only, e.g. E A D G B E) above the tuning tab.
- Tunings: Standard (EADGBE), Drop D, DADGAD, Open G.
- Tapping a string focuses its note: it is highlighted on the scale and pinned to the screen edge until it scrolls into view.
- A slider stands in for the mic so the feel can be tuned first.

### 3. Real mic pitch detection
- Microphone permission flow.
- Pitch detection tuned for guitar range (about 70 to 400 Hz), with smoothing so the scale doesn't jitter.
- Centre line uses the warning colour until the pitch is within ±10 cents of the focused note (adjustable), then turns success.

### 4. Polish and deploy
- Test on a real phone.
- Persist the selected tuning in localStorage, ready for custom tunings later.
- Deploy to Vercel.

## Reference: standard tuning

| String | Note | Frequency |
| ------ | ---- | --------- |
| 6th    | E2   | 82.41 Hz  |
| 5th    | A2   | 110.00 Hz |
| 4th    | D3   | 146.83 Hz |
| 3rd    | G3   | 196.00 Hz |
| 2nd    | B3   | 246.94 Hz |
| 1st    | E4   | 329.63 Hz |

## Assumptions and open questions
- Scale spacing is logarithmic (equal distance per semitone), matching how pitch is heard.
- Font: Averia Serif Libre (as used in the Figma mockup), loaded from Google Fonts via `next/font/google`.
- Code lives in the local `web-tuner` folder. Andrew is creating the GitHub repo.

## Later
- Custom tunings saved to localStorage.
- Desktop layout.
