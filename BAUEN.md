# Bauen der Website (osmera.de)

Die Seiten sind statisches HTML. Es gibt keinen Server und keine Laufzeit-Abhängigkeit von Dritten:
Schriften, Symbole, CSS und JavaScript liegen im Repository.

## Dateien

| Datei / Ordner | Inhalt |
|---|---|
| `index.html`, `impressum.html`, `datenschutz.html`, `404.html` | die Seiten |
| `css/site.css` | **gebaut** (Tailwind CSS 3.4, minimiert) - nicht von Hand bearbeiten |
| `css/eingabe.css`, `tailwind.config.js` | Eingabe und Konfiguration für den Bau |
| `css/schriften.css` | `@font-face` für Inter, Urbanist und die Symbolschrift |
| `css/seite-index.css`, `css/seite-recht.css` | seitenspezifische Gestaltung (früher Inline-`<style>`) |
| `js/index.js`, `js/seite-recht.js` | Seitenskripte (früher Inline-`<script>`) |
| `fonts/` | selbst gehostete `woff2`-Dateien |
| `licenses/` | Lizenztexte (SIL OFL für Inter/Urbanist, Font Awesome Free) |

## `css/site.css` neu bauen

Nötig, sobald in einer HTML- oder JS-Datei eine Tailwind-Klasse hinzukommt oder wegfällt
(und nach Änderungen an `tailwind.config.js`). Voraussetzung: Node.js. Es wird nichts ins Repo installiert
(kein `node_modules`, kein `package.json`):

```bash
npx --yes tailwindcss@3.4.19 -c tailwind.config.js -i css/eingabe.css -o css/site.css --minify
```

Die Versionsnummer ist absichtlich festgelegt (Tailwind 3.x entspricht dem früheren Play-CDN
`cdn.tailwindcss.com`). Tailwind 4 hat eine andere Konfiguration und würde das Aussehen ändern.
Danach `css/site.css` mit einchecken.

Reihenfolge im `<head>` (wichtig für die CSS-Kaskade, entspricht dem früheren Verhalten):
`schriften.css` -> `seite-*.css` -> `site.css`.

## Content-Security-Policy

Jede Seite trägt per `<meta http-equiv="Content-Security-Policy">` die Richtlinie
`default-src 'self'; script-src 'self'; style-src 'self'; ...`. Folgen für die Arbeit an den Seiten:

- **Kein Inline-JavaScript**, keine `onclick="..."`-Attribute: Code gehört nach `js/`.
- **Kein Inline-CSS**, keine `style="..."`-Attribute und kein `<style>`-Block: Regeln gehören nach
  `css/seite-*.css` oder als Tailwind-Klasse ins HTML. (Per JavaScript gesetzte Werte über
  `element.style.setProperty(...)` sind erlaubt, `innerHTML` mit `style="..."` nicht.)
- Keine Ressourcen von fremden Hosts (Schriften, CDNs, Einbettungen, Bilder).
- `frame-ancestors` lässt sich per `<meta>` nicht setzen (wird vom Browser ignoriert); das geht nur als
  HTTP-Header, siehe `CLOUDFLARE.md`.

Ändert sich die Richtlinie, muss sie in allen vier HTML-Dateien identisch sein.

## Schriften und Symbole

- Inter und Urbanist: variable `woff2`-Dateien (Fontsource 5.3.0, Teilmengen `latin` und `latin-ext`).
  Outfit wurde früher geladen, aber nirgends verwendet, und ist entfallen.
- Symbole: eine Teilmenge der Font Awesome Free 6.4.0 (nur die verwendeten 25 Symbole), als eigene Schrift
  "Osmera Symbole" (OFL verlangt bei reservierten Namen einen anderen Namen für geänderte Fassungen).
  Ein neues Symbol braucht eine neue Teilmenge: Schriftdateien `fa-solid-900.ttf` bzw. `fa-regular-400.ttf`
  aus `@fortawesome/fontawesome-free@6.4.0` mit `pyftsubset` (fonttools) auf die benötigten Codepunkte
  reduzieren, wieder als `symbole-900.woff2` / `symbole-400.woff2` ablegen, den Namen der Schrift umbenennen
  und in `css/schriften.css` eine `.fa-<name>:before`-Zeile ergänzen. Attribution (CC BY 4.0) bleibt in
  `licenses/Font-Awesome-Free-LICENSE.txt` und im Kopfkommentar von `css/schriften.css`.

## Lokal ansehen

```bash
python3 -m http.server 8080   # dann http://localhost:8080/
```

## Hinweis zur Veröffentlichung

Der Workflow `.github/workflows/deploy.yml` veröffentlicht das gesamte Repository-Wurzelverzeichnis.
Alles hier Abgelegte (auch diese Anleitungen) ist damit öffentlich abrufbar. Der Staging-Zweig-Pfad im Workflow
kopiert nur `index.html` und `impressum.html`; er kennt `css/`, `js/` und `fonts/` nicht (siehe Bericht).
