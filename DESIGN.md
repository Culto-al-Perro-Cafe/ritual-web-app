---
name: Ritual Café
description: A red enamel kitchen timer, warm ivory reading surfaces and rounded bilingual controls.
colors:
  red: "#991a09"
  brand-roast: "#a8200b"
  cream: "#ffebc1"
  espresso: "#351910"
  brand-ivory: "#fff5df"
  brand-sand: "#f7dfb7"
  reading-panel: "#fffdf5"
  action-ink: "#891508"
  action-hover: "#711709"
  action-text: "#fff8ea"
  focus: "#16799a"
typography:
  display:
    fontFamily: "Fredoka, sans-serif"
    fontWeight: 650
    fontSize: "9.15vw"
    lineHeight: 0.907
    letterSpacing: "-0.022em"
  h1:
    fontFamily: "Fredoka, sans-serif"
    fontWeight: 620
    fontSize: "clamp(2.5rem, 5vw, 4.8rem)"
    lineHeight: 1.05
    letterSpacing: "-0.023em"
  h3:
    fontFamily: "Fredoka, sans-serif"
    fontWeight: 620
    fontSize: "24px"
    lineHeight: 1.05
    letterSpacing: "-0.023em"
  body-md:
    fontFamily: "Nunito, sans-serif"
    fontSize: "1.1rem"
    lineHeight: 1.65
  label-bold:
    fontFamily: "Nunito, sans-serif"
    fontSize: "14px"
    fontWeight: 850
    lineHeight: 1.35
  readout:
    fontFamily: "Special Gothic, sans-serif"
    fontWeight: 700
    fontSize: "4.2vw"
    lineHeight: 1
    letterSpacing: "0.025em"
rounded:
  input: "0.85rem"
  panel: "1.25rem"
  calculator: "2rem"
  action: "3rem"
  download: "2em"
spacing:
  unit: "4px"
  xs: "8px"
  sm: "16px"
  md: "24px"
  gutter: "24px"
  margin: "32px"
  lg: "40px"
  xl: "64px"
components:
  download:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.action-ink}"
    rounded: "{rounded.download}"
    padding: "0.51em 1.16em"
  guide-action:
    backgroundColor: "{colors.brand-roast}"
    textColor: "{colors.action-text}"
    rounded: "{rounded.action}"
    padding: "12px 20px"
  guide-action-hover:
    backgroundColor: "{colors.action-hover}"
  navigation:
    textColor: "{colors.cream}"
    backgroundColor: "{colors.red}"
  brew-input:
    rounded: "{rounded.input}"
    padding: "12px 16px"
  guide:
    rounded: "{rounded.panel}"
    backgroundColor: "{colors.reading-panel}"
    padding: "{spacing.md}"
  demo:
    textColor: "{colors.cream}"
---
# Design System: Ritual Café

## Overview

**Creative North Star: "Kitchen timer"**

Red enamel, cream lettering and a recessed clock make a brewing cue easy to recognize. The dial combines a photograph of blooming coffee with a readable time and phase.

Recipes and tools carry the same red through navigation, headings and controls. Warm ivory gives longer instructions and editable measurements a quiet surface. The coffee illustrations keep their original character.

**Key Characteristics:**
- A tactile red shell around warm, light surfaces.
- Rounded headings and clearly separated measurements.
- Localized labels rendered as live text.

## Colors

Enamel red frames the page. Espresso ink and ivory carry most reading and calculation.

### Primary

Use red for shared page furniture and headings. Brand roast fills actions on light surfaces. The download control reverses that pairing using cream with dark red text. Focus blue marks keyboard position.

### Neutral

Use ivory behind the page, pale reading panels for article previews and sand behind related material. Recipe details use cream values and amber labels on espresso.

**The Enamel Rule.** Keep the grain on the outer shell so instructions and editable values sit on quiet surfaces.

## Typography

Fredoka gives headlines a rounded profile. Nunito carries prose and controls. Special Gothic sets the digits in the clock. All three families load locally.

### Hierarchy

Use display type for the opening promise and balanced headings for inner pages. The featured section heading scales between 2.6rem and 4.3rem. On phones, the promise scales between 3rem and 5.8rem. Keep labels in sentence case. Check accents and descenders where lines come close.

**The Readout Rule.** Render time and phase separately from the dial artwork so the phase can change language.

## Layout

Feature layouts use a centered 72rem container. Guide articles narrow to 55rem with paragraphs capped at 69ch. The blog switches to two columns at 768px. Common horizontal gutters are 24px. Wide sections use 64px of vertical padding, reducing to 2.25rem on narrow inner pages.

Navigation collapses at 900px while the download action stays visible. At 760px the main composition stacks, with both store links ahead of the dial. Group the four recipe measurements in two columns on phones.

## Elevation & Depth

The dial casts a directional shadow across the enamel. Inset highlights and shading trace the outer edge of the housing. Reading panels sit close to the background.

**Shadow Vocabulary**
- Dial filter (`drop-shadow(2vw 2.4vw 1.1vw #370400ba)`) for the physical instrument.
- Panel shadow (`0 5px 18px #60220010`) for article previews.
- Pressed switch (`inset 0 3px 5px #470b0050`) for the selected brewing method.

## Shapes

Rounded panels hold related content. Compact actions use pill shapes. A continuous rounded boundary clips the three square-ended method switches. Fine brown rules separate groups of instructions.

## Components

**Navigation.** The wordmark underlines “Ritual” with a curved stroke. Hover and current links use an underline. The compact menu opens over a pale surface and Escape returns focus to its toggle.

**Download and demo.** The cream action leads to the pair of official store badges. The underlined play control opens a native dialog. Hover or keyboard focus on the demo lights the digits and briefly moves the dial when motion is allowed.

**Guide previews.** A title, short description and red action share one reading panel. Hover darkens the action and pressing it moves it slightly.

**Calculator.** A narrow enamel rim encloses the controls. The selected method uses a filled red segment. Keep units beside each number, highlight the enclosing field on focus and show an inline error for invalid ratios.

**Forms.** Round the inputs and use a red focus border. A subdued sand button marks an unavailable action. Keep errors and success messages in the status region.

## Do's and Don'ts

### Do:
- **Do** keep both store badges together and use the localized artwork.
- **Do** check Spanish accents and English line breaks at phone and desktop widths.
- **Do** retain visible keyboard focus and respect reduced motion.

### Don't:
- **Don't** bake the phase label into a photograph.
- **Don't** put enamel texture behind long instructions.
- **Don't** imply that the illustrated timer runs in the browser.
