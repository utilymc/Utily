# Utily Index

Seit Revision 5 kennt Utily alles im Spiel: jedes Item, jeden Block, jeden Statuseffekt und jedes Entity von Minecraft und jeder installierten Mod, mit einem Bild von jedem und den Minecraft-Versionen, in denen es jede Vanilla-ID gibt. Utily Index steht als eigenes Paket unter Utily in der Mod-Liste.

```java
IndexRegistry index = UtilyApi.get().index();
index.draw(gfx, IndexRegistry.Kind.ENTITY, "minecraft:creeper", x, y, 32);
List<String> seit = index.versionsOf(IndexRegistry.Kind.ITEM, "minecraft:copper_golem_statue");
```

## Woher die Daten kommen

- **IDs aller Versionen.** Utilys Build liest die IDs jeder unterstützten Minecraft-Version (1.21.11, 26.1.2, 26.2, 26.3). Die Jar enthält die erste Version vollständig und jede spätere nur als das, was sie hinzufügt und entfernt. Texturen oder andere Mojang-Dateien werden nicht mitgeliefert.
- **Bilder.** Utily erstellt sie im Spiel, auf dem Rechner des Spielers, unsichtbar: Ein zweiter Renderer zeichnet alle 3 Ticks einen Stapel in ein verstecktes Bild (Pause unter 30 FPS), jedes Ding einmal auf Schwarz und einmal auf Weiß; aus beiden Kopien ergeben sich Farbe und Transparenz jedes Pixels. 3D-Items und Blöcke werden direkt in der Größe des Bildes gerendert (Minecraft selbst würde ein kleines Bild mit 16 × GUI-Scale strecken), deshalb bleiben sie scharf. Items und Effekte entstehen überall, auch im Hauptmenü. Mobs entstehen, sobald eine Welt offen ist.
- **Ressourcenpakete.** Die Bilder folgen den aktiven Ressourcenpaketen. Eine andere Paketauswahl bekommt eine eigene Liste; beim Zurückwechseln gelten die früher erstellten Bilder.
- **Speicher.** `config/utily/index/images/<hash>.webp` enthält jedes Bild einmal, benannt nach seinem Inhalt (verlustfreies WebP: flache Items in Minecrafts eigener Größe 16 × 16, 3D-Items und Blöcke 64 × 64, Effekte 18 × 18, Mobs 128 × 128). `config/utily/index/<minecraft>/<pakete>.json` hält für eine Version und Paketauswahl fest, welches Bild zu welcher ID gehört. Ein Bild, das in einer anderen Version oder mit anderen Paketen gleich aussieht, wird nicht noch einmal gespeichert.

Utily zeichnet Items überall aus diesen Bildern (`Gfx.item`, `HudCanvas.item`, `ItemGrid`), dadurch sehen Items im Hauptmenü und in einer Welt gleich aus. Solange ein Bild fehlt, wird das Item live gezeichnet. Spieler können die Bilder unter Einstellungen → Utily Index ausschalten.

- **Nur, was sich geändert hat.** Nach jedem Neuladen der Ressourcen rechnet Utily im Hintergrund aus, woraus jedes Bild entsteht (Item-Definition, Modelle aller Zweige, Eltern, Texturen samt `.mcmeta`, Entity-Texturen, die Mod-Version). Das ergibt einen Fingerabdruck je Bild; gezeichnet werden nur Bilder, für deren Fingerabdruck es noch keines gibt. Mit SQLite liegen die Bilder und `index.db` im gemeinsamen Ordner von Utily, und Spiel-Instanzen mit gleichem Aussehen teilen sie. Das alte Bild bleibt, bis das neue fertig ist.
- **Ladesymbol.** Das HUD-Element „Utily Index: Ladesymbol“ (standardmäßig aus) zeigt, während Bilder entstehen.

## Items von Servern

Seit Revision 8. Auf Servern sieht sich Utily einmal pro Sekunde die Items an, die der Spieler sieht (Inventar, offene Menüs, Item-Rahmen und Items am Boden in der Nähe), und merkt sich die mit **eigenem Modell**: Item-Modell, Custom Model Data oder ein Kopf mit eigenem Skin. Seit Revision 10 nur diese: Umbenannte Items und Shop-Einträge normaler Items werden nicht gemerkt. Utily folgt dem Ressourcenpaket des Servers (`condition`, `select` und `range_dispatch` auf Custom Model Data) und zeigt nur Items, die anders aussehen als das normale Item; Items, die nichts zeichnen (Menü-Füller) oder keinen Namen haben, bleiben gemerkt, werden aber nicht gezeigt.

Jedes Item hat einen Schlüssel aus Basis-ID und dem, was sein Modell wählt (`minecraft:paper#3f2a91c0`, derselbe wie `Stack.key()` in der [Inventar-API](inventory-api.md)); Farbe, Besatz, Glanz, Name, Lore und das Paket des Servers gehören nicht dazu. Items werden je Server gemerkt, höchstens 10000, und bleiben, wenn der Server sein Paket wechselt; ihre Bilder werden dann neu gemacht. Name und Lore kommen vom besten Ort, an dem das Item gesehen wurde: Inventar des Spielers, Kiste in der Welt, Boden, zuletzt ein Server-Menü.

- Einträge mit `Kind.CUSTOM` sind diese Items des Servers, auf dem der Spieler ist; `draw(gfx, Kind.CUSTOM, key, ...)` zeichnet eines.
- `customItems()` listet sie als `CustomItem(key, baseId, name, lore, server, firstSeen, lastSeen, seen, model, customModelData, seenIn)`. `model` ist das Item-Modell, aus dem es gezeichnet wird (`nexo:ruby_sword`), `customModelData` seine Custom Model Data als Text (`6701`), `seenIn`, wo es gesehen wurde (`inventory`, `container`, `world`, `menu`); die letzten drei seit Revision 10.
- Der Spieler kann das auf der Index-Seite abschalten und sie löschen; die Suche findet auch Text in ihrer Lore.

## Arten und Einträge

`IndexRegistry.Kind` ist `ITEM`, `BLOCK`, `EFFECT`, `ENTITY` oder `CUSTOM`; `key()` liefert `"item"`, `"block"`, `"effect"`, `"entity"` oder `"custom"`.

`Entry(kind, id, name, modId, modName, group)`: Der Name ist in der Sprache des Spiels, `modName` ist `"Minecraft"` für Vanilla, und `group` ist der Kreativ-Tab eines Items (leer, wenn unbekannt).

| Aufruf | Liefert |
| --- | --- |
| `all(kind)` | Alles einer Art im laufenden Spiel, nach ID sortiert. |
| `get(kind, id)` | Einen Eintrag, wenn das laufende Spiel ihn hat. |
| `search(query, kinds, limit)` | Treffer nach Name, ID oder Mod, beste zuerst. Eine leere `kinds`-Menge sucht in allen Arten. |

## Versionen

| Aufruf | Liefert |
| --- | --- |
| `versions()` | Die Minecraft-Versionen, die Utily kennt, älteste zuerst (die laufende eingeschlossen). |
| `currentVersion()` | Die laufende Minecraft-Version. |
| `versionsOf(kind, id)` | Die Versionen, in denen es eine Vanilla-ID gibt. Bei IDs von Mods ist nur die laufende Version bekannt. |
| `existsIn(kind, id, version)` | Ob es eine ID in einer Version gibt. |
| `idsIn(kind, version)` | Alle Vanilla-IDs einer Version. |

## Bilder

| Aufruf | Bedeutung |
| --- | --- |
| `hasImage(kind, id)` | Das Bild ist erstellt. Blöcke nutzen das Bild des Items mit derselben ID. |
| `imageFile(kind, id)` | Die WebP-Datei, sobald erstellt. |
| `draw(gfx, kind, id, x, y, size)` | Zeichnet das Bild in ein Quadrat der Größe `size`; ohne Bild wird das Ding live gezeichnet. False, wenn nichts gezeichnet werden konnte. Hat der Spieler Utily Index in der Mod-Liste abgeschaltet, zeichnet es ein Fragezeichen und gibt true zurück. |
| `draw(canvas, kind, id, x, y, size)` | Dasselbe in einem HUD-Element. |
| `progress()` | `Progress(running, done, total, waiting, current)`, `fraction()`. `waiting` zählt, was erst später ein Bild bekommen kann (Mobs vor dem Öffnen einer Welt, fehlgeschlagene Items). |
| `rebuild()` | Erstellt alle Bilder neu. |
| `onChange(listener)` | Wird auf dem Render-Thread aufgerufen, wenn Bilder dazukamen; liefert ein `Runnable`, das den Listener entfernt. |

## Zeichnen ohne den Index

`Gfx.itemLive(id, x, y, size)`, `Gfx.effectLive(id, x, y, size)` und `Gfx.entityLive(id, x, y, size)` zeichnen ein Ding sofort, ohne das Bild von Utily Index. `entityLive` braucht eine Welt.
