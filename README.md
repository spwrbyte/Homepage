# Reithof Wiesengrund – Demo-Website

Demo-Homepage für einen **fiktiven**, familiär geführten Reithof in Hamburg-Rahlstedt.
Reine Infoseite: kein Buchungssystem, kein Login, kein Shop. Statisches HTML, CSS und
etwas Vanilla-JavaScript – ohne Framework und ohne Build-Schritt.

> Alle Namen, Adressen, Telefonnummern, Preise und rechtlichen Angaben sind Platzhalter.
> Impressum und Datenschutzerklärung sind strukturell plausible Vorlagen, **keine Rechtsberatung**.

---

## Projektstruktur

```
Homepage Pferdehof/
├── index.html            Startseite (One-Pager mit Ankernavigation)
├── impressum.html        Impressum (§ 5 DDG, § 18 Abs. 2 MStV)
├── datenschutz.html      Datenschutzerklärung
├── css/
│   └── styles.css        Alle Styles; Farben, Schriften, Abstände oben in :root
├── js/
│   ├── main.js           Menü, Vorauswahl im Formular, Etikett-Animation, Validierung
│   └── contact-service.js  Versand-Logik des Kontaktformulars (Demo / Formspree / eigenes Backend)
├── assets/
│   ├── fonts/            Besley + Source Sans 3 (lokal, WOFF2)
│   ├── img/              Fotos als WebP in mehreren Breiten (für srcset)
│   ├── plates/           Botanische Tafeln (gemeinfrei)
│   └── favicon.svg
├── CREDITS.md            Bildquellen und Lizenzen
├── PRODUCT.md            Produkt-Kontext (Impeccable)
├── DESIGN.md             Designsystem (Impeccable)
└── .impeccable/          Arbeitsdateien von Impeccable (Brief, Review-Screenshots)
```

## Lokal starten

**Variante 1 – einfach öffnen:** `index.html` doppelklicken. Alles funktioniert, auch
Formular-Demo und Menü.

**Variante 2 – lokaler Server** (empfohlen, verhält sich wie später online):

```bash
# mit Node.js
npx serve .
# oder mit Python
python -m http.server 8000
```

Dann `http://localhost:3000` bzw. `http://localhost:8000` im Browser öffnen.

## Was wo angepasst wird

### Texte
Alle Texte stehen direkt im HTML. Die Startseite ist in kommentierte Abschnitte gegliedert
(`<!-- ============ Über den Hof ============ -->` usw.):

| Bereich | Datei / Anker |
|---|---|
| Hero-Botschaft, Telefonnummer | `index.html`, Abschnitt *Hero* |
| Über den Hof, Kennzahlen, Weidemischung | `index.html`, `#hof` |
| Angebote, Preise („ab …“) | `index.html`, `#angebote` (je ein `<article class="offer">`) |
| Ponyreiten & Ferienkurse | `index.html`, `#angebote-extra` |
| Galerie-Bildunterschriften | `index.html`, `#anlage` |
| Team | `index.html`, `#team` |
| FAQ | `index.html`, `#fragen` (je ein `<details>`) |
| Kontakt, Anfahrt | `index.html`, `#kontakt` |
| Footer (Adresse, Stallzeiten) | in **allen drei** HTML-Dateien am Ende |
| SEO: Title, Description, Open Graph, JSON-LD | `<head>` von `index.html` |

### Bilder
- Fotos liegen in `assets/img/` als `name-640.webp`, `name-1024.webp`, `name-1600.webp` usw.
- Zum Austauschen neue Bilder in denselben Breiten exportieren (WebP, ca. Qualität 70) und
  dieselben Dateinamen verwenden – oder im HTML `src`, `srcset`, `width`/`height` und `alt` anpassen.
- `width` und `height` im `<img>` müssen zum Seitenverhältnis passen (verhindert Layout-Sprünge).
- Team-Fotos: Die drei `.portrait`-Platzhalter in `#team` durch
  `<img src="assets/img/team-anke-800.webp" width="800" height="1000" alt="…" loading="lazy">`
  ersetzen (Format 4:5).
- Bildquellen in `CREDITS.md` pflegen.

### Farben & Schriften
Ganz oben in `css/styles.css` unter `:root`:

| Token | Bedeutung |
|---|---|
| `--paper`, `--paper-raised` | Herbarpapier (Grund) und Etiketten/Bögen |
| `--hay`, `--hay-deep` | Heu-/Kraftpapier-Flächen (Anlage, FAQ) |
| `--knick`, `--knick-2`, `--knick-line` | Knickgrün (Angebote, Footer) |
| `--ink`, `--ink-soft` | Lederbraun für Text |
| `--blue`, `--blue-hover` | Akzent Kornblumenblau – nur für Aktionen und Links |
| `--brass`, `--twine` | Ösen und Schnur der Etiketten |
| `--font-display`, `--font-body` | Besley (Überschriften), Source Sans 3 (Text) |
| `--step-*` | flüssige Schriftgrößen (`clamp()`) |

Bei Farbänderungen bitte Kontraste prüfen (WCAG AA: 4,5:1 für Fließtext).

## Kontaktformular „scharf“ schalten

Das Formular läuft im **Demo-Modus**: Es wird nichts verschickt, nach dem Absenden
erscheint eine Bestätigung. Die gesamte Versand-Logik steckt in `js/contact-service.js`.
Das Formular selbst ruft nur `ContactService.send(daten)` auf.

### Option A – Formspree (ohne eigenen Server)
1. Konto bei [formspree.io](https://formspree.io) anlegen, neues Formular erstellen,
   die Formular-ID kopieren (z. B. `xayzabcd`).
2. In `js/contact-service.js`:
   ```js
   var CONTACT_CONFIG = {
     mode: "formspree",
     formspreeId: "xayzabcd",
     ...
   };
   ```
3. Den Demo-Hinweis im Formular (`<p class="demo-hint">` und den Satz „Demo-Hinweis“
   in `#form-success`) aus `index.html` entfernen.
4. In `datenschutz.html` Abschnitt 4 „Versand des Formulars“ an Formspree anpassen
   (Anbieter in den USA, Auftragsverarbeitung, Drittlandübermittlung).

### Option B – eigenes Backend
1. Einen Endpunkt bauen, der `POST` mit JSON annimmt
   (`name`, `email`, `phone`, `anliegen`, `nachricht`, `einwilligung`, `_subject`)
   und bei Erfolg einen 2xx-Status zurückgibt.
2. In `js/contact-service.js`: `mode: "endpoint"`, `endpoint: "/api/kontakt"`.
3. Schritte 3 und 4 wie oben (Datenschutz: eigener Mailserver/Hoster).

**Anliegen-Optionen** stehen im `<select id="f-topic">` in `index.html`
(Einstellplatz, Reitunterricht, Therapeutisches Reiten, Ponyreiten & Ferienkurse, Sonstiges).
Die Knöpfe in den Angeboten wählen das passende Anliegen per `data-anliegen="…"` vor;
die passenden Platzhaltertexte stehen in `js/main.js` unter `PLACEHOLDERS`.

Fehlermeldungen (Server nicht erreichbar, Fehlerstatus, Timeout) werden bereits auf
Deutsch über dem Formular angezeigt. Serverseitige Validierung und Spam-Schutz
(z. B. Honeypot-Feld oder Formspree-reCAPTCHA) gehören vor dem Livegang dazu.

## Platzhalter, die vor dem Livegang ersetzt werden müssen

**Stammdaten (in allen drei HTML-Dateien und im JSON-LD):**
- [ ] Hofname „Reithof Wiesengrund“ (falls abweichend), auch in `<title>`, `og:*`, Logo
- [ ] Adresse „Musterweg 12, 22143 Hamburg“
- [ ] Telefon „040 669 69 123“ / `tel:+494066969123` (fiktiv – in der Demo bitte nicht anrufen)
- [ ] E-Mail „info@reithof-wiesengrund.de“ (alle `mailto:`-Links)
- [ ] Domain `https://www.reithof-wiesengrund.de/` in `canonical`, `og:url`, `og:image`, JSON-LD
- [ ] Geo-Koordinaten im JSON-LD (`geo`) – aktuell nur grob Rahlstedt
- [ ] Stall- und Bürozeiten (Footer **und** `openingHoursSpecification` im JSON-LD)

**Inhalte (`index.html`):**
- [ ] Hof-Geschichte („seit 1987“, „zweite Generation“, 26 Plätze, 6 Schulpferde, 2 Ponys)
- [ ] Kennzahlen: 9 ha, Reithalle 20 × 40 m, Außenplatz 20 × 60 m
- [ ] Weidemischung und Prozentangaben
- [ ] Alle Preise „ab …“ sowie Leistungsumfang je Angebot
- [ ] Ponyreiten-Zeiten, Ferienkurs-Daten und Altersgrenzen
- [ ] Team: Namen „Anke Mustermann“, „Jule Beispiel“, „Maren Platzhalter“, Rollen,
      Qualifikationen, Texte, **Fotos**, und den Satz „Hinweis zur Demo …“ entfernen
- [ ] FAQ-Antworten (u. a. Gewichtsgrenze, Krankenkasse)
- [ ] Anfahrt: Straßennamen der Skizze (Knickredder, Musterweg), Buslinie/Haltestelle,
      Link „In Google Maps öffnen“ auf die echte Adresse setzen
      (`https://www.google.com/maps/search/?api=1&query=<Adresse>`)
- [ ] Ggf. Anfahrtsskizze durch eine echte, selbst erstellte Kartengrafik ersetzen
- [ ] Fotos durch eigene Hof-Fotos ersetzen (Galerie-Unterschriften „Fiete und Hummel“ usw.)
- [ ] Footer-Zeile „Demo-Website – alle Angaben sind fiktiv.“ entfernen

**Impressum (`impressum.html`) – alle gelb hinterlegten Stellen:**
- [ ] Name, Rechtsform (Einzelunternehmen, GbR, GmbH …), ggf. Vertretungsberechtigte
- [ ] Handelsregister/Registernummer, falls eingetragen
- [ ] USt-IdNr. (oder Abschnitt streichen)
- [ ] Berufsrechtliche Angaben für Physiotherapie/Reittherapie (oder streichen)
- [ ] Verantwortliche Person nach § 18 Abs. 2 MStV
- [ ] Demo-Banner oben entfernen

**Datenschutz (`datenschutz.html`) – alle gelb hinterlegten Stellen:**
- [ ] Verantwortlicher
- [ ] Hosting-Anbieter inkl. Anschrift und Logfile-Speicherdauer
- [ ] Tatsächlicher Versandweg des Formulars (siehe oben)
- [ ] Löschfristen, Stand-Datum
- [ ] Demo-Banner oben entfernen

> Impressum und Datenschutzerklärung vor dem Livegang von einer fachkundigen Stelle
> prüfen lassen (z. B. Anwält·in, Datenschutz-Generator eines Kammer-/Verbandsangebots).

## Technische Hinweise

- **DSGVO:** keine Cookies, keine Tracker, keine externen Schrift- oder Kartenaufrufe →
  kein Cookie-Banner nötig. Google Maps wird erst nach Klick in einem neuen Tab geöffnet.
- **Barrierefreiheit:** Skip-Link, sichtbarer Fokus, Labels an allen Feldern,
  Fehlermeldungen per `aria-describedby`, `prefers-reduced-motion` wird respektiert
  (Etiketten hängen dann ruhig), Touch-Ziele mindestens 44 px.
- **Responsive:** getestet für 375, 768, 1024 und 1440 px; mobile-first mit `clamp()`.
- **Ohne JavaScript:** Navigation erscheint als einfache Linkliste, Formular-Vorauswahl
  und Animation entfallen, alle Inhalte bleiben sichtbar.
