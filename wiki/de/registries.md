# Registrierungen

Seit Revision 4 kann eine Mod fast jeden Teil ihrer Client-Oberfläche an Utily übergeben: Bildschirme, Dialoge, Ergänzungen von Container-Bildschirmen, Benachrichtigungen, Tooltip-Zeilen, Tastenaktionen, Symbole, Markierungen in der Welt und Suchergebnisse. Utily zeichnet alles im Theme des Spielers, speichert, was gespeichert werden muss, und läuft weiter, wenn der Code einer Mod einen Fehler wirft: Der Fehler wird einmal geloggt, der Spieler sieht einen kurzen Hinweis, und nur dieser Teil wird abgeschaltet. Teile einer Mod, die live ausgeschaltet wurde, sind ausgeblendet.

Jeder `register`-Aufruf gibt eine `Registration` zurück; `unregister()` entfernt den Teil wieder. Alle IDs tragen deine Mod-ID als Namensraum.

## Bildschirme

`api.ui().registerPages(id, ctx -> SubPage)` registriert einen Bildschirm im Aufbau von Utilys Menü: Die Seitenleiste zeigt die Einträge der Unterseite, rechts stehen ihr Inhalt und der Detailbereich. `api.ui().registerScreen(id, ctx -> UiScreen)` registriert einen beliebigen eigenen `UiScreen`. Geöffnet werden sie von überall mit `api.ui().open(id, args)`; `ctx.string("key", fallback)`, `ctx.integer(...)` und `ctx.flag(...)` lesen die Argumente.

```java
api.ui().registerPages("mymod:storage", ctx -> SubPage.of("mymod:storage", "Lager", Icons.CHEST)
        .item("Items", Icons.CHEST, page -> itemsPage(page, ctx.string("item", null)))
        .item("Einstellungen", Icons.GEAR, page -> settingsPage(page)));
api.ui().open("mymod:storage", Map.of("item", "minecraft:diamond"));
```

Ein Menüeintrag, der so einen Bildschirm statt einer Seite öffnet: `Pages.page("mymod:open", "Lager").opens("mymod:storage").register()`. Wird ein Utily-Bildschirm geöffnet, während eine Kiste offen ist, schließt Utily die Kiste vorher richtig.

## Dialoge

`Dialogs` in `dev.utily.api.ui` öffnet Dialoge über dem aktuellen Bildschirm:

| Aufruf | Dialog |
| --- | --- |
| `info(title, text)` | Eine Meldung mit OK. |
| `confirm(title, text, label, destructive, onConfirm)` | Ja / Abbrechen; `destructive` färbt den Knopf rot. |
| `prompt(title, label, initial, value -> ...)` | Ein Textfeld. |
| `choose(title, options, index -> ...)` | Eine Liste zum Auswählen. |
| `pickItem(title, current, id -> ...)` | Die Item-Auswahl (siehe [Items](items.md)). |
| `custom(title, width, page -> ...)` | Eigener Inhalt, gebaut mit `PageBuilder`. |
| `contextMenu(entries)` | Ein Popup-Menü an der Maus; `MenuEntry.of(label, icon, action)`, `separator()`, `.disabled()`, `.destructive()`. |

## Container-Overlays

`api.overlays().register(id, placement, overlay)` ergänzt jeden Container-Bildschirm (Kisten, Öfen, das Inventar; nicht das Kreativ-Inventar). Platzierungen: `ABOVE_LEFT`, `ABOVE_RIGHT`, `BELOW_LEFT`, `BELOW_RIGHT`, `LEFT`, `RIGHT`. Overlays aller Mods an einer Platzierung reihen sich in der Reihenfolge ihrer Registrierung nebeneinander.

Ein `ContainerOverlay` gibt aus `build(info)` eine `HudBox` zurück (null = nichts für diesen Bildschirm). Optional: `tooltip(info, x, y)` für Zeilen, solange die Maus darüber ist, `click(info, x, y, button)` (gib true zurück, dann wird der Slot darunter nicht angeklickt) und `paint(info, gfx)` für freies Zeichnen über dem Fenster, zum Beispiel Umrandungen von Slots mit `ContainerOverlayRegistry.outlineSlot(gfx, slot, argb)`.

`ContainerInfo` beschreibt den Bildschirm: `menuType()` (Registry-ID, leer beim Spieler-Inventar), `title()`, `left()`, `top()`, `width()`, `height()` des Fensters, die Mausposition, `slots()` (jeder `SlotInfo` mit Index, Bildschirmposition, Item-ID, Anzahl, ob er zum Spieler-Inventar gehört, und dem Stack) und `isContainer()`.

```java
api.overlays().register("mymod:sort", ContainerOverlayRegistry.Placement.ABOVE_RIGHT, new ContainerOverlay() {
    public HudBox build(ContainerInfo c) {
        return c.isContainer() ? HudBox.panel(HudBox.text("Sortieren")) : null;
    }
    public boolean click(ContainerInfo c, int x, int y, int button) {
        Sorter.sort(c);
        return true;
    }
});
```

## Benachrichtigungen

`api.notifications().show(Notification.of(title)...)` fügt dem Benachrichtigungs-Feed von Utily eine Karte hinzu, einem HUD-Element, das der Spieler wie jedes andere platziert und gestaltet. Eine Karte hat ein Item (`item(id)` oder `stack(stack)`) oder `icon(icon)`, Zeilen, `itemRow(item, amount, color, text)`-Zeilen mit kleinem Item, eine `footer`-Zeile, eine `accent`-Farbe, `progress(fraction)`, eine `duration` in Millisekunden und eine `onClick`-Aktion. Karten mit demselben `key` ersetzen einander. `dismiss(key)` und `clear(modId)` entfernen Karten, `visible()` sagt, ob der Spieler den Feed eingeschaltet hat.

## Tooltips

`api.tooltips().register(id, title, (ctx, lines) -> ...)` ergänzt Item-Tooltips überall um Zeilen. `ctx` hat `itemId()`, `stack()`, `advanced()` (F3+H) und `shiftDown()`. Füge `TooltipLine.of(text)` hinzu, gefärbt mit `.color(argb)`, `.accent()` oder `.muted()`. Jeder Anbieter erscheint in Utilys Einstellungen unter „Item-Tooltips“ mit einem Schalter, benannt nach `title` (darf ein Übersetzungsschlüssel sein).

## Tastenaktionen

`api.keys().register(KeyAction.of(id, title, defaultKey, action).group(group))` legt eine Aktion auf Utilys Tastenseite. Der Spieler belegt sie dort, auch mit Strg, Umschalt und Alt, und sieht Konflikte. `defaultKey` ist ein Minecraft-Tastenname wie `key.keyboard.b`, optional mit Modifikatoren (`ctrl+key.keyboard.h`), oder null für unbelegt. Die Aktion läuft beim Spielen (kein Bildschirm offen). `display(id)`, `binding(id)` und `bound(id)` lesen die Belegung.

## Symbole

`api.icons()` erstellt und teilt Symbole. `pixels(rows...)` baut ein Symbol aus Textzeilen (`#` = Pixel), `sprite(texture, u, v, w, h, texW, texH)` schneidet eines aus einer Textur deiner Mod, `glyph(font, text, w, h)` nutzt ein Zeichen einer Schriftart deiner Mod. `register(id, icon)` macht es für andere Mods mit `get(id)` auffindbar; IDs mit `utily:` sind Utilys eigene Symbole. Jede Stelle, die ein Symbol nimmt (`SubPage`, `Pages`, Knöpfe, Seitenbereich, Benachrichtigungen, Suchergebnisse), akzeptiert jedes `Icon`.

## Markierungen in der Welt

`api.markers()` umrandet Blöcke oder Bereiche in der Welt mit optionaler Beschriftung darüber, gezeichnet mit Minecrafts eigenen Debug-Formen:

```java
api.markers().add(WorldMarkers.Marker.block("mymod:target", 10, 64, -3)
        .color(0xFF4FD1C5).label("Diamanten × 12").seconds(30).throughWalls(true).pulse(true));
```

Einstellungen einer Markierung: `dimension(id)`, `color(argb)`, `fill(alpha)`, `label(text)`, `labelColor(argb)`, `throughWalls(on)`, `seconds(s)` (blendet in den letzten Sekunden aus), `pulse(on)`, `maxDistance(blocks)`, `lineWidth(px)`, `group(name)`. Dieselbe ID ersetzt die Markierung; `remove(id)`, `removeGroup(name)` und `clear(modId)` entfernen Markierungen. `provider(id, supplier)` liefert jeden Tick berechnete Markierungen, für Markierungen, die sich bewegenden Dingen folgen. `nearest(prefix)` gibt die nächste Markierung mit Entfernung und Richtung relativ zur Blickrichtung zurück, für Kompasse.

## Suche

Das Suchfeld oben in der Seitenleiste von Utilys Menü findet Seiten, HUD-Elemente, Themes und Tastenaktionen. `api.search().register(id, title, (query, limit) -> results)` ergänzt eigene Treffer; `SearchRegistry.Result.of(title, open)` mit `.subtitle(text)`, `.item(id)` oder `.icon(icon)` und `.score(0..100)`. `SearchRegistry.score(text, query)` liefert einen passenden Wert. `api.search().open(query)` öffnet das Menü mit einer Suche.

## Neue Optionsarten

Die [Vorlagen](templates.md) haben vier neue Optionsarten: `Options.secret(key, label, get, set)` (ein verdecktes Textfeld für API-Keys und Passwörter: als Sterne gezeigt und nicht kopierbar), `Options.item(...)` (ein Item mit Auswahl), `Options.key(...)` (eine Tastenkombination) und `Options.list(...)` (eine Liste von Texten mit Hinzufügen und Entfernen).
