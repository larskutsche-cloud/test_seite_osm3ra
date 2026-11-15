# Datenschutzerklärung: Gegenüberstellung alt -> neu (15.11.2026)

Entwurf, **vor Veröffentlichung rechtlich zu prüfen**. Offene Punkte stehen als `TODO`-Kommentare in `datenschutz.html`.

| Thema | Alt (e-recht24-Textbausteine) | Neu |
|---|---|---|
| Aufbau | 5 Abschnitte, viele allgemeine Bausteine | 7 Abschnitte, nur Zutreffendes |
| Datenschutz auf einen Blick | Generisch; erwähnt Kontaktformular, Analyse-Tools, Einwilligungen | Kurz und konkret: keine Cookies, kein Tracking, keine Drittanbieter-Anfragen, kein Formular |
| Verantwortlicher | Kutsche Köhl GbR, "DE-53721 Siegburg" | Gleiche Angaben wie Impressum, "Deutschland", Link zur E-Mail; DSB nur als TODO |
| Hosting | "Externes Hosting", Rechtsgrundlage Art. 6 Abs. 1 lit. b **und** f, Hoster "wird/werden", AVV als geschlossen behauptet | GitHub Pages (GitHub, Inc./Microsoft, USA) benannt; nur lit. f (berechtigtes Interesse); **AVV-Behauptung gestrichen** (nicht belegt, TODO) |
| Drittlandübermittlung | Nur bei Google/Cloudflare erwähnt, jeweils als DPF-zertifiziert behauptet | Für GitHub bedingt formuliert (DPF-Angemessenheitsbeschluss, soweit zertifiziert, sonst Standardvertragsklauseln); DPF-Status als TODO mit Pflichtprüfung |
| Server-Logs | "Provider der Seiten" erhebt IP, Browser usw. | Beim Hosting-Anbieter; Auflistung beibehalten; klar, dass wir die Logs nicht erhalten (TODO: verifizieren) |
| Cookies / Tracking | Nicht ausdrücklich ausgeschlossen, Analyse-Tools "können" Verhalten auswerten | Ausdrücklich: keine Cookies, keine Analyse, keine Einbindung Dritter, kein Cookie-Banner nötig |
| Google Fonts | Abschnitt vorhanden (Google, DPF) | **Gestrichen** - Schriften selbst gehostet |
| Tailwind CSS (CDN) | Abschnitt vorhanden | **Gestrichen** - CSS selbst gebaut und gehostet |
| Font Awesome (cdnjs/Cloudflare) | Abschnitt vorhanden | **Gestrichen** - Symbole selbst gehostet |
| Cloudflare | als CDN-Anbieter für Font Awesome genannt | Nur als **ausgeblendeter** HTML-Kommentar-Block für den Fall der späteren Aktivierung (CLOUDFLARE.md) |
| Kontaktaufnahme | "E-Mail, Telefon oder Telefax" | Nur E-Mail (Impressum nennt weder Telefon noch Fax); Löschfrist und Postfach-Anbieter als TODO |
| Rechte der Betroffenen | Allgemeine Bausteine (Widerruf, Übertragbarkeit, Einschränkung usw.) | Art. 15-21 und 77 DSGVO kompakt; Widerspruchsrecht Art. 21; Beschwerderecht mit zuständiger Aufsichtsbehörde (LDI NRW nach Sitz Siegburg) |
| Entfallene Bausteine | Einwilligung (Art. 6 lit. a, Art. 9, § 25 TDDDG), Empfänger-Baustein, Speicherdauer-Baustein, Direktwerbung | Entfallen, da keine Einwilligungs-/Cookie-Verarbeitung und keine Werbung stattfindet |
| SSL/TLS | Allgemeiner Baustein (Bestellungen/Anfragen) | Kurz; TODO: "Enforce HTTPS" prüfen |
| Quelle / Stand | "Quelle: e-recht24.de", Abrufdatum 13.10.2026 | Quellenhinweis entfällt (Text neu gefasst); Stand 15.11.2026 |
| Kopfhinweis | - | HTML-Kommentar: vor Veröffentlichung rechtlich prüfen |

Technische Grundlage der Aussagen: Nach den Änderungen dieses Zweigs lädt keine Seite mehr Ressourcen von fremden Hosts
(Netzwerkprotokoll mit Playwright, alle drei Seiten, vier Breiten); die Seiten setzen keine Cookies und nutzen weder
`localStorage` noch `sessionStorage`.
