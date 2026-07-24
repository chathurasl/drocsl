# Daihatsu Rocky Owners Sri Lanka — Landing Page Design Spec

## 1. Project Summary

A single-page website for the Daihatsu Rocky Owners Community in Sri Lanka. Purpose: build
community presence and funnel visitors to two actions —

1. **Join the club** → Google Form registration link
2. **Join the WhatsApp group** → WhatsApp group invite URL

This is v1 — a landing page only. No backend, no auth, no CMS. Static HTML/CSS/JS,
deployable anywhere (Vercel/Netlify/S3/GitHub Pages).

**Placeholders to fill before build:**
- `{{GOOGLE_FORM_URL}}` — registration form link
- `{{WHATSAPP_GROUP_URL}}` — WhatsApp group invite link
- `{{CLUB_INSTAGRAM_URL}}` / other socials (optional, footer only)
- Owner gallery photos (see Section 6)

---

## 2. Creative Direction

**Vibe: Bold Motorsport / Club Energy**

Think rally-team livery and enthusiast car-club branding — not a dealership brochure and
not a soft lifestyle site. The page should feel like it belongs to a driver's club, not a
manufacturer. Reference cues from the Rocky itself: boxy, upright stance, chunky wheel
arches, skid-plate and clamp-bolt details on the grille — these translate into sharp-edged
UI blocks, bracket/corner accents, and industrial mono type rather than rounded, soft
lifestyle shapes.

Mood keywords: **confident, mechanical, tight-knit, unapologetically red.**

Avoid: soft pastel gradients, rounded bubbly cards, generic "car blog" stock-photo feel,
anything that reads like an official Daihatsu marketing page (this is an independent
owners' community, not a dealer site — don't imply official endorsement).

---

## 3. Color System

**Primary direction: Daihatsu Red + Charcoal/Black**

| Token | Hex | Usage |
|---|---|---|
| `--color-red` | `#D4241C` | Primary brand red — CTAs, accent bars, active states |
| `--color-red-dark` | `#9E1810` | Hover/pressed state, shadows on red elements |
| `--color-black` | `#0D0D0F` | Primary background (hero, footer) |
| `--color-charcoal` | `#1A1A1D` | Secondary surface (cards, section backgrounds) |
| `--color-charcoal-light` | `#26262A` | Elevated surface / card hover |
| `--color-off-white` | `#F2F1ED` | Primary text on dark, light-section background |
| `--color-steel` | `#8A8D91` | Muted/secondary text, borders, dividers |
| `--color-warning-yellow` | `#F2B705` | Sparing use only — small accent details (bolt/hazard motif), never for large fills |

Notes for the design/build agent:
- This is a **predominantly dark UI** (charcoal/black base) with red as a hard accent — not a
  50/50 split. Red should read like a racing stripe, not a background color.
- Do not soften red into a pink/coral tint. Keep it saturated and slightly warm, close to
  the token above.
- Yellow is a hazard/detail accent only (e.g. a small "est. [year]" badge, a divider notch) —
  never a button or headline color.

---

## 4. Typography

- **Display / Headlines:** A condensed, bold grotesque — e.g. **Big Shoulders Display** or
  **Archivo Black** (bold weight only, all-caps for hero headline and section titles).
  This should feel stamped/branded, like livery lettering.
- **Body text:** **Inter** — regular/medium weights, sentence case, generous line-height
  (1.5–1.6) for readability against dark backgrounds.
- **Labels / metadata / form hints:** **IBM Plex Mono** — used for small tags like member
  counts, dates, form field labels, or a "REG. NO. ___" style detail. This is the
  mechanical/technical accent typeface.

Type scale (desktop, adjust proportionally for mobile):
- Hero H1: 64–80px, condensed bold, all-caps, tight letter-spacing (-0.01em)
- Section H2: 36–44px, condensed bold, all-caps
- Body: 16–18px, Inter regular
- Mono labels/tags: 12–13px, uppercase, letter-spacing +0.05em

---

## 5. Layout & Sections (in order)

### 5.1 Sticky Header (minimal)
- Left: wordmark/logo lockup — "ROCKY OWNERS · SRI LANKA" in condensed bold, small red
  accent bar or icon mark (not the Daihatsu logo — this is an independent community mark)
- Right: single button — "Join WhatsApp" (secondary style) — keeps the primary CTA (Google
  Form) inside the hero, header stays uncluttered
- Transparent over hero, solidifies to `--color-black` with a subtle bottom border on scroll

### 5.2 Hero
- Full-bleed dark background (`--color-black`), large condensed headline, e.g.
  "OWN A ROCKY? YOU'RE ALREADY ONE OF US." (copy is placeholder — final copy TBD by client)
- Subheadline in Inter, steel/off-white, one sentence describing the community
  (e.g. meetups, service tips, owner network across Sri Lanka)
- **Two CTAs side by side:**
  - Primary (solid red, filled): "Register Now" → `{{GOOGLE_FORM_URL}}`
  - Secondary (outlined, white/steel border): "Join WhatsApp Group" → `{{WHATSAPP_GROUP_URL}}`
- Background treatment: large, moody, cropped photo of a Rocky (three-quarter angle,
  dark/dramatic lighting) with a dark gradient overlay (black → transparent) so text stays
  legible. If no real photo is licensed for use, use an abstract graphic treatment instead
  (angular red accent shapes suggesting a skid plate / grille silhouette) rather than a
  low-quality stock photo.
- Small mono-type tag near hero bottom: e.g. "SRI LANKA · EST. 2024" style badge

### 5.3 About the Club
- Two-column layout (desktop): short mission copy on the left (2–3 short paragraphs or a
  few bullet-style stat lines), a supporting image or graphic accent on the right
- Suggested content beats (placeholder copy, client to finalize):
  - Who this is for (Rocky owners across Sri Lanka)
  - What the community does (meetups, WhatsApp support group, shared owner knowledge)
  - Tone: informal, peer-to-peer, not corporate
- Optional small stat row in mono type: e.g. "MEMBERS: 120+" / "MEETUPS: MONTHLY" — only
  include real numbers once available; omit this row in v1 if no data yet rather than
  faking numbers

### 5.4 Owner Gallery
- Grid of owner-submitted photos (Rocky vehicles, meetup shots) — masonry or fixed 3–4
  column grid on desktop, 2 column on mobile
- Each image: subtle hover state (slight zoom + red corner-bracket accent on hover,
  reinforcing the motorsport corner-marker motif)
- Section intro line: short heading like "SPOTTED IN THE WILD" or "OWNERS' RIDES" (mono
  or condensed bold, client to confirm final copy)
- v1 note: since photos may not exist yet, build this section to gracefully support a
  small number of images (e.g. 6–8) without looking sparse — consider a 2-row grid rather
  than a long scroll if photo count is low at launch

### 5.5 Join CTA (repeat, mid/lower page)
- A focused, full-width band (charcoal background, red top/bottom border or divider bar)
  repeating both CTAs — useful since visitors may not scroll all the way from hero to footer
- Short reinforcing line, e.g. "TWO STEPS TO JOIN THE CREW" with the two buttons

### 5.6 Footer
- Minimal: wordmark, one line disclaimer — **"Independent owners' community — not affiliated
  with Daihatsu Motor Co."** (important: include this, since the club is unofficial)
- Social links if available (Instagram/Facebook) as small icon row
- WhatsApp + Google Form links repeated as small text links
- Copyright line, small mono type

---

## 6. Imagery Guidelines

- Prefer real photos of actual member Rockys (once available) over stock or AI-generated
  car imagery — authenticity matters for a community site
- Until real photos exist, use restrained graphic/abstract treatments (angular shapes, grille
  linework icon, corner brackets) rather than generic stock SUV photos, to avoid a bland
  "template" feel
- Do not use official Daihatsu marketing photography or logo assets — this avoids implying
  official brand endorsement of an independent fan community
- Any vehicle photography should favor dramatic, slightly moody lighting (dusk/overcast)
  consistent with the dark UI, rather than bright daylight catalogue-style shots

---

## 7. Interaction & Motion

- Keep motion minimal and mechanical, not bouncy: sharp ease-out transitions (150–200ms),
  no springy/elastic easing
- Buttons: solid fill shifts to `--color-red-dark` on hover, small 2px upward translate
- Gallery images: hover reveals a thin red corner-bracket frame (top-left + bottom-right
  corners only, like a viewfinder/targeting reticle) — reinforces motorsport theme
  cheaply without needing new imagery
- Scroll-based reveal (fade + slight upward translate, 20px) acceptable for section
  entrances, kept subtle

---

## 8. Responsive Behavior

- Mobile-first build; primary breakpoint at 768px (tablet+) and 1024px (desktop)
- Hero CTAs stack full-width on mobile (Register Now above Join WhatsApp)
- Gallery grid: 1 column (mobile) → 2 column (tablet) → 3–4 column (desktop)
- Sticky header collapses to just wordmark + hamburger-free single WhatsApp icon button
  on mobile (keep it to one header action on small screens)

---

## 9. Tech Notes for Build Agent

- Stack: **vanilla HTML/CSS/JS**, single page, no framework/build step needed — this keeps
  it trivially deployable and easy to hand off
- Load Google Fonts: Big Shoulders Display (or Archivo Black), Inter, IBM Plex Mono
- All CTA buttons/links point directly to `{{GOOGLE_FORM_URL}}` and `{{WHATSAPP_GROUP_URL}}`
  — use `target="_blank" rel="noopener"` on both
- No form embedding in-page for v1 — link out to the Google Form directly (simpler, avoids
  iframe styling fights); can revisit embedding in a v2 if desired
- Keep total page weight light — this is a landing page, should load fast on mobile data
  in Sri Lanka (compress any hero imagery aggressively, lazy-load gallery images)

---

## 10. Open Items (confirm before final build)

1. Final hero headline / subheadline copy (placeholder above — needs client sign-off)
2. Whether real member/vehicle photos are available for the gallery at launch, or if v1
   should ship with a graphic placeholder treatment instead
3. Whether any member/meetup stats (count, founding date) are real and launch-ready, or
   should be omitted until available
4. Social links to include in footer (Instagram/Facebook handles, if any)
