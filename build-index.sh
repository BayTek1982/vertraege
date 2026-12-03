#!/bin/sh
# Baut index.html (Webseite) aus app.html (Artefakt-Quelle)
cd "$(dirname "$0")"
{ printf '%s\n' '<!doctype html>' '<html lang="de">' '<head>' '<meta charset="utf-8">' '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">' '<meta name="description" content="Vertrags-Wächter: Abos und Verträge im Blick – Kosten pro Monat und Jahr, Warnung vor Kündigungsfristen, Regeln in Deutschland und Kündigungsschreiben. Alle Daten bleiben auf deinem Gerät.">' '<meta name="theme-color" content="#0a0e15">' '<link rel="manifest" href="manifest.json">' '<link rel="icon" href="favicon.svg" type="image/svg+xml">' '<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">' '<meta name="apple-mobile-web-app-capable" content="yes">' '<meta name="apple-mobile-web-app-title" content="Verträge">' '</head>' '<body>'
  cat app.html
  printf '%s\n' '</body>' '</html>'; } > index.html
