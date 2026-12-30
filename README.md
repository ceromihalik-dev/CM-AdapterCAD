# CM AdapterCAD

Windows x64 · Parametrische Absaugadapter für den 3D-Druck

[Windows-Setup und SHA-256](https://github.com/ceromihalik-dev/CM-AdapterCAD/releases/latest) · [C. Mihalik](https://github.com/ceromihalik-dev) · [Freiwillig mit PayPal unterstützen](https://www.paypal.com/donate/?hosted_button_id=Y39Q96VMSJWG2)

## Schnellstart

Setup bei geschlossener Anwendung ausführen. Die Installation erfolgt im Benutzerprofil. Über **Updates** lässt sich die neueste reguläre GitHub-Version prüfen. Der Download startet nach Bestätigung. Nach dem Abgleich mit dem SHA-256-Wert des GitHub-Assets fragt das Programm erneut, bevor das Setup startet. Änderungen vorher speichern. Das Setup ist unsigniert.

1. Bauform wählen. Alle Längen und Durchmesser sind in Millimetern angegeben. A sitzt unten im Modell.
2. Unter **Maschinen** nach dem Modell und der Teilenummer suchen oder die fertigen Adaptermaße von Hand eingeben. Die Katalogfunktion berücksichtigt das eingestellte Spiel am Durchmesser und behält die Wandstärke von A bei. Eigene glatte Stutzen lassen sich lokal speichern.
3. Das Modell mit gedrückter Maustaste drehen, per Mausrad zoomen und den Längsschnitt prüfen. Der Export enthält immer das ganze Bauteil.
4. Eine Passprobe drucken. Bei Tüllen prüft der Ring nur den Grundkörper. Bei Flanschen prüft er nur den Anschluss. Wandstärke im Übergang, Drucklage, Überhänge und freie Kanäle im Slicer kontrollieren.
5. Als JSON speichern oder STL exportieren. Alte CM VacFit 0.1.0-Projekte können geöffnet werden.

## Bauformen und Grenzen

- Rundadapter mit geradem Übergang und optionalem Bogen von 0 bis 120 Grad.
- Y-Verteiler und T-Stück mit zwei gleich dimensionierten Abgängen B. Die Konstruktion fügt Freiraum zwischen Stecklänge und Abzweigung ein.
- Schlauchtülle mit umlaufenden Rippen auf B.
- Rundflansch an A mit gleichmäßig verteilten Durchgangsbohrungen.
- Rund auf rechteckig mit frei einstellbarer Wand am Rechteck.
- Experimentelles eingängiges Außengewinde links oder rechts mit vereinfachtem Trapezprofil. Keine Garantie für ein bestimmtes Schlauchprofil oder Normgewinde. Probe A erzeugt bis zu drei Gänge und einen kurzen Auslauf.

## Erweiterter Maschinenkatalog

Version 0.3.0 enthält 71 Einträge einschließlich Zubehör und Baureihen. 19 enthalten Durchmesser für beide Steckrichtungen, 51 enthalten Systemhinweise und einer führt zum Gewindeeditor. Die Originalquellen stehen in catalog.js und im Dialog. Für die neuen Marken sind folgende Anzahlen hinterlegt.

| Hersteller | Einträge |
|---|---:|
| Bosch Professional | 22 |
| Festool | 4 |
| Metabo | 6 |
| SKIL | 3 |
| Einhell | 6 |
| DeWalt | 5 |
| Mirka | 5 |
| Milwaukee | 2 |

Bei einer glatten, runden Passfläche den Außendurchmesser für das Aufschieben oder den Innendurchmesser für das Einstecken eintragen. Im Dialog können Vorbelegungen vor dem Übernehmen geändert werden. Über „Messung als eigenen Eintrag speichern“ bleibt die Korrektur lokal erhalten. Bei proprietären Anschlüssen wie AirLock oder DEK 26 muss ein geeigneter runder Übergang vorhanden sein. Das Programm rekonstruiert keine Rasten oder Bajonette. Nennweiten und Schlauchgrößen sind keine Passmaße.

## Datenquellen

[Makita Zubehörkatalog 2026](https://cdn.citiesapps.com/pages/00c99d3100949bbce6f2eb46/page-file-system/1774010023663_Makita_Zubehorkatalog_2026.pdf) im Abschnitt Fräsmodule. 17 Zuordnungen für 13 Modelle. Der montierte Stutzen entscheidet. 195559-1 innen 32 und außen 38 mm, 194733-8 und 194934-8 innen 32 und außen 37 mm, 122615-4 innen 25 und außen 30 mm. Händlerangaben weichen teils ab. Immer nachmessen.

[Triton TRA001 Bedienungsanleitung, S. 8](https://triton.manymanuals.com/tools/tra-001/user-manual-10355/8) nennt einen Schlauch mit 38 mm Außendurchmesser und ein Linksgewinde. Diese Angabe reicht für ein passendes Außengewinde nicht aus. Der Eintrag öffnet den Editor mit leeren Maßfeldern. Steigung über mehrere Gänge messen und durch die Anzahl der Abstände teilen. Profilhöhe ist der halbe Unterschied zwischen Außen- und Kerndurchmesser. Innen-Ø legt die freie Bohrung fest. Die gemessene Geometrie kann als Projekt gespeichert werden.

Die Daten sind Katalogangaben ohne Passgarantie. Keine physische Druckprüfung. Keine Verbindung zu den Herstellern.

## Entwicklung

Unter Linux mit Python 3, Node 22, curl und NSIS bauen. npm ci --ignore-scripts ausführen, anschließend python3 build.py. Der Build lädt Electron 45.8.3 für Windows x64, prüft die fest hinterlegte Prüfsumme und bindet Manifold 3.3.2 lokal ein. Die zugehörigen Lizenztexte liegen im Installationsordner. Die Anwendung benötigt für die Konstruktion kein Netz.

Tests mit node test.cjs sowie python3 test.py nach Installation von NumPy und Playwright mit Chromium. Der Workflow erstellt bei Änderungen von version.txt auf main ein GitHub Release nach den Tests. Versionsnummer in package.json, version.txt und index.html gemeinsam ändern.

© C. Mihalik
