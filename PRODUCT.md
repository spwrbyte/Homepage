# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML, CSS and a little vanilla JS. No framework, no build step; must run by opening `index.html` directly or via a local static server. Fonts and images self-hosted (no CDN calls). No trackers, no cookies.

## Users

- Horse owners looking for a livery/boarding place (Einstellplatz) near Hamburg, comparing facilities and prices.
- Parents looking for riding lessons or pony time for their children.
- Adult beginners who want to start riding and are unsure whether they are "too old" or too inexperienced.
- People (or their relatives/carers) looking for therapeutic riding; they need trust, calm and clear information before making first contact.

The immediate audience of this demo is the owner of a real horse farm who is evaluating what a site for her yard could look like.

## Product Purpose

An information-only website for a family-run riding yard on the edge of Hamburg (Rahlstedt). It explains the offers (livery, lessons, therapeutic riding, pony rides/holiday courses), shows the facility and the people, answers common questions and makes first contact easy (form, phone, e-mail). No booking, login or shop. Success: a visitor knows whether the yard fits them and gets in touch.

## Positioning

Family-run yard at the city edge – fields, Knicks (hedgerows) and pastures, reachable from Hamburg – rather than a luxury sport facility. Personal, calm, well kept.

## Operating Context

- Demo for a real person; all yard data is fictional and must be clearly recognisable as placeholders (address, phone, e-mail, people, legal data).
- Legal pages (Impressum per § 5 DDG, Datenschutzerklärung) are structurally correct templates, marked "Demo – fiktive Angaben, keine Rechtsberatung".
- Contact form runs in demo mode (no sending), with send logic encapsulated for a later real service (Formspree or own backend).
- Map: no embedded Google Maps (GDPR); static map graphic plus external link.

## Capabilities and Constraints

- One-pager with anchor navigation: Hero → Über den Hof → Angebote → Anlage (Galerie) → Team → FAQ → Kontakt & Anfahrt; separate Impressum and Datenschutz pages; shared footer.
- Prices shown as "ab …" or "auf Anfrage"; all prices are plausible placeholders.
- Responsive 360 px – 1920 px, including tablet portrait/landscape.
- German copy, consistent "Sie" address.

## Brand Commitments

- Name: fictional yard with North German character (working name "Reithof Wiesengrund" or better).
- Voice: warm, nature-connected, calm, trustworthy, well kept; upscale but not aloof – "familiär geführter Hof".
- Therapeutic riding copy: empathetic, mentions qualified staff and first-consultation process, makes no healing promises.
- Explicit anti-references from the client: standard gradients, interchangeable SaaS layouts, emoji icons, cards-in-cards.

## Evidence on Hand

None real. No testimonials, awards, certifications, customer counts or reviews exist; do not fabricate them. Imagery is licence-free stock or placeholders, credited in CREDITS.md.

## Product Principles

1. Trust before persuasion – especially for therapy and parents: facts, process and people over slogans.
2. Answer the comparison questions (what, for whom, how much, when) on the page, without a phone call.
3. Make first contact effortless on a phone in a stable aisle.
4. Placeholders must be obviously placeholders.

## Accessibility & Inclusion

WCAG 2.2 AA: contrast, visible focus, skip link, labels on all fields, touch targets ≥ 44 px, `prefers-reduced-motion` respected. Therapy audience may include people with disabilities and older relatives – generous type size and clear language.
