Utily 1.0.0 ist die erste Version. Diese Seite erklärt alles, was sie mitbringt, nach Bereichen. Die Kurzfassung im Changelog und im Popup nennt nur das Wichtigste.

## Menü und Aussehen

- Utily hat ein eigenes Menü im Stil von Minecrafts Ore UI: links eine Seitenleiste mit allen Seiten, in der Mitte der Inhalt, rechts die Details.
- Utily zeichnet seine Texte in einer eigenen Schrift, damit sie mit jedem Ressourcenpaket gleich aussehen.
- Im Titelbildschirm ist Utily ein kleiner Symbol-Knopf neben den anderen Symbol-Knöpfen, im Pausenmenü sitzt er oben rechts. Beides funktioniert auch in LabyMod.
- Ein **Suchfeld** oben in der Seitenleiste findet Seiten, HUD-Elemente, Themes und Tasten. Mods können eigene Treffer ergänzen.
- Öffnet sich ein Utily-Bildschirm, während eine Kiste oder ein anderer Container offen ist, schließt Utily den Container vorher richtig.
- Das Menü öffnet genau dort, wo du es geschlossen hast: in derselben Spielsitzung samt Unterseite, Unter-Bildschirmen und Scrollposition, nach einem Neustart auf der zuletzt genutzten Seite.
- Die **Einstellungen** beginnen mit einer Kachel je Bereich und rechts dem neuesten Changelog; jeder Bereich öffnet als Unterseite mit einer Seitenleiste aus einklappbaren Kategorien (Allgemein, Aussehen, HUD und im Entwicklermodus Developer Tools).
- Der Eintrag oben in der Seitenleiste geht eine Ebene **hoch** und zeigt wohin; er schließt das Menü nie, Esc bleibt Zurück. Ein per Taste aus dem Spiel geöffneter Bildschirm führt hoch zur Seite seiner Mod.
- Der **Entwicklermodus** (Einstellungen → Allgemein) bringt Developer Tools: die Texte-Seite und eine Übersicht der API.
- Ein Kategorie-Knopf in der Seitenleiste klappt seine Seiten nur auf und zu.

## Utily Index

- Utily Index kennt jedes **Item, jeden Block, jeden Statuseffekt und jeden Mob** des Spiels und aller Mods, dazu die Minecraft-Versionen, in denen es jede Vanilla-ID gibt. Es steht als eigenes Paket unter Utily.
- Die **Bilder entstehen auf deinem Rechner**, im Spiel, unsichtbar im Hintergrund: ein paar alle 3 Ticks, mit Pause unter 30 FPS. Items und Effekte entstehen überall, auch im Hauptmenü; Mobs, sobald eine Welt offen ist. Utily liefert keine Minecraft-Texturen mit. Ein HUD-Element kann dabei ein Ladesymbol zeigen (standardmäßig aus).
- Die Bilder haben passende Größen (flache Items 16 px, 3D-Items und Blöcke 64 px in voller Auflösung, Effekte 18 px, Mobs 128 px).
- Die Bilder **folgen deinen Ressourcenpaketen**. Nach jedem Neuladen der Ressourcen rechnet Utily aus, woraus jedes Bild entsteht, und zeichnet nur neu, was sich wirklich geändert hat; das alte Bild bleibt, bis das neue fertig ist. Spiel-Instanzen mit gleichem Aussehen teilen sich die Bilder, kaputte Dateien werden neu gemacht.
- **Items von Servern**: Auf Servern merkt sich Utily die Items mit eigenem Modell, die du siehst (Item-Modell, Custom Model Data, Köpfe mit eigenem Skin; nur solche, die das Paket des Servers wirklich anders zeichnet), mit einem Bild vom echten Item. Sie bleiben je Server gemerkt, höchstens 10000, auch wenn der Server sein Paket für eine neue Season wechselt. Die Index-Seite filtert sie nach Art und danach, wo du sie gesehen hast, zeigt Item-Modell und Custom Model Data, schaltet das ab und löscht sie; die Suche findet auch Text in ihrer Lore, `cmd:` und `model:`.
- Utily zeichnet Items überall aus diesen Bildern, dadurch sehen sie im Hauptmenü und in einer Welt gleich aus.
- **Einstellungen → Utily Index** zeigt den Fortschritt, schaltet die Bilder ein und aus, erstellt sie neu, öffnet den Ordner und lässt dich alles durchsuchen; beim Zeigen siehst du die Versionen, ein Klick kopiert die ID.

## Themes und Texte

- Alle Farben, Abstände, die Eckenform, der Textschatten und die Schrift kommen aus einem **Theme**.
- Fünf Themes sind eingebaut: **Ore** (Standard), **Dark / OLED**, **Light**, **Hoher Kontrast** und **Classic** (Minecraft-Schrift mit Schatten).
- Aus jedem davon kannst du **eigene Themes** machen. Der Theme-Editor zeigt jede Änderung sofort und speichert von selbst.
- Das **HUD kann ein eigenes Theme** haben, anders als das Menü.
- Themes lassen sich als kleine JSON-Dateien **exportieren und importieren**, zum Beispiel um sie mit Freunden zu teilen.
- **Jeden Text des Spiels** kannst du ändern, je Sprache: die von Utily, von Minecraft und von anderen Mods. Die Texte-Seite (im Entwicklermodus) sortiert sie nach ihrem Paket, mit Suche und Filtern.
- Themes können eigene **HUD-Farb-Tags** haben (Ore bringt gold, silver, rare und mehr) für HUD-Elemente und Sandbox-Pakete.

## Mod Manager

- Mods, Ressourcenpakete, Shader, Datenpakete und Modpacks von Modrinth **suchen, installieren und updaten**, mit Details, Bildern, Versionen und den Änderungen jeder Version.
- Mods **ein- und ausschalten**, viele davon sofort ohne Neustart. Utilys Live-Engine nimmt auch Mods dazu, die das Spiel mit Mixins ändern; geht das nicht, sagt sie warum, und die Mod wartet auf einen Neustart. Mods, die einen Neustart brauchen, sind markiert.
- Utily Index und Utily API lassen sich nach einer Warnung abschalten.
- Minecraft, Fabric Loader, Fabric API, MixinExtras und Utily sind **System**-Mods: Sie lassen sich nie abschalten, ein kurzer Text erklärt warum. Andere Mods, die sich nicht schalten lassen, heißen **Eingebaut** oder **Extern**.
- Die **Modrinth-Kategorien** deiner Mods erscheinen als übersetzte Tags, nach denen du filtern kannst.
- Downloads laufen nebeneinander, ohne sich gegenseitig zu blockieren.
- Teile einer Mod (etwa ihr API-Modul) stehen nur unter ihrer Mod, „Alle“ zeigt wirklich jede Mod, und eine Jar, die nur eine andere Mod einpackt, erscheint als diese eine Mod.
- „Nach Neustart“ erscheint nur, wenn ein Neustart wirklich etwas ändert.
- Ein Addon steht als normale Mod in der Liste und zusätzlich noch einmal unter Utily.
- Die **Mod-Details** haben die Seiten Über, Infos und Versionen.
- **Mod-Einstellungen**: Die Einstellungen vieler anderer Mods (Cloth Config, YACL und weitere) öffnen als eigene Seite in Utily, nach Kategorien sortiert und automatisch gespeichert.

## Profile und Modpacks

- Ein **Profil** ist ein gespeicherter Satz Mods, auf Wunsch mit Utilys Einstellungen. Beim Laden schaltet Utily die Mods sofort um, wo es geht, und benötigte Mods kommen mit.
- Jedes Profil kann **eine eigene Taste** haben.
- **Modpacks von Modrinth** werden als Profil installiert. Mods, die du schon hast, werden wiederverwendet, und die Konfigurationsdateien des Packs werden beim ersten Laden übernommen.

## HUD

- Die **HUD-Seite** zeigt zuerst Utilys Elemente und dann die Elemente jeder anderen Mod in einer eigenen Kategorie, jeweils mit einer Vorschau unter dem Namen; jede Kategorie klappt auf und zu. Rechts stellst du Position, Aussehen und die eigenen Einstellungen des Elements ein.
- Im **HUD-Editor** platzierst du Elemente per Klick und Ziehen:
  - Pfeiltasten verschieben um 1 Pixel, mit Umschalt bis zur nächsten Rasterlinie
  - ein Raster von 2, 4, 8, 16 oder 32 Pixeln ab dem Anker des Elements
  - Elemente rasten an anderen Elementen und an der Bildschirmmitte ein
  - mit gedrückter Alt-Taste frei platzieren, G schaltet das Einrasten um
- Ein **Benachrichtigungs-Feed** zeigt Karten von Utily und anderen Mods; du platzierst und gestaltest ihn wie jedes andere HUD-Element.
- **Sichtbar je Bildschirm**: Für alle Elemente und für jedes einzeln wählst du, ob es bei offenem Chat, über Inventaren und Containern (über dem Menü gezeichnet) und in anderen Menüs sichtbar ist.
- **Farben**: Jedes Element hat Hauptfarbe, Zweitfarbe, Akzent und Fett, jeweils eine Theme-Rolle, ein Farb-Tag des Themes oder eine feste Farbe. Text lässt sich im MiniMessage-Stil auszeichnen (`<b>`, `<gold>`, `<#FF8800>` …).
- **Inventar-Elemente** erscheinen nur, während ein Menü mit Slots offen ist, direkt daneben (dein Inventar, Container, beides oder Menüs mit einem Titel). Der Stift unten links im Inventar verschiebt sie.
- **Befehlsknöpfe**: Ein Klick sendet einen Befehl und sonst nichts (das „/“ ist fest, höchstens einer pro Sekunde, der Tooltip zeigt ihn vorher; Platzhalter wie `{hand.id}` oder `{player}`). Befehle von Sandbox-Paketen fragen vor dem ersten Ausführen; du kannst einen eigenen Befehl eintragen.
- Das Element **Eigener Befehl** ist ein Knopf mit Icon (auch „aus meiner Hand“), optional Text und einem Befehl; beliebig viele.
- Wirft ein Element einer anderen Mod einen Fehler, bekommt es eine Ersatzgröße oder „Keine Vorschau“, statt den Editor abstürzen zu lassen, und wird dort markiert.

## Tasten, Blickrichtung und Eingabe-Sperre

- Die **Tasten-Seite** zeigt die Tasten von Utily, Minecraft und anderen Mods an einem Ort. Tasten können Strg, Umschalt und Alt nutzen, Konflikte werden angezeigt.
- Tasten lösen zuverlässig aus: auch wenn Strg, Umschalt oder Alt gerade für etwas anderes gehalten wird (Sprinten, Schleichen) und auch, wenn eine andere Mod das Tasten-Ereignis zuerst bekommt. Maustasten können ebenfalls Strg, Umschalt und Alt nutzen.
- **Blickrichtung**: deine Blickrichtung genau setzen, Richtungen speichern und per Taste laden; die Taste steht in der Zeile jeder gespeicherten Richtung, links von „Laden“.
- **Sichtfeld**: Effekte (Tempo, Langsamkeit, Sprinten, Fliegen, Wasser, Lava) können das Sichtfeld so lassen, wie du es eingestellt hast; Fernrohr, Zoom-Mods und auf Wunsch der Bogen zoomen weiter.
- Die **Eingabe-Sperre** schaltet ausgewählte Maus- und Tasteneingaben im Spiel ab, etwa das Umsehen oder Angreifen. Menüs bleiben immer bedienbar.
- Beim Belegen entfernt Esc die Taste wie in Minecrafts Steuerung. Tasten von Sandbox-Paketen haben eine eigene Kategorie und lassen sich dort ändern.

## Inventar

- Utily erkennt, warum sich deine Items geändert haben: aufgehoben, weggeworfen, hergestellt, aus einem Container genommen oder eingelagert, kaputtgegangen, verbraucht oder anderes. Änderungen in einem offenen Menü zählen beim Schließen.
- **Container-Gedächtnis** (standardmäßig an): was in den Kisten, Fässern, Shulkerkisten, Trichtern und Werfern war, die du geöffnet hast, je Server, Dimension und Position, nur auf diesem Rechner.
- **Einstellungen → Inventar**: der Schalter, wie viele Container auf diesem Server gemerkt sind, Vergessen, der zuletzt geöffnete Container und dein Inventar als Slots.
- Nichts kann Items anklicken oder verschieben: Mods und Pakete lesen nur.

## Utily Sandbox

- Ein Teil, der aus ist, bis du ihn einschaltest: eigene HUD-Elemente, Tracker und kleine Logik aus JSON-Paketen in `config/utily/sandbox`, ohne eine Mod zu programmieren.
- Pakete haben **Formeln**, **Variablen** (je Server, Welt oder Sitzung), **Einstellungen**, **HUD-Elemente** (Zeilen oder Bausteine mit Items, Balken und Item-Rastern), **Regeln** (alle paar Sekunden, Tasten, Chatzeilen, Titel, Bossbars, abgebaute und gesetzte Blöcke, Items in Menüs, aufgehoben, weggeworfen, hergestellt, Container, Haltbarkeit …), **Zähler** mit Zeitfenstern, **Logs** mit Tabelle und CSV-Export, **Buttons** und eine eigene **Seite**.
- Die Sandbox-Seite zeigt die Pakete mit ihren Problemen, Einstellungen, Variablen, Zählern und Logs, alle Werte, die Formeln lesen können, die Anleitung und vier Beispielpakete (Grundlagen, Bergbau, Server-Tracker, Inventar).
- Pakete lassen sich als ZIP teilen und können mit Ressourcenpaketen kommen (aus, bis du sie einschaltest). VS Code schlägt Felder über die JSON-Schemas vor, die Utily in den Ordner legt.
- Pakete lesen nur, was du selbst siehst. Ein Server kann die Sandbox abschalten.

## Speicher & Sync

- Utily speichert seine Einstellungen in Datenbanken (SQLite, Dateien als Rückfall); geschrieben wird nur, was sich geändert hat, mit täglicher Sicherung.
- **Einstellungen → Speicher & Sync**: Jeder Bereich der Einstellungen gilt nur in dieser Spiel-Instanz, in einem **Sync-Profil** oder überall auf diesem Rechner. Laufende Instanzen übernehmen die Änderungen der anderen innerhalb einer Sekunde.
- Sandbox-Pakete wählen je Wert, welche Instanzen ihn teilen.

## Changelog

- Utily zeigt seinen **Changelog** mit einem Bild zu jeder Version und beim ersten Betreten einer Welt nach einem Update ein **Neuigkeiten-Popup**.
- Changelog und Popup zeigen die **Kurzfassung**. **Details & Verlauf** (neben den Tags der Version) öffnet diese Seite: links alles über die Version, wobei Kopf und Knöpfe stehen bleiben und nur der Text scrollt, rechts jede einzelne Änderung auf dem Weg dorthin.
- Beschreibungen können Bilder, animierte GIF- und WebP-Bilder und MP4-Videos zeigen.

## Für Mod-Entwickler

Utily hat eine API, mit der andere Mods ihre Oberfläche in Utily bringen. Sie steht jetzt auf **Revision 10**:

- **Seiten und Gruppen**: eigene Seiten in Utilys Menü, nach Mod gruppiert, mit Optionen wie Badges, Tooltips und Sichtbarkeit.
- **Fertige Optionen und Seitenvorlagen**: Einstellungen mit Suche und Zurücksetzen, Listen mit Details, Info-Seiten und Übersichten mit Live-Kacheln.
- **HUD**: HUD-Elemente, ein Baukasten, der im Theme des Spielers zeichnet (HudKit, HudBox), Animationen und Einstellungen für jedes Element.
- **Items**: jedes Item überall zeichnen, auch ohne Welt, dazu Item-Raster, Slots und eine Item-Auswahl.
- **Registrierungen**: Bildschirme und Dialoge, Ergänzungen für Container-Bildschirme, Benachrichtigungen, Tooltip-Zeilen, Tastenaktionen, Symbole, Markierungen in der Welt und Suchergebnisse.
- **Addons**: Eine Mod kann sich in ihrer `fabric.mod.json` als Utily-Addon melden; sie wird dann markiert und in einem eigenen Abschnitt gezeigt.
- **Utily Index** (Revision 5): jedes Item, jeder Block, Effekt und Mob mit Bild und den Versionen, in denen es ihn gibt; Kategorie-Knöpfe können eine eigene Seite zeigen. Items von Servern seit Revision 8.
- **Sandbox** (Revision 6): Sandbox-Paketen Werte und Ereignisse deiner Mod geben.
- **Navigation** (Revision 7): `SubPage.up` für den Hoch-Eintrag.
- **Server-Items** (Revision 10): Item-Modell, Custom Model Data und wo ein Item gesehen wurde.
- **HUD und Inventar** (Revision 9): Sichtbarkeit je Bildschirm, Theme-Farben und Auszeichnung, Bausteine (Text mit Auszeichnung, Balken, Stacks, Item-Raster, Icons), Inventar-Elemente und Befehlsknöpfe; Inventar und offenes Menü mit Item-Abfragen lesen, Änderungen mit Grund, das Container-Gedächtnis und Inventar-Slots für Seiten.
- Fehler im Code anderer Mods werden abgefangen: Nur dieser Teil wird abgeschaltet, der Rest läuft weiter.
- Die Dokumentation gibt es auf Englisch und Deutsch.

## Minecraft-Versionen

- Utily läuft auf Minecraft **1.21.11, 26.1.2, 26.2 und 26.3** mit Fabric.

## Hotwire

- Ist auch Hotwire installiert, fragt Utily einmal, welchen Mod Manager du nutzen willst; Utily ist als Empfehlung markiert. Ändern kannst du das später in den Einstellungen.
- Die Wahl wird an den echten Mod-Dateien umgesetzt. Ausstehende Änderungen überstehen einen Absturz, Utily prüft sie beim Beenden und früh beim nächsten Start und startet bei Bedarf einmal neu, damit Hotwire nie läuft, während Utily gewählt ist.
- In LabyMod startet Utily das Spiel über den Launcher neu und warnt, wenn die Instanzordner nicht mehr verknüpft sind.
