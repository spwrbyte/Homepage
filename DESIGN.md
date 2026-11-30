---
name: Reithof Wiesengrund
description: Family-run riding yard at the edge of Hamburg, presented as its own pasture on herbarium sheets and hanging seed tags.
colors:
  paper: "#f1f2ee"
  paper-raised: "#fafaf7"
  hay: "#e7dbbb"
  hay-deep: "#d6c493"
  knick: "#213829"
  knick-2: "#2b4734"
  knick-line: "#3d5c46"
  ink: "#36261b"
  ink-soft: "#5a4434"
  ink-faint: "#8a7563"
  rule-soft: "rgba(54, 38, 27, 0.14)"
  rule: "rgba(54, 38, 27, 0.24)"
  rule-strong: "rgba(54, 38, 27, 0.35)"
  field-border: "#8b7766"
  placeholder: "#6e5a4a"
  on-knick: "#f1efe4"
  on-knick-soft: "#c6d1bd"
  blue: "#2c4a9a"
  blue-hover: "#1f3878"
  blue-on-dark: "#a9bdf2"
  brass: "#b0893c"
  twine: "#cbb68a"
  focus-on-dark: "#f0d58c"
  error: "#9b2a1b"
  field-white: "#ffffff"
typography:
  display:
    fontFamily: "Besley, Rockwell, Georgia, serif"
    fontSize: "clamp(2.35rem, 1.6rem + 3.4vw, 4.4rem)"
    fontWeight: 650
    lineHeight: 1.02
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Besley, Rockwell, Georgia, serif"
    fontSize: "clamp(2rem, 1.5rem + 2.2vw, 3.25rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Besley, Rockwell, Georgia, serif"
    fontSize: "clamp(1.5rem, 1.3rem + 0.9vw, 2rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  title-small:
    fontFamily: "Besley, Rockwell, Georgia, serif"
    fontSize: "clamp(1.25rem, 1.15rem + 0.45vw, 1.5rem)"
    fontWeight: 600
    lineHeight: 1.3
  offer-lead:
    fontFamily: "Besley, Rockwell, Georgia, serif"
    fontSize: "clamp(1.5rem, 1.3rem + 0.9vw, 2rem)"
    fontWeight: 500
    lineHeight: 1.2
  lede:
    fontFamily: "Source Sans 3, Segoe UI, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.25rem, 1.15rem + 0.45vw, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Source Sans 3, Segoe UI, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.0625rem, 1.02rem + 0.22vw, 1.1875rem)"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Source Sans 3, Segoe UI, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(0.9rem, 0.87rem + 0.12vw, 0.98rem)"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "0.02em"
rounded:
  check: "3px"
  base: "4px"
  full: "50%"
spacing:
  2xs: "0.375rem"
  xs: "0.625rem"
  s: "1rem"
  m: "1.5rem"
  l: "clamp(2rem, 1.6rem + 1.8vw, 3rem)"
  xl: "clamp(3rem, 2.2rem + 3.5vw, 5.5rem)"
  2xl: "clamp(4.5rem, 3rem + 6vw, 8.5rem)"
  gutter: "clamp(1rem, 0.4rem + 2.8vw, 3rem)"
  content: "74rem"
  header-h: "4.25rem"
components:
  button-primary:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.field-white}"
    typography: "{typography.body}"
    rounded: "{rounded.base}"
    padding: "0.7rem 1.25rem"
    height: "3rem"
  button-primary-hover:
    backgroundColor: "{colors.blue-hover}"
    textColor: "{colors.field-white}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.blue}"
    rounded: "{rounded.base}"
    padding: "0.7rem 1.25rem"
    height: "3rem"
  button-ghost-hover:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.field-white}"
  button-on-dark:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.field-white}"
    rounded: "{rounded.base}"
    padding: "0.7rem 1.25rem"
    height: "3rem"
  chooser-option:
    backgroundColor: "transparent"
    textColor: "{colors.blue}"
    rounded: "{rounded.base}"
    padding: "0.6rem 0.85rem"
    height: "3.25rem"
  chooser-option-hover:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.field-white}"
  seed-tag:
    backgroundColor: "{colors.paper-raised}"
    textColor: "{colors.ink}"
    padding: "3.15rem clamp(1.25rem, 0.9rem + 1.6vw, 2.25rem) clamp(1.5rem, 1.2rem + 1.2vw, 2.25rem)"
  tag-band:
    textColor: "{colors.ink-soft}"
    typography: "{typography.label}"
    padding: "0.35rem 0"
  text-field:
    backgroundColor: "{colors.field-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.base}"
    padding: "0.65rem 0.8rem"
    height: "3rem"
  specimen-label:
    backgroundColor: "{colors.paper-raised}"
    textColor: "{colors.ink}"
    padding: "0.5rem 0.65rem 0.55rem"
  form-success-tag:
    backgroundColor: "{colors.hay}"
    textColor: "{colors.ink}"
  mounted-photo:
    backgroundColor: "{colors.paper-raised}"
    padding: "clamp(0.6rem, 0.4rem + 0.8vw, 1rem)"
---

# Design System: Reithof Wiesengrund

## Overview

**Creative North Star: "Saatgut-Etikett & Herbarbogen"**

The yard is shown as its own pasture. Its pages are cool herbarium paper and kraft/hay fields. Offers hang as certified-seed tags with a brass eyelet and twine, each closed by a printed lot row at its foot, and facts sit in ruled rows like the printed fields on a seed sack. Deep Knick green, the colour of the hedgerows, takes over whole regions: the offers band and the footer. Text is leather-brown ink. One cornflower blue, the colour of the certified-seed tag, marks every action and is used for nothing else. The mood is calm, well kept and North German: generous type, plenty of air, and nothing glossy.

Depth is physical rather than digital. Paper objects (tags, mounted photos, specimen sheets, the form sheet) lie on the paper ground and cast soft, warm shadows. Everything else stays flat and is held together by hairlines and ink rules. Drawn graphics (the map sketch, the tick marks, the step counters) use the discipline of a woodblock print: a keyline plus at most two flat fields. Section headings share one left axis on desktop, like a sightline down an avenue of poplars.

The client's confirmed anti-references are standard gradients, interchangeable SaaS layouts, emoji icons and cards-in-cards.

**Key Characteristics:**
- Herbarium paper ground, hay fields and Knick-green regions; leather-brown ink text.
- A single cornflower-blue accent, used only for actions, links and focus.
- Hanging seed tags (clipped corners, punched hole, brass eyelet, twine, nail) as the signature container.
- Ruled rows (a 2px ink top rule and 1px hairlines below) instead of boxes, for facts, prices, FAQ and contact lines.
- Besley slab-serif display over Source Sans 3 reading text, on a fluid clamp scale.
- One swing-in on load and a gentle settle on scroll; fully static when the user prefers reduced motion.

## Colors

Paper, hay and hedgerow green carry the surfaces. Leather-brown ink carries the text, and one blue carries the actions.

### Primary
- **Kornblumenblau / Certified-Seed Blue** (`blue`): every action. It fills primary buttons, outlines ghost buttons and chooser options, colours links and checked checkboxes, and draws the 3px focus outline and the text selection. White on it measures 8.2:1; on paper it measures 7.3:1.
- **Deep Cornflower** (`blue-hover`): the hover state of filled actions (white on it measures 11.1:1).
- **Pale Cornflower** (`blue-on-dark`): text links inside Knick-green regions (6.8:1 on Knick). Buttons on green stay full blue and are not switched to this tint.
- **Straw Focus** (`focus-on-dark`): the focus outline inside Knick-green regions only (8.8:1 on Knick). It is a focus signal, not a fill or text colour. On light tags and the form sheet inside green, focus returns to blue.

### Secondary
- **Knickgrün / Hedgerow Green** (`knick`): owns whole regions, namely the offers section, the hero ground behind the photo and the footer. It is never used as a button or chip colour.
- **Knick Mid** (`knick-2`): the hedgerow dot rows in the map sketch.
- **Knick Line** (`knick-line`): rules inside green regions, the tick-mark strokes and the placeholder portrait initials (7.1:1 on raised paper).
- **On-Knick Cream** (`on-knick`) and **On-Knick Sage** (`on-knick-soft`): primary text (11:1) and secondary text (8:1) on Knick green.

### Tertiary
- **Brass** (`brass`): eyelets and nail heads on tags and on the success tag. It is used only as material and never for text.
- **Twine** (`twine`): the 2px string a tag hangs from.

### Neutral
- **Herbarpapier / Herbarium Paper** (`paper`): the page ground, header and nav.
- **Mounted Sheet** (`paper-raised`): every raised paper object, including tags, photo mounts, specimen sheets and labels, the form sheet and portrait placeholders.
- **Heu / Kraft Hay** (`hay`): alternate section ground (gallery, FAQ), the map ground, tape strips and the success tag.
- **Deep Hay** (`hay-deep`): the image placeholder behind gallery frames.
- **Leather Ink** (`ink`): body text and headings (12.9:1 on paper, 10.5:1 on hay). It also draws the 2px top rules.
- **Soft Leather** (`ink-soft`): secondary text, ledes, captions and the tag band (8.1:1 on paper, 6.6:1 on hay).
- **Faint Leather** (`ink-faint`): dashed dividers and decoration only. At 3.9:1 it is not suitable for text.
- **Rules** (`rule-soft`, `rule`, `rule-strong`): header and nav hairlines, then table, list and FAQ lines, then frames.
- **Field Border** (`field-border`): input and checkbox strokes (4.3:1 on white, which passes the 3:1 non-text requirement).
- **Placeholder** (`placeholder`): input placeholders (6.5:1 on white).
- **Field White** (`field-white`): input fill and the text on blue. Pure white appears only here.
- **Error Red** (`error`): field errors, invalid borders and the error banner (7.3:1 on raised paper).

### Named Rules
**The One Blue Rule.** Cornflower blue means "you can act here". Buttons, links, chooser options, checked boxes and focus all use it. Nothing decorative, informational or structural may be blue.

**The Hedgerow Owns Regions Rule.** Knick green is a territory and not an accent. It fills a whole section band edge to edge, or it is absent. Light tags hung inside green keep their own paper colour and the normal blue.

## Typography

**Display Font:** Besley (with Rockwell, Georgia, serif), self-hosted variable 400–900, roman and italic.
**Body Font:** Source Sans 3 (with Segoe UI, Helvetica Neue, Arial, sans-serif), self-hosted variable 200–900.

**Character:** Besley is a Clarendon, the face of sack stamps and seed-tag lettering, sturdy and a little old-fashioned. Source Sans 3 is quiet and very legible for long reading by older relatives on a phone.

### Hierarchy
- **Display** (650, step-4 clamp 2.35→4.4rem, 1.02, −0.025em): the hero H1 on the tag and the legal page H1. On desktop the hero tag caps it at clamp(2.5rem, 1.1rem + 2.5vw, 3.6rem), and on phones below 40em at clamp(1.95rem, …, 2.4rem).
- **Headline** (600, step-3 clamp 2→3.25rem, 1.1, −0.015em): section H2s and the offer-tag H3, which is the plain service name ("Einstellplätze", "Reitunterricht").
- **Offer Lead** (Besley italic 500, step-2 clamp 1.5→2rem, 1.2, `ink`): the one-line promise directly under an offer-tag heading ("Ein Zuhause für Ihr Pferd."). It is used only there.
- **Title** (600, step-2 clamp 1.5→2rem): sub-section H3s (herbarium, contact, directions) and the extras H4s.
- **Title Small** (600, step-1 clamp 1.25→1.5rem, Besley): FAQ summaries, fact values, team names, the chooser legend and prices in the extras.
- **Lede** (400, step-1, 1.45–1.5, Source Sans): section intros and the "for whom" line on offers, in `ink-soft`, at about 34–44ch.
- **Body** (400, step-0 clamp 1.0625→1.1875rem, 1.6): running text, with a maximum of 38–46rem per text column and 68ch on legal pages.
- **Label** (700, step--1 clamp 0.9→0.98rem, +0.02em, sentence case): price-table captions, offer sub-heads and footer column heads. The tag's lot row uses the same size at 600.

Price and number cells use Besley 700 with `tabular-nums`. Captions under mounted photos use Besley italic at step--1.

### Named Rules
**The Stamp And Read Rule.** Besley stamps (headings, numbers, prices, names), and Source Sans reads (everything else). Labels stay in sentence case at small size. The system has no all-caps tracking.

**The Shared Axis Rule.** Every section head sits flush on one left axis (the content edge of the 74rem column) and is never centred. The text column is capped at 44rem.

## Layout

A single 74rem content column with a fluid gutter (clamp 1→3rem). Sections are stacked bands with `2xl` vertical padding (4.5→8.5rem). The bands alternate paper, hay and Knick green, which gives the rhythm. There are no boxes around sections. Section head to content is `xl`.

- **Hero:** on desktop (from 60em) the photo is full-bleed, and the tag hangs from the header on a twine string in the left third, at min(35rem, 46%) wide. On mobile the photo is cropped short (12–17rem below 40em) and the tag overlaps it from below like a bottom sheet.
- **Offers:** a 12-column grid from 52em. A 7-column sticky photo sits next to a 6-column tag that overlaps by one column, and the sides alternate by row. On mobile the tag overlaps the photo by 1.25rem.
- **About:** text and a rotated mounted photo (1.2deg) from 52em. The herbarium runs 4-up with a staggered offset on even items, and 2-up on mobile.
- **Gallery:** a 6-column mosaic with fixed aspect frames (16:8.4, 4:3 and tall) on desktop, and 2 columns on mobile.
- **Extras (Ponyreiten & Ferienkurse, on green):** from 52em a full-width 16:7 photo band comes first, then the heading and intro on the left and two ruled items (2px cream top rule) on the right, with the on-dark button below them. On mobile everything stacks under a 3:2 photo.
- **Team:** every person has a compact 7.5rem taped monogram mount. Below 64em the mount sits beside the text, in one column (capped at 40rem from 40em). From 64em there are three columns with the mount above the text.
- **FAQ and Contact:** two columns from 60em. The FAQ head is sticky.
- **Breakpoints:** 24em (single-column chooser), 26em (compact brand), 40em, 44em, 52em, 60em and 64em (desktop nav, three-column team).
- Touch targets are at least 44px everywhere, and buttons are 3rem tall.

## Elevation & Depth

The system is flat by default, with physical shadows for paper objects. The ground, sections, tables, lists and FAQ have no shadow and are separated by ink rules and colour bands. Only objects that are physically paper lying on or hanging over the page get a shadow. Shadows are warm brown (rgba 33,24,14) and never grey or black.

### Shadow Vocabulary
- **Hanging tag** (`filter: drop-shadow(0 14px 22px rgba(33,24,14,.22)) drop-shadow(0 2px 3px rgba(33,24,14,.18))`): seed tags. The filter follows the clipped silhouette.
- **Form sheet** (`box-shadow: 0 14px 30px rgba(33,24,14,.12), 0 1px 2px rgba(33,24,14,.12)`): the contact form sheet.
- **Mounted photo** (`box-shadow: 0 10px 24px rgba(33,24,14,.14), 0 1px 2px rgba(33,24,14,.14)`): taped photos.
- **Portrait / specimen** (`0 8px 20px rgba(33,24,14,.12)` / `0 6px 16px rgba(33,24,14,.1)`): placeholder portraits and herbarium sheets.
- **Mobile nav drop** (`0 18px 30px rgba(33,24,14,.12)`): the open mobile menu.

### Named Rules
**The Paper-Only Shadow Rule.** A shadow means "this is a separate piece of paper". Buttons, fields, rows and sections never cast one.

## Shapes

The corners are near-square: 4px on buttons, fields and chooser options, and 3px on checkboxes. Paper objects have square corners. The seed tag's silhouette is the one distinctive shape: corners cut at 45° (1.6rem cut) and a punched hole at the top centre (a 0.5rem mask) ringed by a 0.3rem brass eyelet. The success tag repeats the silhouette at 1.25rem. Rules carry the structure: a 2px ink rule opens every ruled list (facts, prices, FAQ, contact lines, legal TOC), and 1px `rule` hairlines separate its rows. Dashed `ink-faint` lines mark soft divisions (the phone line on the hero tag, step connectors, the specimen share and the portrait inner frame). Circles appear only as eyelets, nails and step counters.

## Components

### Buttons
Buttons are solid and plain, like a blue stamp on a seed tag.
- **Shape:** gently squared (4px), at least 3rem tall, padded 0.7rem 1.25rem, Source Sans 600 at step-0 with an optional trailing arrow icon and 0.55rem gap.
- **Primary:** blue fill with a 2px blue border and white text. Hover darkens to `blue-hover`. Transitions take 0.2s on `ease-out`.
- **Ghost:** transparent with a 2px blue border and blue text. Hover fills blue with white text. It is used for secondary actions ("Weitere Nachricht schreiben", "In Google Maps öffnen").
- **On dark:** used on Knick green. The button stays blue, with a 2px paper-coloured border as a paper edge. Hover goes to `blue-hover` with a white border.
- **Focus:** a 3px blue outline at a 3px offset. Inside `.on-dark` regions it switches to straw (`focus-on-dark`), and on light tags or the form sheet inside green it returns to blue.
- **Disabled/pending:** 60% opacity and a progress cursor.

### Chooser ("Ich suche …")
A fieldset legend in Besley at step-1 sits over a 2×2 grid (1 column below 24em) of outline options. Each option has a 2px blue border, 4px radius, a minimum height of 3.25rem, blue text at 650 and a trailing arrow. Hover fills blue with white text and nudges the arrow 3px to the right. Choosing an option preselects the Anliegen in the contact form.

### Inputs / Fields
- **Style:** white fill, a 1.5px `field-border` stroke and 4px radius, at least 3rem tall, with text at max(1rem, step-0) so iOS does not zoom. Labels are 650 above the field, and the "optional" marker is 400 in `ink-soft`. The select uses a drawn ink chevron, and the textarea has a 9rem minimum height.
- **Hover:** the border darkens to `ink`.
- **Focus:** a 3px blue outline at a 1px offset and a blue border.
- **Error:** an `error` border plus a 1px error ring. The message below is in error red at 600, step--1, with a leading icon. A form-level banner has a 2px error border and an icon.
- **Checkbox:** a custom 1.6rem square (3px radius). When checked it fills blue with a white check stroke.
- **Field note:** a short hint under the Anliegen select that confirms a preselected topic, in `ink` at step--1 and 600. It is information, so it is never blue.

### Seed Tag (signature)
A raised-paper card with corners clipped at 45°, a punched hole and a brass eyelet, hanging under the tag drop-shadow. On the hero it hangs from the header on a 5rem twine string (desktop). On offers it hangs from a brass nail head (0.75rem) on a 3.4rem string. An offer tag reads top to bottom: the service name as a Besley H3 (headline), the italic Besley **offer lead**, the "for whom" lede, the body (ticks, price table, steps), the CTA and finally the **lot row** at the foot. The hero tag has no band; it opens directly with the H1, then the lede, the chooser and the phone line. The tag is the one container in the system. Nothing else is boxed inside it except ruled tables and lists.

### Tag Band (lot row)
The printed maker's line of a seed tag, set at the foot of the tag after the CTA (`l` space above it). It has a 2px ink rule above and a 1px ink rule below, with two pieces of text justified apart at step--1 in 600 `ink-soft`. The left text is "Reithof Wiesengrund · Nr. n" and the right is a detail (number of places, age, format) in tabular numbers.

**The Lot Row Rule.** The tag band is a foot line, like the lot number printed at the bottom of a seed tag. It never sits above a heading, never opens a tag and is never used as an eyebrow, kicker or section label. A tag opens with its heading.

### Price Table and Facts
These are ruled tables with no boxes. The first row carries a 2px ink top rule and each row has a 1px `rule` bottom. The left cell is the item (600) with an optional small `ink-soft` note, and the right cell is the price, right-aligned in Besley 700 with tabular numbers. The caption uses the label style. The about facts use the same rule logic in a two-column `dl`.

### Ticks List
A list without bullets. Each item has a drawn check mark (a 2px L-stroke in `knick-line`, rotated −45°) and 1.6rem of left padding.

### Steps
An ordered process. Each step has a Besley 700 numeral in a 1.85rem circle with a 1.5px ink stroke. A dashed `ink-faint` connector runs between counters.

### Mounted Photo
A photo on a raised-paper mount (padding 0.6→1rem) with the mounted-photo shadow and two translucent hay tape strips (4.5×1.35rem, rotated −4° and 5°) at the top corners. The photo keeps its natural height inside the mount (`height: auto`), so it is never cropped. The caption below is in Besley italic. On desktop it may sit rotated by about 1°.

**Monogram mount (team):** a compact 7.5rem, 4:5 raised-paper mount at every width, with the portrait shadow, one centred hay tape strip (3×1rem, −3°), a dashed `ink-faint` inner frame (0.4rem inset), the initials in Besley at 2.4rem in `knick-line` and a small placeholder note. It stands in for a real photo until one exists.

### Herbarium Specimen + Label
A raised sheet (aspect 5:7.4, 0.75rem padding, light shadow) holding a botanical plate with `mix-blend-mode: multiply` so the plate prints into the paper. Under it is a label with a 1px ink border, the name in Besley 600, the Latin name in italic `ink-soft` and a dashed-ruled share line in tabular numbers.

### FAQ (details)
A ruled list with a 2px ink top rule and 1px `rule` between items. Each summary is in Besley at step-1, at least 3.5rem tall, with a plus icon that rotates 45° when open. Hover turns the summary text blue. Answers are capped at 44rem.

### Form Success Tag
After sending, the confirmation appears as a hay-coloured seed tag (1.25rem clipped corners and a brass eyelet ring on raised paper) with a Besley heading in Knick green.

### Navigation
A sticky paper header (4.25rem) with a hairline below and the brand mark plus Besley name. On desktop (from 64em) the links are 600 ink text, and the hover or current-section state is a 2px underline drawn from the left (0.3s). The last item is a primary button. On mobile a bordered "Menü" toggle opens a full-width paper panel of ruled rows with the drop shadow. Without JS the list renders inline.

### Map Sketch
An inline SVG location sketch with no embedded map service. It has a hay ground, two flat field greens and hedgerows drawn as dotted Knick rows. Roads are drawn as an ink keyline around a raised-paper fill, and buildings as paper with a 2px ink keyline. The yard marker is a tiny blue seed tag. Labels are in Source Sans with a paper halo (paint-order stroke). It sits in a frame with a 1px `rule-strong` border.

### Motion
- **Swing-in:** the hero tag swings in once on load (1.6s `cubic-bezier(0.16,1,0.3,1)`, 0.15s delay, −5° → 1.6° → −0.5° → 0.4°).
- **Settle:** offer tags start askew (±2.2°, alternating) and settle to ±1.2° over 1.1s when scrolled into view (IntersectionObserver). On hover or focus-within they straighten to 0° (0.5s). This happens on screens from 52em only. On phones, tags hang level.
- **Micro:** colour transitions take 0.2s, the nav underline 0.3s, the FAQ icon rotation 0.3s and the chooser arrow nudge 0.25s.
- **Reduced motion:** all swinging, settling and smooth scrolling are gated behind `prefers-reduced-motion: no-preference`. With reduced motion the tags are static and marked settled.

## Do's and Don'ts

### Do:
- **Do** use cornflower blue for every action (buttons, links, chooser options, checked boxes and focus) and only for actions.
- **Do** let Knick green fill a whole section band or the footer, and use `on-knick` and `on-knick-soft` text and `blue-on-dark` links on it.
- **Do** keep buttons on green full blue, with a paper-coloured border (the on-dark variant).
- **Do** structure facts, prices, FAQ and contact lines as ruled rows: a 2px ink rule on top and 1px hairlines between.
- **Do** draw graphics (maps, marks, counters) as a keyline plus at most two flat fields.
- **Do** put every section heading on the shared left axis of the 74rem column, never centred.
- **Do** give shadows only to paper objects (tags, mounts, sheets, the form), in warm brown.
- **Do** gate every swing and settle behind `prefers-reduced-motion: no-preference`, and keep tags straight on phones.
- **Do** open every tag with its heading. On offer tags that is the service name, followed by the italic Besley offer lead, and the lot row closes the tag at its foot.
- **Do** keep touch targets at 44px or more and field text at 1rem or more.

### Don't:
- **Don't** use gradients, emoji icons or interchangeable SaaS layouts (the client's anti-references).
- **Don't** nest cards in cards. The seed tag is the one container, and inside it only ruled tables and lists are allowed.
- **Don't** use blue for decoration, status, informational text or illustration fills (the map's yard tag marks the destination you act on).
- **Don't** use Knick green as an accent chip, button or small fill on a light ground.
- **Don't** use `ink-faint` for text. It is for dashed dividers only.
- **Don't** add a second accent colour. Brass and twine are tag materials, not UI colours.
- **Don't** put the tag band above any heading. It is the lot row at the foot of a tag, never an eyebrow, kicker or section label.
- **Don't** add shadows to buttons, fields, rows or section bands.
