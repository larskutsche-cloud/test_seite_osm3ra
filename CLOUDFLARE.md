# Cloudflare vor osmera.de - Anleitung (nicht ausgeführt)

Stand 15.11.2026. Diese Anleitung beschreibt nur, was zu tun wäre. Sie wurde **nicht** ausgeführt.
Die Angaben zu Cloudflare und GitHub stammen aus dem Fachwissen und aus Community-Berichten; die offizielle
GitHub-Dokumentation war bei der Erstellung nicht abrufbar. **Vor jedem Schritt gegen die aktuelle Dokumentation
prüfen** (GitHub Docs "Managing a custom domain for your GitHub Pages site", Cloudflare Docs "Transform Rules").

## 0. Entscheidung vorab: lohnt sich Cloudflare?

Ohne Cloudflare liefert GitHub Pages die Seite bereits per HTTPS (Zertifikat von GitHub, automatisch erneuert).
Es fehlen dann nur **HTTP-Antwort-Header** (HSTS, X-Content-Type-Options, Referrer-/Permissions-Policy,
`frame-ancestors`), die GitHub Pages nicht erlaubt. Die Seiten tragen bereits eine CSP und eine Referrer-Policy
per `<meta>`. Nur über einen Proxy (Cloudflare) lassen sich echte Header ergänzen.

Bekanntes Problem: **GitHub Pages kann das Zertifikat für die eigene Domain nicht ausstellen oder erneuern,
solange die Domain über den Cloudflare-Proxy ("orange Wolke") aufgelöst wird**, weil GitHub dann nicht die eigenen
IP-Adressen sieht. Beste verfügbare Lösung (nach Community-Berichten, nicht offiziell zugesichert):

1. Zertifikat bei GitHub **zuerst mit "DNS only" (graue Wolke)** ausstellen lassen und "Enforce HTTPS" aktivieren.
2. Danach den Proxy (orange) einschalten, SSL-Modus **Full (strict)**. Das von GitHub ausgestellte Zertifikat bleibt
   gültig, bis es abläuft (ca. 90 Tage, Erneuerung ca. alle 60-90 Tage).
3. **Erneuerung ist die Schwachstelle:** Scheitert sie, antwortet Cloudflare mit Fehler 526 (ungültiges
   Origin-Zertifikat). Dann: DNS-Einträge kurz auf "DNS only" stellen, in GitHub Pages die Domain entfernen und
   wieder eintragen bzw. warten, bis das Zertifikat erneuert ist, Proxy wieder einschalten. Kalender-Erinnerung
   alle 60 Tage: Zertifikatsablauf in GitHub (Settings -> Pages) und Erreichbarkeit prüfen.

Alternative ohne dieses Risiko: **auf Cloudflare verzichten**, DNS bei IONOS belassen (nur A/AAAA/CNAME auf
GitHub), und die Header-Lücke akzeptieren. Das ist die robustere Variante, wenn kein Bedarf an echten Headern besteht.

## 1. Vorbereitung: DNS-Bestand sichern (vor allem E-Mail)

1. Bei IONOS **alle** vorhandenen DNS-Einträge der Zone `osmera.de` exportieren oder abfotografieren
   (A, AAAA, CNAME, **MX, TXT für SPF, DKIM (`...._domainkey`), DMARC (`_dmarc`)**, SRV, CAA, TXT-Verifizierungen).
2. Erwartetes Ergebnis: eine vollständige Liste; mit `dig`/`nslookup` gegenprüfen, z. B.
   `dig +short MX osmera.de`, `dig +short TXT osmera.de`, `dig +short TXT _dmarc.osmera.de`.
3. Zusätzlich vorhandene **DNSSEC**-Einstellungen bei IONOS notieren (DS-Eintrag). DNSSEC vor dem
   Nameserver-Wechsel bei IONOS **deaktivieren**, sonst ist die Domain nach dem Wechsel nicht auflösbar.
4. Hinweis: `osmera.app` ist eine **andere Zone** (Kundenanlagen) und wird von all dem **nicht berührt**.
   Nicht in dieselbe Cloudflare-Konfiguration mitnehmen, nichts daran ändern.

## 2. Domain zu Cloudflare (kostenloser Tarif)

1. Cloudflare-Konto anlegen, "Add a site" -> `osmera.de` -> Tarif **Free**.
2. Cloudflare liest vorhandene Einträge automatisch aus. **Vergleichen Sie jeden Eintrag mit der Liste aus Schritt 1**;
   fehlende (v. a. MX, SPF-/DKIM-/DMARC-TXT) von Hand ergänzen. **MX-Einträge und E-Mail-bezogene Einträge stets
   "DNS only"** (grau) lassen. Erwartet: Cloudflare zeigt eine Eintragsliste, die der alten entspricht.
3. Die zwei von Cloudflare genannten Nameserver notieren.
4. Bei IONOS: Nameserver der Domain auf die beiden Cloudflare-Nameserver umstellen. Erwartet: Aktivierung
   innerhalb von Minuten bis 24 Stunden; Cloudflare zeigt "Active" und sendet eine E-Mail.
5. Prüfen: E-Mail-Empfang und -Versand testen (Test-Mail von/zu `kontakt@osmera.de`), `dig NS osmera.de`.

## 3. Einträge für GitHub Pages

Offizielle GitHub-Pages-Adressen (vor Eintragung gegen die aktuelle GitHub-Doku prüfen):

| Typ | Name | Inhalt |
|---|---|---|
| A | `@` | 185.199.108.153 |
| A | `@` | 185.199.109.153 |
| A | `@` | 185.199.110.153 |
| A | `@` | 185.199.111.153 |
| AAAA | `@` | 2606:50c0:8000::153 |
| AAAA | `@` | 2606:50c0:8001::153 |
| AAAA | `@` | 2606:50c0:8002::153 |
| AAAA | `@` | 2606:50c0:8003::153 |
| CNAME | `www` | `<github-benutzer>.github.io` (hier: `larskutsche-cloud.github.io`) |

Anfangs alle Einträge auf **"DNS only"**. Erwartet: `dig +short osmera.de` liefert die GitHub-Adressen.
Im GitHub-Repository unter Settings -> Pages: Custom domain `osmera.de` (die Datei `CNAME` enthält sie bereits),
Warten, bis "DNS check successful" und das Zertifikat ausgestellt ist, dann **Enforce HTTPS** aktivieren.
Erwartet: `https://osmera.de` lädt ohne Zertifikatswarnung.

## 4. SSL/TLS in Cloudflare

Erst **nach** erfolgreicher Zertifikatsausstellung bei GitHub (siehe Abschnitt 0):

1. SSL/TLS -> Overview -> Modus **Full (strict)**. (Nicht "Flexible": das führt zu Umleitungsschleifen.)
2. SSL/TLS -> Edge Certificates -> **Always Use HTTPS**: an.
3. **HSTS** (ebenfalls Edge Certificates) vorsichtig: zuerst `max-age` 6 Monate (15552000), "Include subdomains" **aus**,
   **Preload aus**. Erst nach mehreren störungsfreien Wochen erhöhen. Preload (`hstspreload.org`) ist praktisch
   unumkehrbar und erst sinnvoll, wenn alle Subdomains dauerhaft HTTPS können.
   Achtung: HSTS gilt auch bei einem Zertifikatsproblem; Browser lassen dann keine Ausnahme zu.
4. Minimum TLS Version: 1.2.
5. Danach in den DNS-Einträgen für `@` und `www` auf **Proxied** (orange) stellen.
   Erwartet: Antwort-Header `server: cloudflare` und `cf-ray`.

## 5. Antwort-Header per Transform Rule

Rules -> Transform Rules -> **Modify Response Header** -> "Create rule", Bedingung "All incoming requests",
"Set static" folgende Header:

| Header | Wert |
|---|---|
| `Strict-Transport-Security` | `max-age=15552000` (oder über die HSTS-Einstellung in Abschnitt 4; nicht doppelt setzen) |
| `X-Content-Type-Options` | `nosniff` |
| `X-Frame-Options` | `DENY` |
| `Content-Security-Policy` | `frame-ancestors 'none'` (ergänzt die CSP aus dem `<meta>`; mehrere CSP-Header/-Quellen gelten kumulativ) |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()` |
| `Cross-Origin-Opener-Policy` | `same-origin` |

Erwartet: `curl -sI https://osmera.de/` zeigt alle Header. Nach dem Setzen **alle drei Seiten im Browser testen**
(Konsole ohne Verstöße), dann mit [securityheaders.com](https://securityheaders.com) gegenprüfen.
Hinweis: Die Cloudflare-Gratisfunktionen "Email Address Obfuscation", "Rocket Loader", "Auto Minify" und
"Web Analytics" (JS-Beacon) **ausgeschaltet lassen** (Speed -> Optimization bzw. Scrape Shield): sie fügen Skripte
bzw. Inhalte ein, die die CSP blockiert oder die Datenschutzaussage ("keine Analyse") verletzen würden.

## 6. Datenschutzerklärung anpassen

Sobald der Proxy aktiv ist, in `datenschutz.html` den auskommentierten Block
"OPTIONALER BLOCK: CLOUDFLARE" einschalten (Kommentarzeichen entfernen), die dortigen TODOs abarbeiten
(DPF-Status, Auftragsverarbeitung/DPA, Cookie-Aussage) und in Abschnitt 3 Cloudflare als zusätzlich
protokollierende Stelle ergänzen; Stand-Datum aktualisieren. **Erst veröffentlichen, wenn Cloudflare aktiv ist.**

## 7. Rückbau

Nameserver bei IONOS wieder auf die IONOS-Nameserver stellen (vorher die Einträge dort wiederherstellen) oder in
Cloudflare die Einträge auf "DNS only" setzen. HSTS lässt sich nicht kurzfristig zurücknehmen
(Browser merken sich die `max-age`).

## 8. Erreichbarkeit - was zugesichert wird

- **GitHub Pages hat kein SLA.** Der Dienst ist "best effort"; Limits laut GitHub: Veröffentlichte Seiten
  höchstens 1 GB, ca. 100 GB Traffic pro Monat (weiches Limit), 10 Builds pro Stunde. Ausfälle sind selten, aber
  nicht vertraglich abgesichert, und Pages ist nicht für kommerzielle Hochverfügbarkeit gedacht.
- **Cloudflare Free** hat ebenfalls kein vertragliches SLA (SLA gibt es erst ab Business/Enterprise). Der Dienst ist
  in der Praxis sehr verfügbar, die Anbindung vergrößert aber die Kette (zwei Anbieter statt einem) und bringt das
  Zertifikatserneuerungsrisiko aus Abschnitt 0 mit.
- Realistische Erwartung: hohe Verfügbarkeit ohne Zusage. Für eine reine Visitenkarten-Seite ist das vertretbar;
  verlassen Sie sich für Geschäftsprozesse nicht darauf. Optional: externen Uptime-Monitor (z. B. kostenlose
  Prüfdienste) einrichten, der bei Ausfall oder Zertifikatsproblem per E-Mail meldet.
