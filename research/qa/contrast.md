# Contrast check (Phase 7)

Every text/background token pair used on the site, computed from `src/styles/tokens.css` with the WCAG 2.x formula. `hero-top` is the accent at 10% over white, the darkest point of the hero gradient. Text needs 4.5:1 (all site text is normal-size or treated as such); non-text UI needs 3:1.

| Foreground              | Background                 | Used for                                | Ratio   | Needs | Result |
| ----------------------- | -------------------------- | --------------------------------------- | ------- | ----- | ------ |
| `ink` #1c2024           | `page` #ffffff             | headings, body emphasis                 | 16.39:1 | 4.5:1 | Pass   |
| `ink` #1c2024           | `card` #f1f2f5             | card headings                           | 14.64:1 | 4.5:1 | Pass   |
| `ink` #1c2024           | `accent-tint` #fcede6      | headings on tinted sections             | 14.36:1 | 4.5:1 | Pass   |
| `ink` #1c2024           | `hero-top` #f9ece7         | H1 at the top of the hero gradient      | 14.19:1 | 4.5:1 | Pass   |
| `ink` #1c2024           | `accent-tint-2` #f8d6c7    | chip text on accent chip                | 12.04:1 | 4.5:1 | Pass   |
| `body` #474c54          | `page` #ffffff             | paragraphs                              | 8.64:1  | 4.5:1 | Pass   |
| `body` #474c54          | `card` #f1f2f5             | card text                               | 7.72:1  | 4.5:1 | Pass   |
| `body` #474c54          | `accent-tint` #fcede6      | text on tinted sections                 | 7.57:1  | 4.5:1 | Pass   |
| `body` #474c54          | `hero-top` #f9ece7         | hero lead                               | 7.48:1  | 4.5:1 | Pass   |
| `muted` #666b74         | `page` #ffffff             | captions, dates                         | 5.36:1  | 4.5:1 | Pass   |
| `muted` #666b74         | `card` #f1f2f5             | captions on cards                       | 4.79:1  | 4.5:1 | Pass   |
| `muted` #666b74         | `accent-tint` #fcede6      | captions on tint                        | 4.69:1  | 4.5:1 | Pass   |
| `accent-strong` #83290a | `page` #ffffff             | eyebrows, company names                 | 9.18:1  | 4.5:1 | Pass   |
| `accent-strong` #83290a | `card` #f1f2f5             | eyebrows on cards                       | 8.20:1  | 4.5:1 | Pass   |
| `accent-strong` #83290a | `accent-tint` #fcede6      | eyebrows and icons on tint              | 8.04:1  | 4.5:1 | Pass   |
| `accent-strong` #83290a | `accent-tint-2` #f8d6c7    | chips, icon tiles                       | 6.75:1  | 4.5:1 | Pass   |
| `accent-strong` #83290a | `hero-top` #f9ece7         | hero eyebrow                            | 7.95:1  | 4.5:1 | Pass   |
| `accent` #c23f12        | `page` #ffffff             | arrows, list markers (non-text)         | 5.23:1  | 3:1   | Pass   |
| `accent` #c23f12        | `accent-tint` #fcede6      | list markers on tint (non-text)         | 4.58:1  | 3:1   | Pass   |
| `white` #ffffff         | `accent` #c23f12           | primary button                          | 5.23:1  | 4.5:1 | Pass   |
| `white` #ffffff         | `accent-hover` #a6360f     | primary button hover                    | 6.65:1  | 4.5:1 | Pass   |
| `white` #ffffff         | `accent-pressed` #8a2d0c   | primary button pressed                  | 8.53:1  | 4.5:1 | Pass   |
| `white` #ffffff         | `dark` #15171b             | footer headings                         | 17.94:1 | 4.5:1 | Pass   |
| `dark-muted` #b9bec6    | `dark` #15171b             | footer text                             | 9.61:1  | 4.5:1 | Pass   |
| `white` #ffffff         | `ink` #1c2024              | skip link                               | 16.39:1 | 4.5:1 | Pass   |
| `chip-mobile` #1d3b87   | `chip-mobile-bg` #e3ebfb   | Mobile chip, affinity notes             | 8.65:1  | 4.5:1 | Pass   |
| `chip-shipped` #155231  | `chip-shipped-bg` #ddf2e4  | Shipped chip, affinity notes            | 7.84:1  | 4.5:1 | Pass   |
| `chip-research` #6e3f10 | `chip-research-bg` #fbf1d7 | Research chip, affinity notes           | 7.84:1  | 4.5:1 | Pass   |
| `chip-beta` #5b3a9e     | `chip-beta-bg` #efe9fb     | Beta chip                               | 6.97:1  | 4.5:1 | Pass   |
| `line-strong` #8a8f98   | `page` #ffffff             | timeline line, input borders (non-text) | 3.25:1  | 3:1   | Pass   |
| `ink` #1c2024           | `page` #ffffff             | focus ring (non-text)                   | 16.39:1 | 3:1   | Pass   |

31 pairs, 0 failures. axe-core (WCAG 2.2 AA + best practices) also reports 0 color-contrast violations on every page at 375 and 1440px.
