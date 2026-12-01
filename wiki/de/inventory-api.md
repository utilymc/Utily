# Inventar-API

Seit Revision 9 können Mods das Inventar des Spielers und das offene Menü lesen, jeder Änderung seiner Items mit Grund folgen und das Container-Gedächtnis lesen. Alles ist nur lesend: Nichts in dieser API kann Slots anklicken, Items verschieben oder wegwerfen. Das wäre Automatisierung, die viele Server verbieten.

```java
InventoryRegistry inv = UtilyApi.get().inventory();
InventoryView jetzt = inv.player();
int diamanten = jetzt.count("diamond");
double spitzhacke = jetzt.hand().durability();
inv.onChange(ch -> {
    if (ch.reason().equals(InventoryChange.PICKUP) && ch.id().equals("minecraft:diamond")) gefunden += ch.delta();
});
inv.lastContainer().ifPresent(c -> log(c.title() + ": " + c.count("emerald") + " Smaragde"));
```

## Regeln

- Nur, was der Spieler sieht: sein eigenes Inventar, das Menü, das er offen hat, die Container, die er selbst geöffnet hat. Nichts über andere Spieler, auch nicht ihre Rüstung.
- Keine Minecraft-Objekte: Alles kommt als eingefrorene Schnappschüsse (`Stack`, `InventoryView`, `ContainerView`), die in 1.21.11 und 26.x gleich aussehen.
- Günstig: Utily liest das Inventar nur neu, wenn sich die Änderungszähler des Spiels bewegt haben (oder einmal pro Sekunde). `player()` in jedem Frame aufzurufen ist in Ordnung.

## Schnappschüsse

`InventoryRegistry.player()` liefert die `InventoryView` von jetzt; außerhalb einer Welt ist sie leer.

| Aufruf | Liefert |
| --- | --- |
| `main()` | Die 36 Hauptslots; 0 bis 8 sind die Schnellleiste. |
| `selected()`, `hand()` | Den gewählten Schnellleisten-Slot und seinen Stack. |
| `armor()` | Kopf, Brust, Beine, Füße. |
| `offhand()`, `cursor()` | Den Stack in der Zweithand und den am Mauszeiger in einem Menü. |
| `open()` | Das offene Menü mit Slots (Kiste, Ofen, Server-Menü …) als `ContainerView`; leer ohne Menü und im eigenen Inventar. |
| `version()` | Zählt hoch, wenn sich etwas geändert hat. Gleiche Zahl heißt: nichts geändert. |
| `all()` | Hauptslots, Rüstung und Zweithand. |
| `count(abfrage)`, `find(abfrage)` | Wie viele Items zu einer Abfrage passen, und die passenden Stacks. |
| `free()` | Leere Hauptslots. |
| `source(name)` | Stacks nach Quelle: `inventory`, `hotbar`, `armor`, `offhand`, `hand`, `container`, `all`. |
| `slot(name)` | Ein Stack: `hand`, `offhand`, `head`, `chest`, `legs`, `feet`, `cursor`. |

Ein `Stack` hat `id()` (`minecraft:air`, wenn leer), `key()`, `count()`, `isEmpty()`, `name()` (ohne Formatierung), `lore()`, `damage()`, `maxDamage()`, `durability()` (0 bis 1, 1 für Items ohne Haltbarkeit), `enchantments()` (ID zu Stufe), `rarity()`, `glint()` und `tags()`. `key()` ist bei normalen Items die ID und bei Items eines Servers mit eigenem Aussehen `id#hash`, derselbe Schlüssel wie in Utily Index. `Stack.EMPTY` ist ein leerer Slot; `Stack.of(...)` macht einen Stack ohne echtes Item (wie das Container-Gedächtnis).

`ContainerView(title, type, slots, place, seen)`: `type` ist der Menütyp (`minecraft:generic_9x3`, `minecraft:furnace` …), `slots` nur die eigenen Slots des Menüs. `place` ist gesetzt für Kisten, Fässer, Shulkerkisten, Trichter, Werfer und Spender, die der Spieler in der Welt geöffnet hat: `Place(server, dimension, x, y, z, block)`, wobei `server` `server:host` ist oder im Einzelspieler `world:name`. `seen` ist der Zeitpunkt, zu dem der Spieler ihn so gesehen hat (0 für das offene Menü).

## Item-Abfragen

Ein kleines gemeinsames Format für Mods und Sandbox-Pakete (`ItemQuery.of(text)`, `test(stack)`, `count(stacks)`, `find(stacks)`):

| Abfrage | Passt auf |
| --- | --- |
| `diamond`, `minecraft:diamond` | Die Item-ID. |
| `#minecraft:logs`, `#c:ores` | Einen Item-Tag. |
| `key:minecraft:paper#3f2a91c0` | Ein Item eines Servers über seinen Schlüssel (siehe Index-Seite). |
| `name:münze`, `name:/Münze \d+/` | Den Namen: ein Text, den er enthält (Groß-/Kleinschreibung egal), oder ein Muster. |
| `ench:fortune` | Eine Verzauberung. |
| `*` | Alles. |
| `diamond|emerald` | Eine von mehreren Abfragen. |

## Änderungen mit Grund

`onChange(listener)` ruft den Listener auf dem Client-Thread für jede Änderung der Items des Spielers auf. Eine `InventoryChange(stack, delta, reason, place)` enthält einen der betroffenen Stacks (für ID, Namen und Aussehen), die Menge (`delta`: positiv = bekommen, negativ = verloren) und den Grund:

| Grund | Wann |
| --- | --- |
| `pickup` | Vom Boden aufgehoben (das Spiel hat das Aufheben gezeigt). |
| `drop` | Mit Q oder aus einem Menü weggeworfen. |
| `craft` | Aus einem Ergebnis-Slot genommen (Werkbank, Ofen, Schmiedetisch, Steinsäge …) oder dafür verbraucht (negativ). |
| `container` | Aus einer Kiste, einem Ofen, einem Server-Menü … genommen oder hineingelegt; `place` sagt, wo der Container steht, falls bekannt. |
| `break` | Ein abgenutztes Werkzeug oder Rüstungsteil ist weg. |
| `use` | Verbraucht: das Item in der Hand (gegessen, gesetzt, geworfen) oder Pfeile. |
| `other` | Alles andere: Befehle, Handel, das Kreativ-Inventar. |

Während ein Menü offen ist, zählt Utily alles zusammen und meldet es kurz nach dem Schließen (Items aus einem Werkbank-Raster kommen einen Moment später zurück). Umräumen ist deshalb keine Änderung. In den ersten zwei Sekunden nach dem Betreten einer Welt werden keine Änderungen gemeldet (dann schickt der Server das Inventar).

## Container-Gedächtnis

Der Spieler kann es unter Einstellungen → Inventar abschalten; standardmäßig ist es an. Utily merkt sich, was in jedem Container war, den der Spieler geöffnet hat, je Server, Dimension und Position, in `config/utily/containers.db` (nur diese Spiel-Instanz, höchstens 5000 je Server).

| Aufruf | Liefert |
| --- | --- |
| `lastContainer()` | Den Container, der in dieser Welt zuletzt geöffnet war, so wie beim Schließen (auch mit ausgeschaltetem Gedächtnis). |
| `remembered(dimension, x, y, z)` | Was an dieser Stelle auf dem aktuellen Server war. |
| `remembered(server, dimension, x, y, z)` | Dasselbe für jeden Server. |
| `rememberedHere(max)` | Alle gemerkten Container dieses Servers, zuletzt gesehene zuerst. |

## Stacks zeigen

- Im HUD: `HudKit.stack(stack, x, y, size, decorations)`, `HudBox.stack(...)` und `HudBox.grid(stacks, columns, size, decorations)`. Stacks ohne echtes Item (gemerkte) werden aus den Bildern von Utily Index gezeichnet, mit Anzahl und Haltbarkeitsbalken.
- Auf Seiten: `SectionBuilder.stacks(() -> stacks, 9)` oder `ItemGrid.stacks(supplier)`: Inventar-Slots mit Tooltips (Name, Lore, Verzauberungen, Haltbarkeit). Setze `onClick`, wenn ein Klick etwas tun soll.
- In Inventaren: Ein Element mit `menu()` erscheint neben dem offenen Menü, siehe [HUD-Elemente](hud.md).
