# GASB-CMS: Anleitung für die Redaktion

Das CMS erreichst du unter `https://cms.gasb.de/admin` (lokal: `http://localhost:3001/admin`).
Alles, was du dort veröffentlichst, erscheint nach wenigen Minuten auf der Website, weil
jede Veröffentlichung automatisch einen neuen Build der statischen Website auslöst.

## Rollen

| Rolle | Darf |
|---|---|
| **Admin** | alles, inklusive Nutzer:innen anlegen und Rollen vergeben |
| **Redaktion** (editor) | alle Inhalte bearbeiten und veröffentlichen |
| **Autor:in** (author) | Neuigkeiten und Veranstaltungen anlegen und bearbeiten |

## Zwei Sprachen

Oben rechts wählst du die Sprache (**Locale**). Die meisten Texte gibt es auf Englisch und
Deutsch. Ist ein deutsches Feld leer, zeigt die Website automatisch den englischen Text.
Tipp: Erst auf Englisch speichern, dann auf *Deutsch* umschalten und die Übersetzung eintragen.

## Häufige Aufgaben

### Eine Neuigkeit veröffentlichen
1. **Neuigkeiten → News → Neu anlegen**
2. Titel, Datum, Bild, Kurzbeschreibung (*Excerpt*, 1–2 Sätze) und Text ausfüllen.
3. Rechts eine oder mehrere **Kategorien** wählen (z. B. *Politics*).
4. **Speichern** speichert einen Entwurf (automatisch alle paar Sekunden). **Publish changes**
   veröffentlicht. Unter **Versions** kannst du ältere Fassungen wiederherstellen.
5. Mit dem Pfeil-Symbol neben *Publish* öffnest du die Seite auf der Website.

### Eine Veranstaltung eintragen
**Veranstaltungen → Events**. Wichtig sind *Start*, *Ende*, *Ort* und **Art**:
*Organised by GASB*, *With partners* oder *Community*. Vergangene Veranstaltungen rutschen
automatisch ins Archiv; im Kalender erscheint für kommende Termine ein „Zum Kalender hinzufügen“-Button.

### Stellenanzeigen prüfen
Über das Formular auf `/jobs/` eingereichte Stellen landen unter **Community → Stellenbörse**
mit dem Status *Wartet auf Prüfung*. Erst wenn du den Status auf **Veröffentlicht** setzt,
erscheint die Stelle auf der Website. Die Kontakt-E-Mail ist nie öffentlich.

### Kontaktnachrichten
Nachrichten aus dem Kontaktformular findest du unter **Community → Posteingang**. Setze
*handled*, wenn eine Nachricht beantwortet ist; interne Notizen kannst du daneben festhalten.

### Team und Beirat
**Verein → Team & Beirat**. Die **Gruppe** bestimmt, wo eine Person erscheint (Steering
Committee, Projektleitung, Aktive, Beirat). Mit **Order** legst du die Reihenfolge fest
(kleinere Zahlen zuerst).

**Ehemaliges Steering Committee:** Unter *Frühere Ämter im Steering Committee* trägst du jedes
Amt mit Titel (EN und DE) und Jahren ein (*From*/*To*; *To* leer lassen, wenn es nur ein Jahr war).
Alle Personen mit früheren Ämtern, die nicht im aktuellen Steering Committee sind, erscheinen
automatisch auf der Teamseite unter „Ehemaliges Steering Committee“. Das gilt auch für Personen,
die heute in einer anderen Gruppe stehen, z. B. im Beirat. Wer aus dem Vorstand ausscheidet,
bekommt die Gruppe *Ehemaliges Steering Committee* (oder eine andere passende Gruppe) und seine Ämter.

### Labore und Studiengänge im Atlas
**Atlas → Labore** bzw. **Masterstudiengänge**. Für die Karte braucht jeder Eintrag
**Breiten- und Längengrad** (z. B. Marburg: 50.80 / 8.77; Koordinaten z. B. aus OpenStreetMap).

### Mitgliedsbeiträge, Startseite, Kontaktdaten
Unter **Website** liegen die globalen Einstellungen:
*Website-Einstellungen* (Adresse, Vorstand, Social Media, Links zu Webling-Formular und
Mitgliederportal, Satzung), *Startseite* (Überschrift und „Was wir tun“) und
*Mitgliedschaft* (Vorteile und Beiträge).

### Neue Seite mit Vorlage anlegen
**Inhalte → Seiten → Neu anlegen.** Rechts unter **Mit einer Vorlage beginnen** wählst du
*Projektseite*, *Veranstaltungsseite* oder *Stellungnahme / Kampagne*. Beim ersten Speichern
wird die Seite mit passenden Beispiel-Blöcken gefüllt; Texte ersetzen, Blöcke verschieben oder
löschen. Die Seite erscheint nach dem Veröffentlichen unter `/slug/` (Deutsch: `/de/slug/`).
Slugs wie `news`, `events`, `atlas`, `jobs` oder `contact` sind belegt.
Mit **Vor Suchmaschinen verbergen** bleibt eine Seite aus Google und der Sitemap.

Eine Übersicht aller Blöcke mit Beispielinhalten gibt es unter **/blocks/** auf der Website
(nicht verlinkt und für Suchmaschinen verborgen).

| Block | Wofür |
|---|---|
| Hero | Großer Einstieg mit Überschrift, Text, Buttons und Bild. Als erster Block ersetzt er den Seitenkopf. |
| Bild-Text-Reihen | Abschnitte mit Bild, abwechselnd links und rechts |
| Zahlen | 2 bis 6 Kennzahlen, z. B. Gründungsjahr, Mitglieder |
| Schritte / Zeitleiste | Ablauf, Programm oder Projektphasen |
| Karten mit Bild | Verweise auf Seiten, Projekte oder Dokumente |
| Logos | Partner und Sponsoren, mit oder ohne Logo |
| Video | YouTube oder Vimeo; lädt erst nach Klick auf Play (Datenschutz) |
| Kontaktwege | E-Mail, Slack, LinkedIn usw. |
| Personen | Auswahl aus *Team & Beirat* |
| Kommende Veranstaltungen | Automatisch aus dem Kalender, optional nach Art gefiltert |

### Seiten mit Blöcken
**Inhalte → Seiten** enthält Textseiten wie *Mission und Vision*, *Aktivitäten*, *Politik*,
*Impressum* und *Datenschutz*. Eine Seite besteht aus Blöcken (Text, Feature-Liste,
Formate mit Logo, Call-to-Action, FAQ, Zitat, Parteipositionen, News-Liste), die du hinzufügen,
verschieben und löschen kannst. Die Slugs `about`, `activities`, `politics`, `imprint` und
`privacy` werden von der Website verwendet; bitte nicht ändern.

### Der SynBio-Leitfaden
**SynBio-Leitfaden** enthält Kapitel, Glossar, Zeitleiste, Anwendungen, FAQ und das
Mythos-oder-Fakt-Quiz. In einem Kapiteltext kannst du ein interaktives Modul an eine bestimmte
Stelle setzen, indem du einen eigenen Absatz schreibst, z. B. `::interactive[toolbox]`.
Verfügbare Module: `definitions`, `parts-builder`, `dbtl-cycle`, `analogies`, `toolbox`,
`circuits`, `applications`, `safety-layers`, `regulation-flow`, `myths`, `timeline`.

**Redaktionsregeln des Leitfadens:**
- Bei Vergleichen zeigen, wo sie hinken („Wo der Vergleich hinkt: …“).
- Jede Anwendung bekommt einen Reifegrad (Forschung, Pilot, Auf dem Markt); Firmenangaben als solche kennzeichnen.
- Rechtliche Aussagen datieren („Stand: …“). Kapitel 8 prüfen, wenn sich EU- oder Bundesrecht ändert.
- Keine Wörter wie „revolutionieren“: lieber konkret und überprüfbar.

## Bilder

Lade Bilder unter **Medien** hoch und fülle immer den **Alt-Text** aus: eine kurze
Beschreibung für Menschen, die das Bild nicht sehen können. Das CMS erzeugt automatisch
kleinere Varianten im WebP-Format.

## Weiterleitungen

Wenn sich eine Adresse ändert, trage unter **Verwaltung → Weiterleitungen** die alte und die
neue Adresse ein (z. B. `/alte-seite/` → `/about/`).
