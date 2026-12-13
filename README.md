# Expert NBA · Öffentliches Journal

[Zum Journal](https://paperlabhq.github.io/)

Dieses unabhängige Journal erfasst ab dem Spieltag 12. Dezember 2026 ausschließlich Tipps von Expert NBA. Die Website ist schreibgeschützt.

## Bilanz

- Die Modellrechnung startet bei 100 Units. Jeder Prozentpunkt des angegebenen Einsatzes entspricht einer Unit des Startkapitals. Es gibt keine automatische Wiederanlage.
- Für jeden Schein gelten die von Expert NBA angegebene Linie, Quote und Gewichtung. Der erste genannte Buchmacher erscheint in der Übersicht. Die Detailansicht zeigt alle genannten Anbieter.
- Eine Kombi zählt einmal. Ihre Teilwetten stehen unter `legs`. Ein Void verändert die Bilanz nicht. Für die Trefferquote zählen gewonnene und verlorene Scheine. Der ROI bezieht sich auf deren gesamten Einsatz.
- Datum ist der Spieltag. Die Uhrzeit zeigt den Spielbeginn in deutscher Ortszeit an. Spiele nach Mitternacht können am nächsten Kalendertag beginnen.

## Aktualisierung

1. Vor dem Bearbeiten den aktuellen Stand von `main` laden. Die öffentliche Datei `journal-data.json` verwendet `journalMode: "expert-nba-public"` und `unit: "u"`.
2. Noch offene Tipps nur als Anzahl in `openByDate` führen. Ein ausdrücklich freigegebener Free Pick pro Spieltag kann mit `publicPick: "free"` sichtbar sein. Keine Rückschlüsse auf einzelne offene VIP-Tipps über Summen ermöglichen.
3. Sobald die Ergebnisse vorliegen, jeden Spieler im offiziellen Boxscore prüfen. Den Marktwert und die Quelle festhalten, den Status setzen und den Tageszähler korrigieren. Den bisherigen Datenbestand ab dem Journalstart bei Aktualisierungen erhalten.
4. Eine kurze Zusammenfassung der Vorschau unter `summary` und die Nachanalyse unter `review` für Deutsch, Englisch, Russisch und Spanisch pflegen. Beobachtungen aus dem Spielbericht und mögliche Ursachen unterscheiden. Keine vollständigen VIP-Nachrichten oder persönlichen Wettdaten veröffentlichen.
5. Die letzten Spiele der Spieler unter `gameHistories` beziehen sich auf die Zeit vor dem jeweiligen Spieltag. Bei mehrfach vorkommenden Spieler-Markt-Paaren den Verlauf pro Spieltag speichern, damit historische Auswertungen unverändert bleiben.
6. Den JSON-Stand in `index.html` unter `seed-data` und in `journal-data.json` gemeinsam aktualisieren. Anschließend die veröffentlichte Seite, die Navigation, den Kalender und die Bilanz prüfen.
