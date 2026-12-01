# Items

Seit Revision 4 zeichnet Utily Minecraft-Items überall, wo seine Oberfläche zeichnet: im HUD, auf Menüseiten, in Dialogen und auch im Hauptmenü ohne geladene Welt. Du übergibst Item-IDs wie `minecraft:diamond`; Rendering-Code brauchst du nicht.

## Die Item-Registry

`api.items()` gibt die `ItemRegistry` zurück.

| Member | Bedeutung |
| --- | --- |
| `all()` | Jedes Item als `ItemInfo` (id, name, modId, modName, Kreativ-Tab). |
| `get(id)`, `exists(id)`, `name(id)` | Ein Item. `name` ist der übersetzte Name. |
| `search(query, limit)` | Items nach Name, ID, Kreativ-Tab oder Mod-Name, beste Treffer zuerst. |
| `ready()` | Nur ganz früh beim Start falsch, bevor die Item-Liste existiert. |
| `draw(gfx, id, x, y, size)` | Zeichnet ein Item in beliebiger Größe. Gibt false zurück, wenn die ID unbekannt ist. |
| `draw(canvas, id, x, y, size)` | Dasselbe in einem HUD-Element. |
| `drawStack(gfx, stack, x, y, size, decorations)` | Zeichnet einen `ItemStack` deiner Mod (Verzauberungsglanz, Anzahl und Haltbarkeitsbalken, wenn `decorations` wahr ist). |
| `idOf(stack)` | Die ID eines Stacks. |

Ohne Welt hat Minecraft die Item-Daten noch nicht gebunden. Utily zeichnet das Item dann aus seinem Modell, damit Symbole auch im Hauptmenü richtig aussehen; Anzahl und Haltbarkeitsbalken brauchen eine Welt.

## Im HUD

`HudKit.item(id, x, y, size)`, `HudKit.itemStack(stack, x, y, size, decorations)`, `HudBox.item(id, size)` und `HudBox.itemStack(stack, size, decorations)`. Siehe [HUD-Design](hud-design.md).

Stacks aus dem [Inventar](inventory-api.md): `HudKit.stack`, `HudBox.stack` und `HudBox.grid` (Revision 9).

## Auf Seiten: ItemGrid, ItemSlot, ItemPicker

Seit Revision 9 zeigen `ItemGrid.stacks(() -> stacks)` und `SectionBuilder.stacks(() -> stacks, columns)` Inventar-Stacks als Slots mit Anzahl, Haltbarkeit und Tooltip (Name, Lore, Verzauberungen, Haltbarkeit); `onClick(entry -> …)` reagiert auf Klicks, `data()` des Eintrags ist der Stack.

Die Widgets liegen in `dev.utily.ui.widget`.

`ItemGrid` zeigt Slots wie ein Inventar und zeichnet nur die sichtbaren Zeilen, damit auch Tausende Items schnell bleiben. Jeder Slot ist ein `ItemGrid.Entry`:

| Entry | Bedeutung |
| --- | --- |
| `Entry.of(id)`, `Entry.ofStack(stack)`, `Entry.empty()` | Ein Item, ein Stack oder ein leerer Slot. |
| `count(label)`, `count(n)` | Beschriftung unten rechts (`n` wird zu `1,2k` gekürzt). |
| `tooltip(text)` | Tooltip; Standard ist der Item-Name. |
| `highlight(on)` | In der Akzentfarbe umrandet. |
| `data(object)` | Beliebige Daten, die du im Klick-Handler zurückbekommst. |

```java
page.widget(new ItemGrid(() -> storage.stream()
        .map(s -> ItemGrid.Entry.of(s.id()).count(s.count()).data(s))
        .toList(), e -> showDetails((Stored) e.data()))
        .onRightClick(e -> mark((Stored) e.data()))
        .slotSize(20).columns(9));
```

Die Liste wird jeden Frame abgefragt. Speichere sie zwischen, wenn ihr Aufbau teuer ist.

`ItemSlot` ist ein einzelner Slot mit Beschriftung, für einzelne Items in Einstellungen. `ItemPicker` ist ein Suchfeld mit Raster (umschaltbar auf eine Liste) über alle Items; `filter(predicate)` und `limit(n)` grenzen es ein.

## Ein Item auswählen

`Dialogs.pickItem(title, current, id -> ...)` öffnet einen Dialog mit der Item-Auswahl. In Vorlagen und HUD-Einstellungen ist `Options.item(key, label, get, set)` eine Zeile mit dem Item, seinem Namen und einem Knopf „Ändern“, der denselben Dialog öffnet.

```java
list.category("display", "Anzeige", null)
        .add(Options.item("icon", "Symbol", () -> cfg.icon, v -> cfg.icon = v).defaultValue("minecraft:compass"));
```
