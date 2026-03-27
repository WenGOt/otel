# Design System Strategy: The Modernist Curated Tonalism

This document outlines the visual and structural language for this design system. We are moving away from the "template-ready" look of generic SaaS platforms toward a high-end editorial aesthetic. The goal is to create a digital experience that feels like a premium print magazine: spacious, authoritative, and intentionally layered.

## 1. Overview & Creative North Star

**Creative North Star: "The Midnight Gallery"**
This design system is built on the concept of a dark, immersive space where content is illuminated with precision. We break the "rigid grid" through intentional asymmetry—utilizing expansive whitespace (negative space) and overlapping elements to guide the eye. By leveraging the high-contrast pairing of a vibrant, electric blue against deep, ink-like foundations, we create an environment that feels both technologically advanced and classically sophisticated.

---

## 2. Colors

The palette is anchored in deep, midnight tones, punctuated by a signature vibrant blue that provides "soul" to the interface.

### The "No-Line" Rule
To maintain a high-end editorial feel, **1px solid borders are strictly prohibited for sectioning or containment.** High-end design relies on tonal transitions, not "boxes." Boundaries must be defined solely through background color shifts or the "Surface Hierarchy" described below.

### Surface Hierarchy & Nesting
Depth is created by nesting surface tiers to mimic physical layers of fine paper or glass:
*   **Base:** `surface` (#0b1324) – The infinite background.
*   **Sectioning:** Use `surface-container-low` (#131b2c) for large content blocks.
*   **Emphasis:** Place `surface-container` (#171f30) cards inside lower-tier containers to create a soft, natural lift.

### The "Glass & Gradient" Rule
For floating elements (modals, navigation bars, or dropdowns), utilize Glassmorphism.
*   **Token:** `surface_variant` (#2d3547) at 70% opacity with a `20px` backdrop-blur. 
*   **Signature Textures:** Apply a subtle linear gradient (from `primary` #adc6ff to `primary_container` #4b8eff) on hero CTAs to give them a luminous, high-fidelity finish that flat colors cannot replicate.

---

## 3. Typography

The typographic soul of this design system lies in the tension between the classical serif and the functional sans-serif.

*   **The Artist (Newsreader):** Used for all `display` and `headline` roles. This serif typeface brings a human, editorial authority. It should be used with generous leading (line-height) to allow the "ink" to breathe.
*   **The Curator (Manrope):** Used for `title`, `body`, and `label` roles. This modern geometric sans-serif provides clarity and technical precision.

**Hierarchy Strategy:**
*   **Display Large (3.5rem):** Use for hero moments. Encourage "hanging punctuation" or intentional overlapping with background elements.
*   **Body Large (1rem):** The workhorse for long-form content. Ensure a line-height of at least 1.6 to maintain the editorial feel.

---

## 4. Elevation & Depth

We avoid the "shadow-heavy" look of 2010s design in favor of **Tonal Layering.**

*   **The Layering Principle:** Place a `surface-container-lowest` (#060e1e) element inside a `surface-container-low` (#131b2c) area to create a "recessed" look, or vice-versa for a "lifted" look.
*   **Ambient Shadows:** For high-elevation components (e.g., floating action menus), use ultra-diffused shadows.
    *   *Shadow Color:* #001a41 (a tinted navy, never pure black).
    *   *Settings:* `0px 20px 40px`, Opacity 6%.
*   **The "Ghost Border" Fallback:** If accessibility requires a stroke, use the `outline_variant` (#414755) token at **15% opacity**. It should be felt, not seen.

---

## 5. Components

### Buttons
*   **Primary:** Background `primary_container` (#4b8eff), Text `on_primary_container` (#00285c). Use `xl` (0.75rem) roundedness for a modern feel. 
*   **Tertiary/Ghost:** No background. Use `primary` (#adc6ff) for text. On hover, apply a subtle `surface_bright` (#31394b) background at 10% opacity.

### Cards & Lists
*   **Strict Rule:** No dividers. Separate list items using the spacing scale (e.g., `spacing-4` / 1.4rem) or a subtle background shift between items using `surface-container-low`.
*   **Interaction:** On hover, a card should transition its background color from `surface-container` to `surface-container-high`.

### Input Fields
*   **Aesthetic:** Modernist minimalist. Use a `surface-container-highest` (#2d3547) background with a bottom-only `outline` (#8b90a0) at 30% opacity. 
*   **Focus State:** The bottom border transforms into a `primary` (#adc6ff) 2px line.

### Editorial Feature Card (Signature Component)
An asymmetrical layout where an image is inset into a `surface-container-low` block, with a `display-sm` Newsreader headline overlapping the image edge by `spacing-4`.

---

## 6. Do’s and Don’ts

### Do:
*   **Embrace the Void:** Use `spacing-20` (7rem) or `spacing-24` (8.5rem) between major sections.
*   **Color as Emphasis:** Use the vibrant `tertiary` (#ffb595) only for critical alerts or unique "Editor's Choice" moments to maintain its impact.
*   **Optical Alignment:** When using Newsreader (serif), manually adjust margins to ensure the "visual weight" of the letters aligns with the Manrope (sans-serif) elements below.

### Don’t:
*   **No Grid-Lock:** Avoid perfectly symmetrical 3-column grids. Try a 2/3 and 1/3 split to create visual tension.
*   **No High-Contrast Borders:** Never use #ffffff or pure #000000 for strokes. Always use the provided `outline` tokens at reduced opacities.
*   **No "Safety" Shadows:** Don't add shadows to every card. Let the tonal background shifts do the work. If you can't see the difference between two sections, your background tokens are too similar; don't use a shadow to fix a color problem.