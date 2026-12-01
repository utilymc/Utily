## 2026-12-01 20:41 · Utily Index: nur echte Server-Items, über Seasons hinweg
<!-- commit: c90cc14 · kind: change -->

- Server-Items sind jetzt nur Items mit **eigenem Modell**: Item-Modell, Custom Model Data oder ein Kopf mit eigenem Skin. Utily folgt dem Ressourcenpaket des Servers, um zu sehen, welches Modell die Custom Model Data wirklich wählt, und zeigt nur Items, die anders aussehen als das normale Item. Umbenannte Items, Shop-Einträge normaler Items, Menü-Füller ohne Namen und Items, die nichts zeichnen, fallen weg.
- Items werden **je Server statt je Server-Paket** gemerkt, höchstens 10000: Wechselt der Server sein Paket (eine neue Season), bleiben sie, und ihre Bilder werden mit dem neuen Paket neu gemacht. Früher gemerkte Items werden beim nächsten Betreten des Servers zusammengeführt.
- Utily merkt sich, **wo** du ein Item gesehen hast (Inventar, Kiste in der Welt, am Boden, Server-Menü), und nimmt Name und Lore vom besten Ort, damit Shop-Preise nicht die echte Lore ersetzen. Die Index-Seite filtert danach („Gesehen in“) und zeigt Item-Modell und Custom Model Data im Tooltip; die Suche findet `cmd:6701` und `model:nexo:ruby`.
- Gemerkte Items lassen sich zeichnen, ohne sie erst wieder zu sehen.
- **API-Revision 10**: `CustomItem.model()`, `customModelData()`, `seenIn()`.

## 2026-12-01 20:29 · Sichtfeld bleibt, wie eingestellt
<!-- commit: 5c51637 · kind: new -->

- Einstellungen → Ansicht → **Sichtfeld**: Effekte ändern das Sichtfeld nicht (Tempo, Langsamkeit, Sprinten, Fliegen, Wasser, Lava, Sterben). Fernrohr und Zoom-Mods zoomen weiter; der Bogen-Zoom lässt sich behalten (Standard an).

## 2026-11-30 14:17 · Inventar: Änderungen mit Grund, Container-Gedächtnis, Inventar-Auslöser
<!-- commit: 2966b0d · kind: new -->

- Utily erkennt jetzt, warum sich deine Items geändert haben: aufgehoben, weggeworfen, hergestellt, aus einem Container genommen oder eingelagert, kaputtgegangen, verbraucht oder anderes. Während ein Menü offen ist, wird zusammengezählt und kurz nach dem Schließen gemeldet; Umräumen ist keine Änderung.
- **Container-Gedächtnis** (standardmäßig an): Utily merkt sich, was in den Kisten, Fässern, Shulkerkisten, Trichtern und Werfern war, die du öffnest, je Server, Dimension und Position, nur auf diesem Rechner.
- Neuer Einstellungsbereich **Inventar**: der Schalter, wie viele Container auf diesem Server gemerkt sind, „Container dieses Servers vergessen“, der zuletzt geöffnete Container und dein Inventar als Slots mit Tooltips.
- **Sandbox**: neue Auslöser `pickup`, `drop`, `craft`, `inventory` (mit `reason`) und `durability`; `container` nimmt Item-Abfragen und zählt jetzt jedes Container-Menü (auch Öfen und Server-Menüs); Raster-Quelle `last` und `inv(abfrage, quelle)`; Log-Spalten können Items sein (Bild in der Tabelle, ID im CSV); `page.json` zeigt Bausteine auf der Seite des Pakets; ein viertes Beispielpaket „Inventar“.
- **API**: `InventoryRegistry.onChange`, `lastContainer`, `remembered`, `ItemGrid.stacks` und `SectionBuilder.stacks`.

## 2026-11-30 12:24 · HUD: Inventar-Elemente und Befehlsknöpfe
<!-- commit: e94485a · kind: new -->

- Ein Element kann nur erscheinen, während ein Menü mit Slots offen ist, direkt daneben: eigenes Inventar, Container, beides oder Menüs, deren Titel einen Text enthält. Verschoben wird es im Inventar über den Stift unten links; Rechtsklick setzt es zurück.
- Ein Element kann ein **Befehlsknopf** sein: Ein Klick sendet einen Befehl und sonst nichts (das „/“ ist fest, eine Zeile, höchstens einer pro Sekunde, der Tooltip zeigt den Befehl vorher). Platzhalter wie `{hand.id}`, `{player}`, `{x}` oder `{server}` werden eingesetzt.
- Befehle von Sandbox-Paketen fragen vor dem ersten Ausführen (zweiter Klick innerhalb von 6 Sekunden); eigene Befehle fragen nie. Jeder Befehl lässt sich durch einen eigenen ersetzen.
- Neues eingebautes Element **Eigener Befehl**: ein Icon (Item, Block, Effekt, Mob, Server-Item oder „aus meiner Hand“), optional Text und ein Befehl; beliebig viele auf der HUD-Seite.
- Sandbox: `"menu"` und `"command"` in HUD-Elementen, mit Schema, Anleitung und Beispiel „Kontostand“.

## 2026-11-30 12:09 · HUD: Inventar lesen und Bausteine
<!-- commit: adfd533 · kind: api -->

- **API-Revision 9**: `UtilyApi.inventory()` liest dein Inventar und das offene Menü als eingefrorene Schnappschüsse (`Stack`, `InventoryView`, `ContainerView`), nur lesend, nur bei Änderungen neu. Item-Abfragen: ID, `#Tag`, `key:` (Server-Items), `name:`, `ench:`, `*`, mehrere mit `|`.
- `HudBox` bekommt Text mit Auszeichnung, Balken, Stacks, Item-Raster, Icons und `when`.
- **Sandbox**: HUD-Elemente können aus `"blocks"` bestehen (text, item, icon, bar, grid, row, column, divider, space, jeweils mit `visible`); neue Funktionen `inv()` mit Abfragen, `has()`, `container()`, `durability()`; Werte für Rüstung, freie Slots und das offene Menü; Beispiel „Werkzeug und Erze“.

## 2026-11-30 11:34 · HUD: Theme-Farben und Text mit Auszeichnung
<!-- commit: dc54fec · kind: new -->

- Jedes HUD-Element hat Hauptfarbe, Zweitfarbe, Akzent und Fett. Jede Farbe kann eine Theme-Rolle, ein Farb-Tag des Themes oder eine feste Farbe sein. Die alte Textfarbe wird zur festen Hauptfarbe.
- Themes können eigene **HUD-Farb-Tags** haben (Ore bringt gold, silver, rare und mehr); bearbeitet werden sie im Theme-Editor.
- Text lässt sich im MiniMessage-Stil auszeichnen: `<b>`, `<i>`, `<u>`, `<s>`, Rollen, Tags und `<#RRGGBB>`. Mods nutzen das über `HudKit.rich`, Sandbox-Pakete in ihren Zeilen (Formelwerte werden maskiert) und mit `"colors"` als Vorgabe.

## 2026-11-30 11:10 · HUD: sichtbar je Bildschirm
<!-- commit: 6d15172 · kind: new -->

- Für alle Elemente und für jedes einzeln wählst du, ob es bei offenem Chat, über Inventaren und Containern (über dem Menü gezeichnet und scharf) und in anderen Menüs sichtbar ist.
- Mods geben über `HudElement.visibility()` eine Vorgabe, Sandbox-Pakete über `"show"`; ohne Angabe gilt die globale Wahl.

## 2026-11-30 09:55 · Utily Index: Items von Servern
<!-- commit: e745140 · kind: new -->

- Auf Servern merkt sich Utily die Items mit eigenem Aussehen, Namen oder Lore, die du siehst (Inventar, offene Menüs, Item-Rahmen und Items am Boden in der Nähe), je Server und Server-Ressourcenpaket, höchstens 5000.
- Jedes bekommt ein Bild vom echten Item. Die Index-Seite hat dafür einen Filter, einen Schalter und „Löschen“ und zeigt die Lore im Tooltip; die Suche findet auch Text in der Lore.
- **API-Revision 8**: `IndexRegistry.Kind.CUSTOM` und `customItems()`.

## 2026-11-30 09:47 · Utily Index zeichnet nur, was sich geändert hat
<!-- commit: 42e0f82 · kind: change -->

- Nach jedem Neuladen der Ressourcen rechnet Utily im Hintergrund aus, woraus jedes Bild entsteht (Item-Definition, Modelle, Texturen, Mod-Version), und zeichnet nur Bilder, deren Aussehen sich wirklich geändert hat.
- Bilder werden zwischen Spiel-Instanzen mit gleichem Aussehen geteilt; das alte Bild bleibt sichtbar, bis das neue fertig ist; kaputte Dateien werden erkannt und neu gemacht.

## 2026-11-30 09:36 · Sandbox-Pakete speichern in Datenbanken
<!-- commit: 711628f · kind: change -->

- Variablen, Zähler, Logs und Einstellungen von Paketen werden zeilenweise in Datenbanken gespeichert; geschrieben wird nur, was sich geändert hat.
- Ein Paket wählt je Wert mit `"level"`, welche Spiel-Instanzen ihn teilen (nur diese, das Sync-Profil, alle). Andere laufende Instanzen übernehmen Änderungen innerhalb einer Sekunde.
- Alte `sandbox-data/*.json` werden übernommen; die Paketseite warnt, wenn eine Datei an 64 MB heranreicht.

## 2026-11-30 09:15 · Speicher & Sync: Einstellungen zwischen Spiel-Instanzen teilen
<!-- commit: 5d7c67f · kind: new -->

- Neuer Einstellungsbereich **Speicher & Sync**. Jeder Bereich der Einstellungen gilt nur in dieser Instanz, in einem **Sync-Profil** oder überall auf diesem Rechner.
- Profil anlegen, beitreten (dessen Einstellungen übernehmen oder die eigenen mitnehmen) oder verlassen; beim Verlassen bleiben deine Werte.
- Laufende Instanzen übernehmen die Änderungen der anderen innerhalb einer Sekunde.

## 2026-11-30 09:07 · Einstellungen in einer Datenbank
<!-- commit: 89b979b · kind: change -->

- Utilys Einstellungen liegen in `config/utily/utily.db`; geschrieben wird nur, was sich geändert hat. Beim ersten Start werden sie aus `utily.json` übernommen (danach `utily.json.migrated`).
- Ein kopierter Spielordner wird erkannt und bekommt eine eigene ID. Ohne SQLite bleibt es bei `utily.json`. Die Einstellungen zeigen, wo die Daten liegen.

## 2026-11-30 09:00 · Kleinerer Download
<!-- commit: 480380e · kind: change -->

Die Datenbank-Bibliothek enthält nur noch, was Windows, macOS und Linux brauchen; die Mod-Datei schrumpft von 18,5 auf 8 MB.

## 2026-11-30 08:52 · Speicher-Kern mit SQLite
<!-- commit: 0b29719 · kind: change -->

- Utily bringt SQLite für seine Daten mit und fällt auf Dateien zurück, wo es sich nicht laden lässt.
- Schreibvorgänge werden gesammelt und im Hintergrund zusammen erledigt; Datenbanken bekommen eine Größengrenze und eine tägliche Sicherung. Eine Datenbank einer neueren Utily-Version wird nur gelesen.

## 2026-11-30 08:46 · Utily Index: Rückfall bei leeren Bildern
<!-- commit: 601b959 · kind: fix -->

Bleibt das versteckte Bild fünfmal hintereinander leer, nimmt Utily Index wieder die sichtbare Karte.

## 2026-11-30 08:45 · Utily Index zeichnet unsichtbar
<!-- commit: a871ea8 · kind: change -->

- Die Bilder entstehen im Hintergrund in einem versteckten Bild statt auf einer Karte in der Ecke, ein paar alle 3 Ticks, mit Pause unter 30 FPS.
- Nach jedem Neuladen der Ressourcen sieht der Index sofort nach.
- Neues HUD-Element **Utily Index: Ladesymbol** (standardmäßig aus).

## 2026-11-30 08:26 · Seitenleiste: Hoch statt Zurück
<!-- commit: abe6efd · kind: change -->

- Der Eintrag oben in der Seitenleiste geht eine Ebene nach oben, zeigt wohin (Name, Tooltip „Hoch zu …“) und schließt das Menü nie. Esc bleibt Zurück.
- Ein per Taste aus dem Spiel geöffneter Bildschirm führt hoch zur Seite seiner Mod im Menü, sonst zur Mod in der Mod-Liste, sonst zum Menü.
- **API-Revision 7**: `SubPage.up(pageId)`.

## 2026-11-26 19:16 · Mods mit Mixins lassen sich im laufenden Spiel dazunehmen
<!-- commit: 034c0d0 · kind: new -->

- Utilys Live-Engine nimmt jetzt auch Mods dazu, die Minecrafts Code mit Mixins ändern, ohne Neustart: bereits geladene Klassen bekommen die Änderungen alle zusammen (oder keine), die übrigen beim Laden.
- Lässt sich ein Mixin im laufenden Spiel nicht einsetzen, sagt Utily warum, und die Mod wartet auf einen Neustart.

## 2026-11-26 19:13 · Live-Engine: Grundlagen für Mixins zur Laufzeit
<!-- commit: c42ad72 · kind: change -->

Die Schritte davor (Commits c42ad72, 032d558, 1d243c3, e95313a): eine zweite Mixin-Instanz, die nur die Mixins der neuen Mod anwendet, neue Methoden und Felder für bereits geladene Klassen, MixinExtras, Lambdas, die Sperre für verschobenen Code und Rücknahme.

## 2026-11-26 18:05 · Tasten: Esc entfernt die Taste
<!-- commit: 6327bbc · kind: change -->

Beim Belegen entfernt Esc die Taste wie in Minecrafts Steuerung, statt abzubrechen.

## 2026-11-26 17:59 · Sandbox: geänderte Tasten bleiben bei ihrer Regel
<!-- commit: 1df4309 · kind: fix -->

Eine geänderte Taste gehört zum `"name"` der Regel statt zu ihrer Stelle in der Datei und bleibt so, wenn sich das Paket ändert.

## 2026-11-26 17:55 · Sandbox-Tasten auf der Seite Tasten
<!-- commit: 0584921 · kind: new -->

- Die Tasten von Sandbox-Paketen stehen auf der Seite Tasten in der Kategorie „Utily Sandbox“, je Paket, und lassen sich dort ändern; der `"name"` einer Regel ist ihre Beschriftung.
- Der Schalter eines Pakets reagiert nur noch auf den Schalter selbst.

## 2026-11-26 17:40 · Sandbox: Items in Menüs
<!-- commit: 9a2f0c1 · kind: new -->

Neuer Auslöser `item`: Er liest Name und Beschreibung von Items in offenen Menüs (Job-Menü eines Servers, Shop), wenn sie neu sind oder sich ändern; der Wert `menu.title` enthält den Titel des Menüs.

## 2026-11-26 17:19 · Sandbox: Buttons von Paketen
<!-- commit: c7cc564 · kind: new -->

`buttons.json` legt Buttons unter einem Paket auf der Sandbox-Seite an: Beschriftungen, die sich mit den Werten ändern, optional eine Nachfrage vorher und ein Stil.

## 2026-11-26 17:03 · Sandbox-HUD: Farben und Zeilen
<!-- commit: 475c760 · kind: change -->

- Sandbox-HUD-Elemente nehmen ihre Farben aus dem Theme und den HUD-Einstellungen; Farbrollen wie `accent` oder `good`.
- Zeilen können `label` und `visible` haben; Zahlen lassen sich mit Dezimalkomma formatieren (`0,00`).

## 2026-11-26 16:40 · Sandbox: Teilen, Ressourcenpakete, andere Mods, Server
<!-- commit: 0f4b591 · kind: new -->

- Pakete als ZIP exportieren und ZIP-Dateien sicher importieren (nur Textdateien, begrenzte Größe).
- Pakete können mit Ressourcenpaketen kommen (aus, bis du sie einschaltest).
- Andere Mods können Paketen über die API Werte und Ereignisse geben (**Revision 6**).
- Ein Server kann die Sandbox über den Kanal `utily:sandbox` oder einen unsichtbaren Text abschalten; Pakete laufen wieder, wenn du ihn verlässt.

## 2026-11-26 16:25 · Sandbox: Anleitung, Schemas und Beispiele
<!-- commit: 4321d47 · kind: docs -->

- Die Sandbox-Anleitung auf Deutsch und Englisch, im Menü und als Datei im Sandbox-Ordner.
- JSON-Schemas mit VS-Code-Einstellungen, damit der Editor Felder vorschlägt und Fehler markiert.
- Drei Beispielpakete: Grundlagen, Bergbau, Server-Tracker.

## 2026-11-26 16:17 · Sandbox: Zähler und Logs
<!-- commit: adb464a · kind: new -->

- **Zähler** summieren Mengen über die Zeit: `count('name', '1h')` und `rate('name', '10m')`.
- **Logs** sind Tabellen mit Uhrzeit; die Details des Pakets zeigen sie, **Als CSV exportieren** speichert sie für eine Tabellenkalkulation.

## 2026-11-26 16:02 · Sandbox: was der Server zeigt
<!-- commit: b259f7f · kind: new -->

- Auslöser für Chatzeilen, Actionbar, Titel, Untertitel und Bossbars (mit Mustern), für Blöcke, die du abbaust oder setzt, und für Items aus Kisten.
- Seitenleiste, Tabliste und Bossbars lassen sich in Formeln lesen; Muster-Funktionen haben ein Zeitlimit.

## 2026-11-26 14:52 · Utily Sandbox
<!-- commit: 0ad59bf · kind: new -->

- Neuer Teil **Utily Sandbox** (aus, bis du ihn einschaltest): eigene HUD-Elemente, Tracker und kleine Logik aus JSON-Dateien in `config/utily/sandbox`.
- Jeder Ordner ist ein Paket mit Formeln, Variablen je Server, Welt oder Sitzung, HUD-Elementen und Regeln.
- Die Sandbox-Seite listet die Pakete mit ihren Problemen, Einstellungen, Variablen und allen Werten, die Formeln lesen können, und legt ein Beispielpaket an. Pakete lesen nur, was du selbst siehst.

## 2026-11-26 12:47 · Texte-Seite nach Paket, Hover-Texte, Details je Version
<!-- commit: 47c3c05 · kind: change -->

- Die Texte-Seite sortiert Texte nach ihrem Paket (Mods, LabyMod-Addons, Ressourcenpakete, Sonstige), mit Anzahl; „Alle Texte zurücksetzen“ sitzt fest unten.
- Utilys Teile im Mod-Manager haben eigene Hover-Texte.
- Jede Version in der Liste hat einen Knopf für Details & Verlauf.

## 2026-11-26 12:24 · Index in voller Auflösung; Einstellungen und Texte überarbeitet
<!-- commit: 438d8e0 · kind: change -->

- 3D-Items und Blöcke werden direkt in Bildgröße gezeichnet statt gestreckt; die Bilder werden neu gemacht.
- Ist Utily Index aus, zeigen Bilder ein Fragezeichen.
- Einstellungen: Daten und Entwicklermodus unter den Kacheln, rechts der Changelog. Die Texte-Seite bekommt Suche, Filter-Chips und rechts die Liste.

## 2026-11-26 12:00 · Bildgrößen, Entwicklermodus, Index und API abschaltbar
<!-- commit: 8dd7ab0 · kind: change -->

- Bilder in passender Größe: flache Items 16 px, 3D-Items und Blöcke 64 px, Effekte 18 px, Mobs 128 px.
- Der **Entwicklermodus** zeigt eine Kategorie Developer Tools mit Texten und einer API-Übersicht.
- Utily API steht unter Utily; Utily Index und die API lassen sich nach einer Warnung abschalten.

## 2026-11-26 11:39 · Einstellungen mit Seitenleiste
<!-- commit: b3950ed · kind: change -->

- Die Einstellungsbereiche stehen in einer Seitenleiste mit einklappbaren Kategorien; die Startseite behält die Kacheln, rechts den Changelog.
- „Version und Changelog“ zeigt alle Versionen; „Details & Verlauf“ öffnet als Unterseite.
- API: `SubPage.group`, `itemAlone` und `PageBuilder.fill`.

## 2026-11-26 11:34 · Items ohne Welt
<!-- commit: 93ec2ec · kind: fix -->

Items, die sich nicht zeichnen lassen (etwa im Hauptmenü), nehmen ihr Bild aus Utily Index; Blöcke ohne Item nehmen das Bild des gleichnamigen Items.

## 2026-11-26 11:13 · Gespeicherte Views: Taste in der Zeile
<!-- commit: 17dba9b · kind: change -->

Die Taste, die eine gespeicherte Blickrichtung lädt, steht jetzt in der Zeile dieser View links von „Laden“ statt in einer eigenen Zeile.

## 2026-11-26 11:12 · HUD-Seite: einklappbare Kategorie je Mod
<!-- commit: 6137a9b · kind: change -->

- Zuerst kommen Utilys Elemente, dann bekommt jede Mod mit Elementen eine eigene Kategorie mit Icon und Tags.
- Jede Kategorie klappt per Klick auf ihren Kopf auf und zu; Utily merkt sich das.

## 2026-11-26 11:10 · Menü öffnet dort, wo du es geschlossen hast
<!-- commit: e513f33 · kind: new -->

In einer Spielsitzung öffnet das Menü genau dort, wo es geschlossen wurde: Seite, Unterseite, Unter-Bildschirme wie der Changelog und die Scrollposition. Eine Taste, die das Menü schließt, öffnet es nicht gleich wieder.

## 2026-11-26 11:09 · Tasten lösen zuverlässig aus
<!-- commit: 86710bb · kind: fix -->

- Eine Taste ohne Strg, Umschalt oder Alt löst auch aus, während einer davon für etwas anderes gehalten wird, etwa Strg zum Sprinten, solange keine Taste mit genau diesen Modifikatoren belegt ist.
- Belegte Tasten werden zusätzlich jeden Tick geprüft, damit sie auch funktionieren, wenn eine andere Mod das Tasten-Ereignis zuerst bekommt.
- Maustasten beachten jetzt Strg, Umschalt und Alt.

## 2026-11-26 11:06 · Details & Verlauf neben den Tags
<!-- commit: fd45dc6 · kind: change -->

Im Changelog sitzt der Knopf „Details & Verlauf“ oben rechts bei einer Version, neben Titel und Tags; seine Unterkante liegt auf einer Linie mit den Tags.

## 2026-11-26 11:05 · Utily Index erstellt seine Bilder
<!-- commit: 39e217d · kind: new -->

- Bilder aller Items, Effekte und Mobs entstehen im Spiel: Eine kleine Karte zeichnet jedes Ding auf Schwarz und auf Weiß, und das fertige Bild liefert Farbe und Transparenz.
- Jedes Bild wird einmal als WebP gespeichert; jede Minecraft-Version und Paketauswahl hat eine eigene Liste.
- Items werden überall aus diesen Bildern gezeichnet; solange ein Bild fehlt, live.
- Neuer Einstellungsbereich „Utily Index“ mit Fortschritt, Schalter, „Alle neu erstellen“, dem Ordner und einer durchsuchbaren Übersicht.

## 2026-11-26 08:01 · Utily Index: Paket, IDs aller Versionen, API
<!-- commit: d7a254f · kind: api -->

- Neues Paket „Utily Index“, gelistet unter Utily.
- Der Build liest die IDs von Items, Blöcken, Effekten und Entities jeder unterstützten Minecraft-Version; die Jar enthält die erste vollständig und die anderen als Änderungen.
- Eigener verlustfreier WebP-Encoder.
- Neue API `IndexRegistry` (Revision 5).

## 2026-11-26 07:51 · Einstellungen als Kacheln
<!-- commit: 47d8734 · kind: change -->

Die Einstellungen beginnen mit einer Kachel je Bereich, passen ohne Scrollen auf einen Bildschirm und öffnen jeden Bereich als Unterseite in fester Reihenfolge.

## 2026-11-26 07:49 · Details & Verlauf: festes linkes Panel
<!-- commit: 1ff4c55 · kind: change -->

Auf der Detailseite hat das linke Panel eine feste Höhe: Kopf und Knöpfe bleiben stehen, nur der Text scrollt.

## 2026-11-26 07:47 · Mod Manager repariert
<!-- commit: 4a52085 · kind: fix -->

- Teile einer Mod erscheinen nur zusammen mit ihrer Mod.
- „Alle“ zeigt jede Mod.
- Eine Jar, die nur eine andere Mod einpackt, erscheint als diese Mod.
- „Nach Neustart“ nur, wenn sich wirklich etwas ändert.
- Addons stehen normal in der Liste und zusätzlich unter Utily.

## 2026-11-26 07:45 · Kategorie-Knöpfe klappen nur noch auf
<!-- commit: 0f47c43 · kind: api -->

Ein Kategorie-Knopf in der Seitenleiste öffnet kein Untermenü mehr, er klappt seine Seiten auf und zu. Mods können ihn stattdessen eine Seite im Inhaltsbereich zeigen lassen (`UiRegistry.groupPage`, Revision 5).

## 2026-11-26 07:44 · Item-Fehler im Log, Benachrichtigungs-Vorschau sichtbar
<!-- commit: 81cd076 · kind: fix -->

- Kann ein Item nicht gezeichnet werden, steht der Grund einmal im Log.
- Die Vorschau des Benachrichtigungs-Feeds im HUD-Editor ist wieder sichtbar.

## 2026-11-26 07:15 · Changelog mit Details und Verlauf
<!-- commit: 7136a5f · kind: new -->

Jede Version kann jetzt neben der Kurzfassung eine ausführliche Beschreibung und einen Verlauf haben.

- Changelog und Neuigkeiten-Popup zeigen weiter die Kurzfassung.
- **Details & Verlauf** öffnet eine eigene Seite: links alles über die Version (Bild, Eckdaten, ausführliche Beschreibung), rechts jede Änderung als Zeitleiste, nach Tagen gruppiert und durchsuchbar.
- Jede Änderung zeigt ihre Art (Neu, Geändert, Fehlerbehebung, API, Doku), Datum, Uhrzeit und Commit.
- Die Suche im Changelog findet auch Änderungen im Verlauf und führt direkt dorthin.
- Für diese Version wurden Verlauf und Beschreibung vollständig nachgetragen.

## 2026-11-26 07:07 · Absturz beim Start behoben
<!-- commit: b3ede68 · kind: fix -->

Der vorige Entwicklungsstand konnte direkt beim Start abstürzen, während er die Themes lud. Die Werte für die Knöpfe wurden gelesen, bevor Utily sie angelegt hatte. Die Reihenfolge ist korrigiert, und die übrigen Teile, die beim Start laden, wurden auf denselben Fehler geprüft.

## 2026-11-26 06:57 · Themes, HUD-Baukasten, Items und Registrierungen (API-Revision 4)
<!-- commit: ab4bd3a · kind: new -->

**Themes und Texte**

- Alle Farben und Abstände von Utilys Oberfläche kommen jetzt aus einem Theme statt fest aus dem Code.
- Eingebaute Themes: Ore, Dark / OLED, Light, Hoher Kontrast und Classic.
- Eigene Themes mit Live-Editor, ein eigenes Theme fürs HUD, Import und Export.
- Jeden Text des Spiels ändern, je Sprache.
- Neue Seite „Themes und Texte“ in den Einstellungen.

**HUD**

- Neuer Baukasten, um HUD-Elemente im Theme des Spielers zu zeichnen (HudKit, HudBox, Animationen, Kartenstapel).
- HUD-Elemente können Einstellungen mit denselben fertigen Optionen wie Seiten haben.
- Ein Benachrichtigungs-Feed als HUD-Element.

**Items**

- Items lassen sich überall zeichnen, auch im Titelbildschirm ohne Welt.
- Item-Raster, Item-Slot und Item-Auswahl für Seiten; neue Optionen für geheime Texte, Items, Tasten und Listen.

**Registrierungen für andere Mods**

- Bildschirme und Dialoge, Ergänzungen für Container-Bildschirme, Benachrichtigungen, Tooltip-Zeilen, Tastenaktionen, Symbole, Markierungen in der Welt und Suchergebnisse.
- Das Menü hat ein Suchfeld bekommen.
- Utily-Bildschirme schließen jetzt eine offene Kiste richtig, bevor sie öffnen.

**Doku**: neue Seiten zu HUD-Design, Items, Themes und Registrierungen, auf Englisch und Deutsch.

## 2026-11-26 05:36 · Seitengruppen, Seitenoptionen und Vorlagen (API-Revision 3)
<!-- commit: ebd28b2 · kind: api -->

- Seiten anderer Mods stehen in Gruppen zusammen, standardmäßig pro Mod; eine Mod mit mehreren Seiten bekommt einen aufklappbaren Eintrag.
- Neue Seitenoptionen: Gruppe, Sichtbarkeit, Badge, Tooltip und was beim Öffnen oder Schließen einer Seite passiert.
- Fertige Optionen (An/Aus, Prozent, Lautstärke, Sekunden, Blöcke, Anker und mehr), die Mods ändern, verschieben und entfernen können.
- Seitenvorlagen: Einstellungen mit Suche und Zurücksetzen, Listen mit Details, Infos aus der `fabric.mod.json` und Übersichten mit Live-Kacheln.
- Fehler in Seiten und Optionen anderer Mods werden abgefangen; Seiten live ausgeschalteter Mods sind ausgeblendet.
- **HUD**: Ein Element, das beim Messen oder bei seiner Vorschau einen Fehler wirft, bekommt einen Platzhalter, statt den HUD-Editor abstürzen zu lassen, und wird dort markiert.
- Doku: eine neue Seite zu Seitenvorlagen.

## 2026-11-26 04:27 · HUD-Editor, Addons, Mod-Einstellungen und sicheres Umschalten des Mod Managers
<!-- commit: d1aa06b · kind: new -->

**HUD**

- Die HUD-Seite ist neu aufgebaut: Utilys Elemente und die anderer Mods getrennt, eine Vorschau unter jedem Namen, rechts Position, Aussehen und Einstellungen.
- HUD-Editor: Auswahl per Klick, Pfeiltasten verschieben um 1 Pixel (mit Umschalt bis zur nächsten Rasterlinie), ein Raster von 2 bis 32 Pixeln, Einrasten an anderen Elementen und der Bildschirmmitte, Alt zum freien Platzieren, G schaltet das Einrasten um.

**Mods**

- Addons: Mods können sich als Utily-Addon melden; sie werden markiert und bekommen einen eigenen Abschnitt in den Einstellungen.
- Die Einstellungen anderer Mods (Cloth Config, YACL und weitere) öffnen als Seiten in Utily, nach Kategorien sortiert und automatisch gespeichert.

**Changelog**: Versionshinweise mit Bildern und das Neuigkeiten-Popup; Beschreibungen können animierte GIF- und WebP-Bilder und MP4-Videos zeigen.

**Hotwire**

- Die Wahl des Mod Managers arbeitet jetzt an den echten Dateien. Ausstehende Änderungen überstehen einen Absturz und werden beim Beenden und früh beim nächsten Start geprüft, damit Hotwire nie läuft, während Utily gewählt ist.
- In LabyMod startet Utily das Spiel über den Launcher neu und warnt, wenn die Instanzordner nicht mehr verknüpft sind.
- Die Auswahlliste empfiehlt Utily mit einem Stern.

**Doku**: die API-Dokumentation auf Englisch und Deutsch.

## 2026-11-25 07:37 · System-Mods, Modrinth-Kategorien, Profile und Modpacks
<!-- commit: 14bdd1b · kind: new -->

- Minecraft, Fabric Loader, Fabric API, MixinExtras und Utily heißen jetzt **System**-Mods. Sie lassen sich nie abschalten und haben eine kurze Erklärung. Andere gesperrte Mods sind **Eingebaut** oder **Extern**.
- Die Modrinth-Kategorien installierter Mods erscheinen als übersetzte Tags, mit Filter.
- **Profile**: gespeicherte Mod-Sätze, auf Wunsch mit Utilys Einstellungen. Laden schaltet sofort um, wo es geht, und benötigte Mods kommen mit. Jedes Profil kann eine eigene Taste haben.
- **Modpacks** von Modrinth werden als Profil installiert; vorhandene Mods werden wiederverwendet und Konfigurationsdateien beim ersten Laden übernommen.
- Downloads laufen auf eigenen Threads, mehrere Downloads blockieren sich nicht mehr gegenseitig.

## 2026-11-25 07:18 · Utily-Knopf im Titelbildschirm und neues Logo
<!-- commit: ba30d82 · kind: change -->

- Im Titelbildschirm sitzt der Utily-Knopf jetzt neben den kleinen Symbol-Knöpfen und ist selbst ein Symbol, mit eigener Hover-Ansicht.
- Das Pausenmenü behält seinen kleinen Knopf oben rechts.
- Dasselbe Pixel-Bild ist Utilys neues Logo.

## 2026-11-25 07:01 · Erster Stand: Ore-UI-Menü, HUD, Blickrichtung, Eingabe-Sperre und Mod Manager
<!-- commit: 3470c30 · kind: new -->

- Utilys eigene Oberfläche nach den Regeln von Ore UI, mit einer API für HUD-Elemente und Seiten anderer Mods.
- **Blickrichtung**: genau setzen, speichern und per Taste laden.
- **Eingabe-Sperre** für Maus- und Tasteneingaben im Spiel.
- **Mod Manager** mit Modrinth: Suche, Details, Installation und Updates.
- **Tasten-Seite** für die Tasten von Utily, Minecraft und anderen Mods.
- Utilys eigene Technik, um Mods ohne Neustart ein- und auszuschalten.
- Builds für Minecraft 1.21.11, 26.1.2, 26.2 und 26.3.
