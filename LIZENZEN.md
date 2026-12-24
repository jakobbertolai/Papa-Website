# Lizenzen

## Schriften

Alle Schriften sind selbst gehostet (`app/fonts/`) und werden von der eigenen Domain unter `/_next/static/media/` ausgeliefert. Es gibt keine Anfrage an Google Fonts oder ein CDN.

| Schrift | Verwendung | Dateien | Lizenz | Quelle |
|---|---|---|---|---|
| Atkinson Hyperlegible Next | Fließtext, Navigation, Buttons (400, 700) | `app/fonts/AtkinsonHyperlegibleNext-400.woff2`, `-700.woff2` | SIL Open Font License 1.1, Text in `app/fonts/OFL-AtkinsonHyperlegibleNext.txt` | Braille Institute / googlefonts/atkinson-hyperlegible-next, bezogen über npm `@fontsource/atkinson-hyperlegible-next@5.3.1` (Latin-Subset) |
| Source Serif 4 | Überschriften h1 und h2 (400); Ziffern 0–9 auf der ganzen Seite (`unicode-range`, statt der durchgestrichenen Null von Atkinson) | `app/fonts/SourceSerif4-400.woff2` | SIL Open Font License 1.1, Text in `app/fonts/OFL-SourceSerif4.txt` | Adobe / Google Fonts, bezogen über npm `@fontsource/source-serif-4@5.3.2` (Latin-Subset) |
| Bertol Serif Display / Text Italic (abgeleitet von Source Serif 4) | Display-Schnitt für h1, h2, Regionen und Jahreszahlen; Kursiv für gesetzte Sätze | `app/fonts/BertolSerif-Display.woff2` (opsz 60, wght 340), `app/fonts/BertolSerif-Italic.woff2` (opsz 24, wght 400) | SIL Open Font License 1.1, Text in `app/fonts/OFL-SourceSerif4.txt` | aus npm `@fontsource-variable/source-serif-4@5.3.2` (Latin-Subset) mit fontTools `varLib.instancer` als feste Schnitte erzeugt und intern umbenannt (24.12.2026), weil eine veränderte OFL-Schrift keinen Reserved Font Name tragen darf (Adobe reserviert „Source“) |

Die OFL erlaubt Nutzung, Einbettung und Weitergabe, auch kommerziell. Die Schriften dürfen nicht einzeln verkauft werden, und der Lizenztext muss beiliegen.

## Bilder

| Datei | Herkunft | Freigabe |
|---|---|---|
| `public/dr-erich-bertol-hero.jpg` / `.webp`, `public/og-dr-bertol.jpg` | Foto von Dr. Bertol, Patientendaten auf dem Monitor unkenntlich gemacht (22.12.2026) | von Dr. Bertol freigegeben (03.11.2026, siehe PRODUCT.md) |
| `public/praxis-wartebereich.jpg` / `.webp` | Foto der Praxis, schon auf der alten Website | nicht eigens bestätigt (PRODUCT.md, offen) |
| `public/eb-monogram.png`, `public/eb-logo.png`, `public/orthopedic-logo.png`, `public/favicon.svg`, `public/favicon.ico`, `public/apple-touch-icon.png` (die beiden letzten aus `favicon.svg` erzeugt, 24.12.2026) | Logos der Praxis | Praxis |
