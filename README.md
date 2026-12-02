# Raster

Kleines Framework für Webflow-Seiten von Studio Zweidee. Für die eigene Website und für Kundenprojekte.

Webflow macht das Layout. Raster macht das Verhalten: Einblenden beim Scrollen, FAQ und Info-Pills, Navigation beim Scrollen, Projekt-Slider, Smooth Scroll. Jede Funktion wird über ein Data-Attribut eingeschaltet. Kein Code in Webflow ausser zwei Zeilen.

## Einbinden

In Webflow unter Site settings › Custom code.

Head:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/zweiDee/raster@0.1.0/dist/raster.min.css">
```

Vor `</body>`:

```html
<script src="https://cdn.jsdelivr.net/gh/zweiDee/raster@0.1.0/dist/raster.min.js" defer></script>
```

Jedes Projekt ist auf eine feste Version gepinnt. Neue Versionen ändern laufende Seiten nicht. Wechseln heisst: Versionsnummer in beiden Zeilen ändern, testen, publizieren. Zurück geht genauso.

## Module

Attribute setzt du in Webflow unter Element settings › Custom attributes.

| Modul | Attribut | Was es macht |
|---|---|---|
| Einblenden | `data-raster="reveal"` | Element blendet beim Scrollen weich ein. Geschwister kommen leicht versetzt. |
| Aufklappen | `data-raster="toggle"` | FAQ, Info-Pills, Akkordeons. Mit Tastatur bedienbar. |
| Navigation | `data-raster="nav"` | Klassen für die Navigation beim Scrollen. |
| Slider | `data-raster="slider"` | Projekt-Slider mit Zähler «01 / 04» und Namensliste. |
| Smooth Scroll | `data-raster-smooth` auf dem Body | Weiches Scrollen mit Lenis, Anker-Links mit Abstand zur Navigation. |

Mehrere Module auf einem Element: `data-raster="reveal toggle"`.

### Einblenden

- `data-raster="reveal"` auf jedes Element, das einblenden soll.
- `data-raster-delay="0.2"` setzt eine feste Verzögerung in Sekunden.
- `data-raster-stagger="0.1"` auf dem Elternelement ändert den Versatz zwischen Geschwistern. Standard 0.08.

### Aufklappen

```
Element        data-raster="toggle"
  Auslöser     data-raster-trigger
    Icon       data-raster-icon        (dreht sich beim Öffnen um 45°, aus + wird ×)
  Inhalt       data-raster-content
```

- `data-raster-open` auf dem Toggle: startet geöffnet.
- `data-raster-group` auf dem Elternelement: immer nur eines offen.
- Offene Toggles haben die Klasse `is-open`. Damit gestaltest du den offenen Zustand in Webflow als Combo-Klasse.

### Navigation

- `data-raster="nav"` auf die Navigation.
- `.is-scrolled` kommt, sobald gescrollt wurde. Schwelle: `data-raster-offset="24"`.
- `.is-compact` kommt, sobald das Element aus `data-raster-after="#hero"` den Bildschirm verlassen hat.
- Elemente mit `data-raster-compact-only` (zum Beispiel der Button «Check buchen») sind erst im kompakten Zustand sichtbar.
- `data-raster-hide`: Navigation verschwindet beim Runterscrollen und kommt beim Hochscrollen zurück.

### Slider

```
Element         data-raster="slider"
  Zähler        data-raster-count
  Slide         data-raster-slide        (mehrere)
  Name          data-raster-slide-link   (gleiche Anzahl, optional)
  Zurück/Weiter data-raster-prev / data-raster-next (optional)
```

- `data-raster-autoplay="6"` wechselt alle sechs Sekunden.
- Aktive Slides und Namen haben `is-active`.
- Auf Touch-Geräten wird gewischt.

## Barrierefreiheit

Wer im Betriebssystem «Bewegung reduzieren» eingestellt hat, bekommt keine Animationen und kein Smooth Scroll. Toggles setzen `aria-expanded` und `aria-controls`.

## Entwickeln

```
npm install
npm run build
```

Neue Version: `version` in `package.json` erhöhen, bauen, Eintrag in `CHANGELOG.md`, committen, Tag setzen (`git tag v0.2.0`), pushen. jsDelivr liefert die neue Version danach unter der neuen Nummer aus.

`test/index.html` zeigt alle Module auf einer Seite.
