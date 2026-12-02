# Content audit: tomasramirez.me

Sources: the repo HTML at `67b0bd0` (source of truth), then the live site at 1440/1024/768/375 to confirm rendering (screenshots in `research/current-site/`). I crawled every internal link. The site has exactly 4 pages, and the only other links are mailto, LinkedIn and a Google Drive résumé.

## A. Public research on Tomas

Searches (2026‑12‑01): "Tomas Ramirez" with Product Designer / RPR / NortonLifeLock / New American Funding / Dribbble / Medium / Behance.

| Finding | Source | Status |
|---|---|---|
| LinkedIn profile `linkedin.com/in/tomas-ramirez-156820149/` | Linked from the repo's footer | Not fetched (needs login). Treated as Tomas's own profile. |
| RPR's official name is **"Realtors Property Resource®" (RPR)**, a wholly owned subsidiary of the National Association of REALTORS®. | [NAR: Explore the new RPR](https://www.nar.realtor/commercial/create/explore-the-new-rpr), [RISMedia](https://www.rismedia.com/2021/02/21/rpr-reimagined-redesigned-rebuilt-realtors/), [theorg.com](https://theorg.com/org/realtors-property-resource/teams/product-development-and-support) | **Conflicts with the brief's "Realtor Property Resources".** Needs a decision (open question 1). |
| AI CMA in RPR Mobile™ is real and public. An RPR newsletter announced the beta (Buyer/Seller CMAs) in Nov 2025, and NAR later covered the launch. | [RPR blog: AI CMA in RPR Mobile](https://blog.narrpr.com/?p=46671), [RPR Nov 2025 newsletter](https://blog.narrpr.com/training-resource-hub/newsletters/november-2025), [NAR: new AI CMA tool](https://www.nar.realtor/news/real-estate-news/sales-marketing/support-pricing-conversations-with-new-ai-cma-tool), [RPR: AI CMA just leveled up](https://blog.narrpr.com/tips/ai-cma-just-leveled-up) | Corroborates that the product exists and the Nov 2025 beta date on aicma.html. **Does not name Tomas.** RPR's headline "Faster Pricing Conversations, Agent-First Control" matches his human-in-the-loop framing. |
| AI Property Insights ("AI-powered property summaries") is live in RPR Mobile, for on-market listings. | [RPR blog: RPR Mobile introduces AI-powered property summaries](https://blog.narrpr.com/tips/rpr-mobile-introduces-ai-powered-property-summaries) | Corroborates that the product exists. Launch date not found publicly. The site says March 2025. |
| No Dribbble, Medium, Behance or talks found for this Tomas Ramirez. The `dribbble.com/tramirezz` profile belongs to a *Toni* Ramirez in Spain. | [dribbble.com/tramirezz](https://dribbble.com/tramirezz) | **Not a match**, so don't link it. |
| NortonLifeLock was renamed Gen Digital (2022). | General knowledge, consistent with the site's "NortonLifeLock (Gen Digital)" | OK |
| Nothing public verifies the employment dates, titles or metrics. | n/a | Use the brief and the repo as the source. Mark anything not stated in either with [CONFIRM]. |

**Not verified anywhere; I'm asking you instead of guessing:** the NortonLifeLock dates and the products you worked on there, the New American Funding end date, your title at RPR (the site says "Product Designer" while the brief says "Senior"), the team sizes, the POS kiosk's dates and context (employer? self-initiated?), and whether the RPR metrics are approved for public use.

## B. Content inventory

| Page | Section | Current copy (abridged) | Metric(s) | Asset(s) | Keep / rewrite / cut |
|---|---|---|---|---|---|
| / | Nav | Home · About · Resume (Drive) | n/a | n/a | **Rewrite**: Work · About · Résumé + "Get in touch" CTA |
| / | Hero intro | "Hola! I'm Tomas Ramirez, a Product Designer." | n/a | n/a | **Rewrite** as eyebrow. Keep "Hola" as personality in About. |
| / | Hero H1 | "I bridge the gap between complex business problems and intuitive product experiences." | n/a | n/a | **Rewrite**, keeping the idea (brief: "I turn complex business problems into intuitive, AI-powered products") |
| / | Hero sub | "📍 Realtor's Resource Property \| Previously @ NortonLifeLock(Gen Digital), New American Funding" | n/a | FA map-pin icon | **Rewrite**: fix the RPR name, move it to the trust line |
| / | CTAs | "Contact Me" (mailto, freelance "rates" body) · "View Projects →" · bounce arrow | n/a | FA icons | **Rewrite**: View work / Download résumé. Cut the bounce arrow. Rewrite the mailto body (it currently pitches freelance "rates"). |
| / | Work H2 | "Work" | n/a | n/a | **Rewrite**: "Selected work" with numbered 01–03 |
| / | Card 1: AI CMA | 3 bullets: end-to-end mobile-first AI CMA; 10,000+ reports, ~7% mobile adoption; human-in-the-loop | **83% (6+ h → ~1 h)**, **10,000+ reports in month 1**, **~7% mobile adoption** | thumbnail_images/02_AICMA.png | **Keep the facts, rewrite** as a 1-line problem + metric chips |
| / | Card 2: Property Insights | 3 bullets: dense data → decision-ready summaries; growth; 2× faster | **58% MoM active users**, **~5.5% mobile adoption**, **2× faster responses** | thumbnail_images/01_Property Insights.png | **Keep the facts, rewrite** |
| / | Card 3: POS Kiosk | 4 bullets: in-context research with Spanish-speaking shoppers; redesign; pitched to vendor; scalable recommendations. "Coming Soon…" | none | thumbnail_images/03_POSkiosk.jpg | **Keep, rewrite**. Needs a case study or a short "case note" (open question). |
| / | Footer | © Tomas Ramirez, {year} · mail icon · LinkedIn icon | n/a | FA icons | **Rewrite** as a contact band + footer |
| /about | H1 + bio | "I'm a Product Designer at Realtor's Property Resource… mobile-first… began in Graphic Design… Visual Communication from San Jose State University (Go Spartans!)… NortonLifeLock and New American Funding… 'jack of all trades'… first research interview to production-ready handoffs… technology that feels human, helpful, and memorable." | n/a | about/sanfrancisco.jpeg (698 KB) | **Rewrite** (fix the RPR name, tighten, swap "jack of all trades" for a stronger frame). Keep SJSU and the origin story. |
| /about | Quote | "If I had asked people what they wanted, they would have said faster horses" – Henry Ford | n/a | n/a | **Cut**: overused, the attribution is disputed, and it undercuts a research-led positioning |
| /about | Availability | "Open to contract and freelance opportunities… let's chat!" | n/a | mailto | **Rewrite** to match your goal (full-time Senior roles? contract?) [CONFIRM] |
| /about | Outside of work | H1 "Outside of Work", H2 "The Michael Jordan of Recreational Sports", softball / dodgeball ("Purple Cobras") / kickball | n/a | about/kickball.jpeg (1.09 MB), softball.png (868 KB), dodgeball.png (197 KB) | **Keep** (human and memorable). Demote to H2. Compress the images. |
| /about | (unused) | n/a | n/a | about/portrait.jpg (679 KB, unused) | **Use** as the About hero portrait [CONFIRM] |
| /aicma | Hero | "A.I Compartive Market Analysis (CMA)" over hero.jpeg with a black/70 overlay | n/a | ai_cma_images/hero.jpeg | **Rewrite** (typo; "A.I" → "AI"). Drop the dark overlay and show the phones. |
| /aicma | Context | "Cut CMA preparation time by 5 hours, delivering an 83% faster workflow." + "*240 hours saved per year (4 CMAs/mo)" | 83%, 5 h, 240 h/yr | n/a | **Keep**. The 240 h is derived, so label it as an estimate. |
| /aicma | Role strip | Role: Product Designer · Team: PM, UX Researcher, Developer(s), 2 Product Designers · Timeline: Apr–Sep 2025 (6 mo), shipped Nov 2025 (Beta) · Skills: research, competitive analysis, prototyping, user testing | n/a | n/a | **Keep** (becomes structured data in the template) |
| /aicma | Responsibilities | 4 bullets incl. **"10+ user testing sessions with REALTORS®"** | 10+ sessions | PropDetails, AiOptions | **Keep** (strong proof) |
| /aicma | Overview | "Faster pricing conversations. AI handles the analysis. The user leads the decision." | n/a | SearchResults, SearchResultsDetails, ScoreLegend | **Keep the headline** (it's great). Tighten the body. |
| /aicma | Problem | Long paragraph + 2 red problem cards | n/a | n/a | **Rewrite** into 3 crisp problem statements |
| /aicma | Solution | "A mobile-first CMA workflow powered by AI insights." | n/a | PricingStrategy, SummaryResults, AiSummary | **Rewrite** into the process and key-decision sections |
| /aicma | Outcome | 83% · 5+ hrs · 10,000+ · **Top 3 mobile report ("surpassed the legacy CMA report on mobile")** | 4 metrics | n/a | **Keep**. "Top 3" is new proof that's missing from the homepage. |
| /aicma | (unused images) | n/a | n/a | AddKnownComp, AiStrategyOpinion, BuyerPsychology, CompsSummary, EditPropertyFacts, MapLegend, PotentialOutcome, PropComparison, SelectedPricingStrategy, SimilarityScoring | **Use** in the key-decisions section (e.g. similarity scoring = human-in-the-loop proof) |
| /propertyinsights | Hero / context | "A.I Property Insights" · "Achieved a 58% month-over-month increase in active users since launch." | 58% MoM | property_insights_images/hero.jpeg | **Keep the metric**, rewrite the H1 |
| /propertyinsights | Role strip | Product Designer · PM, UX Researcher, Developer(s) · "January 2025 – March 2025 (6 months)", shipped to production | n/a | n/a | **Fix the timeline** (Jan–Mar is 3 months) [CONFIRM] |
| /propertyinsights | Overview | "Clear answers when clients ask, 'So what should I know about this place?'" | n/a | PropDetails, PropInsights | **Keep the headline** (strong, voice-aligned) |
| /propertyinsights | Problem | "Critical insights were buried, slowing responses and increasing hesitation." | n/a | Tone, Audience | **Keep the headline**, tighten the body |
| /propertyinsights | Solution | "AI-powered summaries that surface what matters most, instantly." | n/a | Output | **Keep** |
| /propertyinsights | Outcome | 58% MoM · 5.5% mobile adoption · **<10s time to insight** · 2× faster | 4 metrics | n/a | **Keep** ("<10s" is a strong new number) |
| /propertyinsights | (unused images) | n/a | n/a | AIOptions, Generating | **Use** (Generating = loading/latency design decision) |
| all | Résumé link | Drive `1sPmy5j…` (3 pages) / `1liuOU8…` (propertyinsights, stale) | n/a | n/a | **Fix** in one place (site data). Optionally self-host the PDF. |
| all | Contact | mailto `ramirez.tomas@yahoo.com`, subject "Inquiry: Product Design Project" + freelance body | n/a | n/a | **Rewrite** the subject and body for hiring conversations |

## C. Hiring-manager review (Senior PD role at a B2B/SaaS company like ServiceNow)

Read as a design manager who spends 90 seconds on the homepage and 3 minutes on one case study.

| # | Severity | Problem | Why it costs you |
|---|---|---|---|
| 1 | 🔴 Critical | **The employer name is wrong in the hero** ("Realtor's Resource Property") and again on About ("Realtor's Property Resource"). | It's the first credibility signal on the page and it's misspelled. It reads as carelessness from a detail-oriented designer. |
| 2 | 🔴 Critical | **The positioning is generic and the seniority is missing.** The H1 could be anyone's. "Senior", "AI" and the domain don't appear above the fold. | A recruiter can't tell in 5 seconds that you're a *Senior* designer who *ships AI features* in a *B2B data product*. |
| 3 | 🔴 Critical | **The metrics are buried in bullet prose.** 83%, 10K+, 58% and 2× are bolded mid-sentence inside 3–4 bullets per card. | These are excellent numbers, but they aren't scannable. They belong in a stat row and on chips. |
| 4 | 🟠 High | **The case studies are a list of artifacts rather than a story.** There's no research synthesis, no key decisions with rationale, no before/after, no tradeoffs and no reflection. Problem and Solution are long paragraphs. | Senior hiring loops evaluate *judgment*. The human-in-the-loop decision is the most interesting thing you did, and it's never shown. |
| 5 | 🟠 High | **Screens are tiny.** The 1920×1440 canvases are about 70% whitespace, so at 375px the phone UI is about 100px wide, with absolutely positioned captions overlapping. | The reader can't see your craft. |
| 6 | 🟠 High | **Accessibility failures on a designer's own site**: 2.6:1 eyebrows, 3.8:1 footnotes, 2.1–2.9:1 colored employer names, a focus trap missing in the mobile menu, hidden-but-focusable menu links, two H1s on About, and unlabeled icon links. | A ServiceNow-type team will check this. It contradicts your accessibility proof point. |
| 7 | 🟠 High | **Performance**: the Tailwind compiler runs in the browser, Font Awesome loads for 6 icons, there are 2 GA tags, the About page carries 2.9 MB of photos, and nothing is cached. | Slow first paint on mobile, which is where recruiters open LinkedIn links. |
| 8 | 🟡 Medium | **The third project is a dead end** ("Coming Soon…"). The kiosk story is your clearest research and inclusion proof, and it isn't readable. | It wastes your strongest qualitative, cross-cultural research signal. |
| 9 | 🟡 Medium | **Mixed messages about availability**: the CTA mail body asks about "UI/UX services… rates", About says "contract and freelance", and the brief targets Senior roles. | Recruiters self-select out. |
| 10 | 🟡 Medium | **No SEO or sharing basics**: generic titles ("About", "A.I CMA"), no meta descriptions on 3 pages, no OG image (a LinkedIn share shows no preview), no favicon, sitemap or canonical, and `/aicma` and `/aicma.html` both serve 200. | Shared links look unfinished, and search engines can't rank the case studies by name. |

Credibility signals already present that should be surfaced: **10+ usability sessions with REALTORS®**, **Top‑3 mobile report** (AI CMA), **<10s time to insight** (Property Insights), **shipped to production / beta in Nov 2025**, publicly corroborated by RPR's and NAR's own announcements (linkable as "as featured by NAR" [CONFIRM you're OK linking]).
