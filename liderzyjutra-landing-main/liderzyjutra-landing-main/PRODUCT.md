# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two primary audiences of roughly equal weight, each with its own conversion:

- **School decision-makers** — teachers and principals in Polish primary schools (grades 7–8) and secondary schools (licea, technika). Their job is booking a free 40-minute on-site workshop that fits a real lesson slot. They evaluate on behalf of an institution, often need to justify the choice internally, and are constrained by the school timetable.
- **Students** — grades 7–8 and secondary-school students, acting on their own. Their job is signing up for the free LMS platform, earning certificates, and joining the Discord community. Schools are one channel that reaches them, but they also arrive directly.

A third supporting audience: **parents**, who come for the mental-health and digital-parenting support zone and the Calmsie access code. Parents are a support layer around the two primary conversions, not a conversion of their own.

Content is served in Polish (default), English, and Ukrainian — the Ukrainian locale is a first-class audience, not a courtesy translation.

## Product Purpose

Liderzy Jutra is a nationwide (ogólnopolski) educational project in Poland that equips school students for the AI era by pairing hard digital skills (AI literacy, prompt engineering, Vibe Coding) with soft skills (self-confidence, critical thinking, public speaking, business innovation).

It reaches students three ways: free on-site workshops delivered in schools, a free LMS e-learning platform with video courses and certificates, and a Discord community for nationwide peer collaboration and mentoring.

Stated mission: to become the largest educational project in Poland for grades 7–8 and secondary schools.

Success means schools booking workshops and students registering on the platform and joining the community.

## Positioning

**Youth-led — students teaching students.** The city leaders listed on the site are themselves young people, trained to deliver the workshops. Peer-to-peer delivery is the mechanism, not an implementation detail: the person at the front of the room is close in age to the audience, which is what a conventional adult-run edtech vendor or teacher-training program cannot truthfully copy.

The workshops are free and come to the school, rather than requiring the school to send students anywhere or allocate budget.

## Operating Context

- **Workshops** are on-site, 40 minutes long — deliberately sized to a single Polish lesson period — and delivered by trained young leaders who travel to the school.
- **Workshop catalog** (5 offerings, see `src/i18n/ui.ts`):
  - *AI Quest — Understanding AI* (grades 7–8), based on AI Quest educational materials
  - *Vibe Coding — building apps and websites with AI* (secondary)
  - *The Art of Public Speaking & Self-Confidence* (secondary)
  - *Critical Thinking and Fact Analysis* (secondary)
  - *Business Innovation* (secondary)
- **City leader network**: Trójmiasto, Warszawa, Bielsko-Biała, Kraków, Łódź have named leaders; Poznań and Wrocław are open and recruiting. Recruiting new city leaders is itself a live call to action.
- **Conferences** hosted at universities. Confirmed: University of Bielsko-Biała, 16 September, 9:00, with a published agenda. Announced without dates: Gdańsk (University of Gdańsk) and Warsaw (University of Warsaw).
- **Partnerships**: Calmsie (mental-health content partner; supplies a promo code for 3 months of free Subscription Plus access for parents). AI Quest supplies materials for the grades 7–8 workshop.
- **Channels**: Discord community, YouTube, Facebook, LinkedIn, email `liderzyjutra@gmail.com`, phone `+48 668 057 068` (see `src/config.ts`).

## Capabilities and Constraints

- **Stack**: Astro 7 with Tailwind CSS v4 (via `@tailwindcss/vite`), Bun, Node ≥ 22.12. Static output, no server runtime.
- **i18n**: Astro's built-in i18n. `pl` is the default locale and is unprefixed; `en` and `ua` (html lang `uk`) are prefixed. All copy lives in one typed dictionary at `src/i18n/ui.ts`, with `pl` as the source of truth and `en`/`ua` typed against it — every copy change must land in all three languages.
- **Forms** post to Web3Forms (no backend). Three forms exist: workshop booking, parent activation-code request, and general contact.
- **Theming**: light/dark plus a runtime "chameleon" accent picker with five palettes (emerald, cyan, violet, amber, pink) driven by `--accent*` CSS custom properties in `src/styles/global.css`. Any new UI must resolve color through these tokens rather than hard-coding a hue, or it will break the picker.

**Explicitly undecided / not yet real:**

- The **LMS platform URL** is a `TODO` placeholder (`LINKS.lms = '#'`). Whether the platform is live is not established.
- The **Web3Forms access key** is a placeholder (`YOUR_WEB3FORMS_ACCESS_KEY`); no form submission currently reaches anyone.
- **Conference speakers** are unannounced for every event, including Bielsko-Biała.
- **Dates** for the Gdańsk and Warsaw conferences do not exist yet.
- No legal entity, funding model, or organizational backing has been established for the record.

## Brand Commitments

- **Name**: Liderzy Jutra (used untranslated in all three locales).
- **The chameleon is the brand.** The chameleon mascot and the color-shifting idea it stands for are binding identity that future work must preserve. The current artwork is a stock SVG (svgrepo.com/show/500089) inlined at `src/components/Chameleon.astro`, wired so its body fill resolves through `--accent` and recolors live with the accent picker; the line art and branch stay warm and neutral via `--ch-*`. The chameleon changing color with the palette is the identity made literal — preserve that behavior, not merely the silhouette.
- **Voice**: direct second-person address, audience-segmented ("Dla Szkoły", "Dla Ucznia", "Dla Rodziców"). Aspirational without hype.

## Evidence on Hand

**Nothing yet — the project is new.** Confirmed absent as of 2026-08-15:

- No photographs of past workshops, events, students, or leaders.
- No partner logo files or confirmed permission to display Calmsie, AI Quest, or university marks.
- No citable numbers — no counts of schools reached, students trained, workshops delivered, or community members.
- No testimonials or quotes from schools, students, or parents.

Future work must not fabricate any of these. No invented statistics, no stock-photo "students in a classroom" presented as the project's own, no placeholder testimonials, no partner logo walls. Where proof would normally go, the design must earn trust another way — through the specificity of the real offer (named workshops, the 40-minute constraint, the named cities and leaders, the dated Bielsko-Biała agenda) rather than through borrowed credibility.

Real content that does exist: the full trilingual copy deck, the five-workshop catalog, the seven-city leader map with real first names, the Bielsko-Biała agenda, and the contact channels above.

## Product Principles

1. **Two funnels, one page.** School booking and student signup are equal-weight conversions. Neither may be buried to serve the other, and a visitor must be able to self-identify within seconds of arriving.
2. **Peer-led is the differentiator.** The fact that young people teach young people is the strongest true claim available. It should be visible, not buried in an about paragraph.
3. **Specificity substitutes for proof.** With no photos, numbers, or testimonials, credibility comes from concrete real detail — 40 minutes, named workshops, named cities, a dated agenda. Never fill the proof gap with invention.
4. **Trilingual by construction.** Polish is the source of truth; English and Ukrainian are equals. No copy ships in one language only, and layouts must survive Ukrainian and English text expansion.
5. **The chameleon adapts, the substance doesn't.** Color and theme are user-controlled and must stay so; every surface must read correctly across five accents, light and dark.

## Accessibility & Inclusion

- Audience includes minors from age ~13; language, reading level, and any consent-bearing form must suit that.
- Ukrainian localization serves Ukrainian-speaking students in Polish schools — treat it as a real usage path, not an afterthought.
- The incumbent implementation already respects `prefers-reduced-motion` and uses visible focus outlines; preserve both. No product-specific conformance standard has been established beyond that.
