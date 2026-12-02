# RentSpree design language: measured tokens

Source: https://www.rentspree.com/ homepage, loaded 2026‑12‑01 in headless Chrome at 1440, 1024, 768 and 375 px wide. Values come from `getComputedStyle()` and from the site's own `:root` CSS custom properties, which matched each other. Screenshots are in `research/rentspree/` (JPEG; the full-page ones are downscaled to 720 px wide).

> These are **reference values** for a design language. The portfolio adapts them (see PLAN.md §3). Nothing here, including logo, wordmark, illustrations, photography or copy, is copied into the site.

## 1. Color

### Brand / interactive

| Token (RentSpree var)                  | Hex                                                             | Where it's used                                                                                                                                             |
| -------------------------------------- | --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--base-color-brand--blue-80-primary`  | **#1F15E1**                                                     | Primary filled button bg, eyebrow text ("Property management & …", "01 · Pricing"), audience-card kicker, progress bars in mockups. HSL ≈ 243° / 83% / 48%. |
| `--base-color-brand--blue-70`          | #3F1EE9                                                         | Primary button **hover** bg (measured on hover).                                                                                                            |
| `--base-color-brand--blue-90` / `-100` | #1A11BB / #150E95                                               | Darker brand steps (pressed and deep states).                                                                                                               |
| `--base-color-brand--blue-10`          | **#EEE6FD**                                                     | Alternate section background (audience split, numbered features, CTA band), "New" badge bg, icon tiles.                                                     |
| `blue-20 / 30 / 40 / 50 / 60`          | #D1C1F9 · #B297F7 · #906CF5 · #7349F3 · #4F22EF                 | Tints for illustration and mockup accents.                                                                                                                  |
| `purple-30`                            | #8434D6                                                         | "Vacant" pill text.                                                                                                                                         |
| `--base-color-system--focus-state`     | #2D62FF                                                         | Focus ring color.                                                                                                                                           |
| Hero gradient                          | `linear-gradient(rgba(31,21,225,.17), rgba(255,255,255,0) 28%)` | Hero section background. The brand color fades to white in the top 28%.                                                                                     |

### Text

| Role       | Hex         | Contrast on #FFF | Use                                                                                                |
| ---------- | ----------- | ---------------- | -------------------------------------------------------------------------------------------------- |
| Heading    | **#222222** | 15.9:1           | H1–H3, nav links, footer links                                                                     |
| Body       | **#434343** | 9.9:1            | Paragraphs, FAQ questions, button text (secondary)                                                 |
| Muted      | #909094     | **3.18:1 ❌ AA** | Mockup meta ("Drafted", "On track"). It fails AA for body text, so the portfolio must not copy it. |
| Neutral 80 | #6C6C70     | 5.3:1            | Captions                                                                                           |
| On-brand   | #FFFFFF     | 9.3:1 on #1F15E1 | Primary button label                                                                               |

### Backgrounds and surfaces

| Role                 | Hex                         | Use                                                       |
| -------------------- | --------------------------- | --------------------------------------------------------- |
| Page                 | #FFFFFF                     | Default sections                                          |
| Alternate section    | #EEE6FD (brand-10)          | Every other band (audience split, numbered features, CTA) |
| Card (neutral)       | **#F4F5F8**                 | Benefit cards ("Reliable tenants"…)                       |
| Card (on tint)       | #FFFFFF                     | Audience cards and CTA panel sitting on the #EEE6FD band  |
| Neutral 20 / 30 / 40 | #F9F9FF · #F2F2F7 · #EAEAEF | Mockup chrome, dividers                                   |
| Dark                 | #222222                     | Active tab pill bg, newsletter "Submit" button            |

### Borders

| Use                      | Value                                 |
| ------------------------ | ------------------------------------- |
| Mockup card              | `1px solid #EEEEF3`                   |
| Inset hairline           | `box-shadow: 0 0 0 1px #F2F2F7 inset` |
| Tab pill (inactive)      | `1px solid #C8C8CD` (neutral-50)      |
| Secondary/outline button | `1px solid #434343`                   |
| FAQ and footer dividers  | `1px solid #EAEAEF` / `#E0E0E0`       |

### Status pills (inside product mockups)

| Pill                             | Text                                                         | Background | Radius | Contrast                                        |
| -------------------------------- | ------------------------------------------------------------ | ---------- | ------ | ----------------------------------------------- |
| Occupied                         | #00660C                                                      | #E7F6E8    | 20px   | 6.45:1                                          |
| Vacant                           | #8434D6                                                      | #EEE6FD    | 20px   | 5.05:1                                          |
| Clear / Verified                 | #00660C                                                      | #C2EEC5    | 9999px | ≈ 5.6:1                                         |
| On market                        | #068523                                                      | #C6E9C7    | 30px   | ≈ 3.9:1 (fails AA at small size)                |
| NEW APPLICANT                    | #1F15E1                                                      | #EEE6FD    | ≈ 6px  | 7.7:1 (uppercase, 700 weight, +0.02em tracking) |
| System success / warning / error | #114E0B on #CEF5CA · #5E5515 on #FCF8D8 · #3B0B0B on #F8E4E4 |            |        | all > 7:1                                       |

## 2. Typography

**Family:** `"Inter Custom", sans-serif`. These are self-hosted Inter TTFs (400/500/600/700) on the Webflow CDN with `font-display: swap`. Some components fall back to `Inter, system-ui, sans-serif`. Open Sans is declared but unused.
**License:** Inter is **SIL Open Font License 1.1** (free, on Google Fonts and github.com/rsms/inter), so no substitute is needed. The portfolio can self-host the official Inter variable WOFF2.

| Style                  | Desktop (1440) | Mobile (375)    | Weight                      | Line-height       | Tracking                  | Color              |
| ---------------------- | -------------- | --------------- | --------------------------- | ----------------- | ------------------------- | ------------------ |
| H1 (hero)              | **64px**       | **40px**        | 700                         | 1.1 (70.4 / 44)   | normal                    | #222               |
| H2 (section)           | **48px**       | **32px**        | 600                         | 1.2 (57.6 / 38.4) | normal                    | #222               |
| H3 (feature title)     | 36px           | 28px            | 600                         | 1.2               | normal                    | #222               |
| H3 (card title)        | 24px           | 20px            | 600                         | 1.3               | normal                    | #222               |
| Card heading (benefit) | 20px           | 20px            | 600                         | 1.5               | normal                    | #434343            |
| Eyebrow / kicker       | 16px           | 16px            | **600**                     | 1.5               | normal, **not uppercase** | brand #1F15E1      |
| Hero subhead           | 20px           | 18px            | 400                         | 1.5               | normal                    | #434343            |
| Section intro          | 18px           | 18px            | 400                         | 1.5               | normal                    | #434343            |
| Body                   | 16px           | 16px            | 400                         | 1.5               | normal                    | #434343            |
| Trust line             | 16px           | 16px            | 600                         | 1.5               | normal                    | #222               |
| Promo strip            | 18px           | 16px            | 400 (badge 700)             | 1.5               | normal                    | #434343            |
| Button                 | 16px           | 16px            | 600 primary / 500 secondary | 24px              | normal                    |                    |
| Nav link               | 16px           | n/a (in drawer) | 400 top level, 500 CTAs     | 24px              | normal                    | #222               |
| FAQ question           | 18px           | 18px            | 700                         | 1.5               | normal                    | #434343            |
| Footer column title    | 16px           | 16px            | 600                         | 1.5               |                           | #434343            |
| Footer link            | 14px           | 14px            | 500                         | 1.5               |                           | #222               |
| Small / caption        | 12px           | 11.2px          | 400                         | 1.5               |                           | #909094 (fails AA) |

Headings are mostly 600 weight (only the H1 is 700) with normal tracking. The type is plain, wide and friendly, without tight "tech" tracking.

## 3. Spacing and layout

| Token                          | Desktop                                                        | Mobile          | Source                                              |
| ------------------------------ | -------------------------------------------------------------- | --------------- | --------------------------------------------------- |
| Container max-width            | **1232px** (`container-large`)                                 | full width      | 1440 − 2×40 gutter ≈ 1360 available, capped at 1232 |
| Page gutter (`padding-global`) | **40px**                                                       | **20px**        |                                                     |
| Section padding, large         | **96px** top/bottom (variants 96/64, 96/128)                   | **64px**        | `padding-section-large`                             |
| Section padding, medium        | 54px                                                           | 32px            |                                                     |
| Hero top padding               | 128px (under a 72px nav)                                       |                 | `section_gradient-hero`                             |
| Text measure (centered intros) | `max-width: 768px`                                             |                 | Section headings and intros                         |
| Two-column feature grid        | `568px 568px`, **gap 96px**                                    | 1 col, gap 64px | Numbered sections                                   |
| Audience-card grid             | `488px 488px`, **gap 16px**                                    | 1 col, gap 16px |                                                     |
| Footer grid                    | 2 cols (newsletter / menus), menus in **4 cols** with 24px gap | menus in 2 cols |                                                     |
| Card padding                   | **32px** (`--base-card--padding`)                              | **24px**        | Benefit cards measured at `20px 24px 24px`          |
| Grid gaps (vars)               | 24 / 32 / 48 / 56 / 72px                                       |                 | `--base-grid--gap-*`                                |
| Nav height                     | ≈ 72px                                                         | ≈ 64px          |                                                     |

Rhythm: blocks are separated by 16 / 24 / 32 / 48 px steps, and sections by 96 px (64 px on mobile). Everything sits on an 8 px base.

## 4. Shape and depth

| Element                                  | Radius                         | Shadow / border                                                                                    |
| ---------------------------------------- | ------------------------------ | -------------------------------------------------------------------------------------------------- |
| Buttons (primary, outline, nav CTA)      | **8px**                        | none. Outline uses a 1px #434343 border                                                            |
| Tab pills                                | **200px** (full pill)          | 1px #C8C8CD border inactive, #222 fill active                                                      |
| Benefit card / audience card / CTA panel | **12px**                       | none. Flat, separated from the background by color                                                 |
| Promo strip                              | 8px (badge 8px)                | none, white on gradient                                                                            |
| Product mockup frame (hero app window)   | ≈ 20px                         | 1px #EEEEF3 + layered soft shadow                                                                  |
| Floating UI cards in feature sections    | **24–40px** (scales with size) | `0 2px 4px rgba(0,0,0,.04), 0 8px 16px rgba(0,0,0,.05), 0 20px 28px rgba(0,0,0,.03)` + 1px #EEEEF3 |
| Status pills                             | 20px / 9999px                  | none                                                                                               |
| Icon tile (benefits)                     | 12px, 48×48, brand-10 bg       | none                                                                                               |
| Large popover                            |                                | `0 20px 32px -8px rgba(9,20,66,.25)`                                                               |

Depth: the page is flat. Shadows appear **only on product UI mockups**, which makes the product the thing that "floats".

## 5. Components (structure and states)

| Component                     | Structure                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | States measured                                                                                                                                                                                        |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Top nav**                   | Logo (left) · 4 items, three with chevron dropdowns (Products, Who we serve, Resources) and Pricing · right group: "Book a demo" text button · divider · "Log in" text button · **outline** primary CTA "Sign up for free". White bar, no shadow. Under 992px it becomes logo + hamburger, and the drawer holds the accordion menus.                                                                                                                                                               | Dropdown items: 12px radius, `background-color .2s` hover tint. Dropdown panels enter with `translate3d(0,3rem,0)` → 0 plus fade (Webflow interaction). Text buttons hover to `rgba(34,34,34,.08)` bg. |
| **Promo strip**               | A white 8px-radius chip centered above the eyebrow. Bold **"New"** badge (brand-10 bg, 8px radius, `0 10px` padding), sentence, underlined link "Take a look".                                                                                                                                                                                                                                                                                                                                     | Link is underlined by default.                                                                                                                                                                         |
| **Hero**                      | Eyebrow (brand, 600) → H1 (2 lines, centered) → subhead with the proof number in the sentence ("Over 4 million…") → CTA row: **filled primary** 56px tall (`15.2px 24px` padding) + **underlined text link** secondary → trust line: 5 amber stars + "4.6 on Trustpilot · 1,700+ Google reviews" (600) → wide app-window mockup (~960px, 20px radius) with a sidebar and a horizontally scrolling property-card marquee. On mobile the CTA goes full width and the secondary link stacks below it. | Primary hover #1F15E1 → #3F1EE9 (`background-color .2s`).                                                                                                                                              |
| **Tabbed feature panel**      | H2 → a row of 6 icon + label **pill tabs** (Pricing · Marketing · Screening · Leasing · Rent · Finances) with circular prev/next arrow buttons at the edges → a panel with kicker, H3, body, filled CTA on the left and a floating UI card on the right. The markup uses `role="tablist" / "tab" / "tabpanel"`, and the tabs are `<a>` elements.                                                                                                                                                   | Active tab: #222 bg, white text. Inactive: white bg, #C8C8CD border. Panel transition: `opacity .35s cubic-bezier(.2,0,0,1), transform .35s` (same curve).                                             |
| **Two-card audience split**   | On a brand-10 band: centered H2 → 2 white cards (12px radius, 24px padding), each with a photo (12px radius), brand kicker, H3 24px, paragraph, outline button.                                                                                                                                                                                                                                                                                                                                    | Outline button: `border-color .2s, background-color .2s`.                                                                                                                                              |
| **Benefits**                  | Centered H2 + intro → **3 stacked full-width cards** (#F4F5F8, 12px) with a 48px brand-10 icon tile holding a 1.5px-stroke outline icon, 20px/600 title and body → centered primary CTA. _At 1440 these are stacked, not a 3-column row._                                                                                                                                                                                                                                                          | Static.                                                                                                                                                                                                |
| **Numbered product sections** | On a brand-10 band: H2 + intro, then **01–06** blocks. Each has a kicker "01 · Pricing" (brand, 600), H3 36px, body and a filled CTA on one side, and a floating white UI card (24–40px radius, layered shadow) on the other. **Sides alternate.** 2 cols, 96px gap. On mobile the text comes first, then the card.                                                                                                                                                                                | Cards scale in on scroll on mobile (inline `transform: scale(...)`).                                                                                                                                   |
| **Stat row**                  | **Not present** as a standalone row on the current homepage. The numbers appear inline in the hero subhead ("4 million") and the trust line ("4.6", "1,700+").                                                                                                                                                                                                                                                                                                                                     | n/a                                                                                                                                                                                                    |
| **Logo / partner strip**      | **Not present** as a strip. Partner logos (Apartments.com, Zillow…) appear inside a mockup card only.                                                                                                                                                                                                                                                                                                                                                                                              | n/a                                                                                                                                                                                                    |
| **Closing CTA band**          | White 12px panel on a brand-10 band: H2 + one-line reassurance + filled CTA, centered.                                                                                                                                                                                                                                                                                                                                                                                                             |                                                                                                                                                                                                        |
| **FAQ accordion**             | Centered H2 → full-width list of questions, 18px/700, `+` icon on the right, 1px dividers, 20px vertical padding (16px on mobile).                                                                                                                                                                                                                                                                                                                                                                 | Plus rotates and opens (Webflow interaction).                                                                                                                                                          |
| **Newsletter + footer**       | Top row: logo + newsletter blurb + email input (8px radius, 1px border) + dark "Submit" button + consent microcopy + SOC2 badge │ 4 link columns (Company, Who We Serve + Resources, Products, Follow Us with icon + label). Then a divider and a legal row: © left, underlined legal links right. Then a disclosure paragraph in 12px.                                                                                                                                                           | Links: underline on hover.                                                                                                                                                                             |

## 6. Motion

| Interaction                        | Duration / easing (measured)                                                           |
| ---------------------------------- | -------------------------------------------------------------------------------------- |
| Button and link background changes | `background-color 0.2s` (ease)                                                         |
| Outline button                     | `border-color 0.2s, background-color 0.2s`                                             |
| Tab panel swap / reveal            | `opacity 0.35s cubic-bezier(0.2, 0, 0, 1), transform 0.35s cubic-bezier(0.2, 0, 0, 1)` |
| Fades                              | `opacity 0.4s` / `0.5s`                                                                |
| Progress bar fill in mockup        | `width 2s cubic-bezier(0.4, 0, 0.2, 1)`                                                |
| Nav dropdown                       | Translate from +3rem plus fade (Webflow IX2)                                           |

No parallax and no auto-playing video. Motion stays short and only confirms state.

## 7. Tone of voice

Observed: "The trusted way to run your rental" · "Set your price without thinking twice" · "Run your rental like a business, without it running your life" · "Fewer days vacant, priced right from day one" · "Feel at ease knowing when your next payment is coming".

**Rules to apply to Tomas's copy:**

1. **Lead with the outcome, then the mechanism.** "Priced right from day one" comes before "market-backed rent estimate". For Tomas: "Pricing analysis in an hour, not a day" comes before "AI CMA workflow".
2. **One idea per headline, in plain words.** Headlines are 4–9 words with no jargon and no acronym unless the audience uses it daily. "CMA" is fine for agents but should be spelled out once for hiring managers.
3. **Reassure with specifics, not adjectives.** "4.6 on Trustpilot · 1,700+ reviews" instead of "loved by users". Every claim on Tomas's site carries a number or a named artifact.
4. **Use "you" and short, balanced sentences.** Contrast pairs ("without it running your life", "now… later") make the voice confident without boasting.
5. **Calm verbs, not hype.** Use "run", "find", "keep", "know". Avoid "revolutionize" and "supercharge". Mention AI as a helper that keeps the person in control, which matches Tomas's human-in-the-loop story.
