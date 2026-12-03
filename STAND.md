# Stand: Vertrags-Wächter
Zuletzt bearbeitet: 03.12.2026

## Fertig
- Werkzeug-App gebaut (eine HTML-Datei, Stil Kompass Dark, Hell/Dunkel/Auto-Umschalter)
- Bereiche: Übersicht (Kosten Monat/Jahr, 2 Diagramme, Warnungen), Verträge (Liste, Suche, Filter, Formular mit Live-Berechnung und Gesetzes-Hinweis), Fristen (nach Dringlichkeit, Kalender-Datei .ics), Kündigen (Brief-Generator mit 4 Arten), Regeln (8 Karten), Daten (Export/Import JSON, alles löschen, Beispiele)
- Getestet: Handy 390 px und PC 1280 px, Dunkel und Hell, kein seitliches Verrutschen, keine Fehler in der Konsole; Brief, Kalender-Export und Export→Import geprüft
- Als Artefakt veröffentlicht (Version 2, mit Download-Funktion)
- Webseiten-Dateien vorbereitet: index.html, manifest.json, Symbole, sw.js, CNAME, favicon.svg
- 03.12.2026: Repo BayTek1982/vertraege angelegt (Tekin), DNS bei INWX eingetragen (Tekin), alle Dateien auf main hochgeladen

## Entschieden (mit Grund)
- Werkzeug statt Lern-App: keine Lektionen, kein Quiz, keine Shorts/Reels (Wunsch von Tekin)
- Daten nur im Browser (localStorage) plus Export-Datei – kein Server, Datenschutz
- Startet mit Beispieldaten (klar markiert), damit man sofort sieht, wie es geht; ein Knopf löscht sie
- Gesetz wird nicht automatisch angewendet, sondern als Hinweis mit Knopf „Übernehmen“ – der Vertrag des Nutzers hat Vorrang
- Kalender-Datei (.ics) geht im Artefakt nicht direkt als Download (nicht erlaubt) – dort Text zum Kopieren; auf der Webseite normaler Download
- Quelle für die Webseite ist app.html; index.html entsteht mit `./build-index.sh`

## Offen / als Nächstes
1. GitHub Pages einschalten (Tekin, Claude darf die Einstellung nicht ändern): Branch main, Ordner / (root), Domain vertraege.kompassapps.de, HTTPS erzwingen
2. Danach die Seite am Handy öffnen, installieren („Zum Startbildschirm“) und kurz testen (ungeprüft)
3. Ideen für später: Erinnerung per Benachrichtigung, Sonderkündigung Versicherung im Brief

## Warten auf Tekin
- Pages-Einstellung: https://github.com/BayTek1982/vertraege/settings/pages

## Verbrauch bisher
- 03.12.2026 · Konzept, Bau, Test, Artefakt, Webseiten-Dateien · Opus, Stärke niedrig · geschätzt ca. 15–25 % eines 5-Stunden-Fensters (nicht gemessen)

## Wo liegt was
- App-Ordner = Repo https://github.com/BayTek1982/vertraege (Quelle app.html, index.html mit ./build-index.sh bauen)
- Artefakt: https://claude.ai/artifact/LYqU856J4YTqb46wi2AtCJ
- Webseite (geplant): https://vertraege.kompassapps.de
