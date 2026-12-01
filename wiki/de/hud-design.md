# HUD-Design

Seit Revision 4 bietet Utily fertige Bausteine für HUD-Elemente. Damit gebaute Elemente sehen aus wie Utilys eigene, folgen dem Theme des Spielers und brauchen keinen eigenen Zeichencode. Diese Seite beschreibt außerdem die HUD-Einstellungs-API: alle Einstellungen eines Elements lesen und ändern, Ereignisse und Vorlagen-Optionen in Element-Einstellungen.

## HudKit: zeichnen im Theme

`canvas.kit()` gibt ein `HudKit` für das Element zurück, das gerade gezeichnet wird. Seine Farben kommen aus dem aktiven HUD-Theme, und alles, was es zeichnet, folgt dem Ein- und Ausblenden des Elements.

| Aufruf | Was es zeichnet |
| --- | --- |
| `panel(x, y, w, h)` | Die HUD-Fläche des Themes (Hintergrund, helle Oberkante, dunkle Unterkante). |
| `card(x, y, w, h, accent)` | Eine Fläche mit farbigem Streifen links. |
| `divider(x, y, w)` | Eine dünne Linie. |
| `text(s, x, y)`, `muted(s, x, y)`, `title(s, x, y)` | Text normal, gedämpft oder fett. |
| `value(s, rightX, y)` | Text, der bei `rightX` endet (Zahlen in Spalten). |
| `badge(s, x, y, color)` | Eine kleine farbige Markierung. Gibt ihre Breite zurück. |
| `progress(x, y, w, h, fraction)` | Ein Fortschrittsbalken in der Akzentfarbe (oder einer übergebenen Farbe). |
| `keyHint(key, x, y)` | Eine Tastenkappe, zum Beispiel `[B]`. |
| `icon(icon, x, y, argb)`, `item(id, x, y, size)`, `itemStack(stack, x, y, size, decorations)` | Symbole und Items, auch im Hauptmenü. |
| `arrow(cx, cy, radius, degrees, argb)`, `triangle(...)` | Ein Richtungspfeil (0 Grad = oben), ein gefülltes Dreieck. |

Farben: `text()`, `muted()`, `accent()`, `good()`, `warn()`, `bad()`, `info()`. `fade(argb)` wendet das aktuelle Ausblenden auf jede Farbe an. `HudKit.number(12345)` ergibt `12,3k` (mit dem Dezimaltrennzeichen des Spielers), `HudKit.duration(ms)` ergibt `1:05` oder `2h 05m`.

```java
@Override
public void render(HudCanvas c) {
    HudKit k = c.kit();
    k.card(0, 0, width(), height(), k.accent());
    k.item("minecraft:diamond", 6, 4, 16);
    k.title("Diamanten", 26, 4);
    k.value(HudKit.number(count), width() - 4, 4, k.good());
    k.progress(26, 15, width() - 30, 2, count / 64.0);
}
```

Seit Revision 9 außerdem: `main()`, `second()` und `color(name)` (die Farben des Elements, siehe [HUD-Elemente](hud.md)), `rich(markup, x, y)` und `rich(markup, x, y, argb)` (Text mit Auszeichnung, liefert die Breite), `richWidth(markup)`, `HudKit.richWidthOf(markup)`, `richValue(markup, rightX, y)`, `stack(stack, x, y, size, decorations)` für Stacks aus dem [Inventar](inventory-api.md) und `indexIcon(kind, id, x, y, size)` für alles, wovon Utily Index ein Bild hat (`item`, `block`, `effect`, `entity`, `custom`).

### Text mit Auszeichnung

`HudText` liest eine Auszeichnung ähnlich MiniMessage: `<b>`, `<i>`, `<u>`, `<s>`; die Rollen `<main>`, `<second>`, `<accent>`, `<muted>`, `<good>`, `<warn>`, `<bad>`, `<info>`, `<text>`; die HUD-Farb-Tags des Themes wie `<gold>`; feste Farben `<#FF8800>`. `</b>` schließt einen Tag, `</>` den letzten, `<reset>` alle; `\<` ist ein einfaches `<`. Ein Tag, den das Theme nicht hat, erscheint in der Hauptfarbe. Text von Spielern oder Servern maskierst du mit `HudText.escape(text)`; `HudText.plain(markup)` entfernt die Tags.

```java
k.rich("<second>Münzen:</second> <b><gold>" + HudText.escape(muenzen) + "</gold></b>", 4, 4);
```

## HudBox: Layout ohne Koordinaten

Eine `HudBox` beschreibt, was gezeigt wird; Utily berechnet Größen und Positionen. Größe und Zeichnung kommen aus derselben Beschreibung, deshalb passen `width()` und `height()` immer zu dem, was gezeichnet wird.

| Fabrik | Box |
| --- | --- |
| `text(s)`, `text(s, color)`, `muted(s)`, `bold(s)` | Text. |
| `item(id, size)`, `itemStack(stack, size, decorations)`, `icon(icon)` | Item oder Symbol. |
| `badge(s, color)`, `keyHint(key)` | Markierung oder Tastenkappe. |
| `progress(w, h, fraction, color)` | Fortschrittsbalken; `w <= 0` nimmt die ganze Breite. |
| `divider()`, `space(w, h)` | Linie, leerer Platz. |
| `custom(width, height, painter)` | Eigene Zeichnung im Layout. |
| `column(gap, children...)`, `column(gap, align, list)` | Untereinander. |
| `row(gap, children...)` | Nebeneinander, senkrecht zentriert. |
| `spread(left, right)` | Linker und rechter Rand der verfügbaren Breite. |
| `panel(child)`, `card(accent, child)` | Kind auf einer Fläche oder Karte. |

Modifikatoren: `pad(all)`, `pad(left, top, right, bottom)`, `minWidth(px)`, `faded(alpha)`. Farben können ARGB-Werte sein oder die Platzhalter `HudBox.ACCENT`, `HudBox.TEXT` und `HudBox.MUTED`, die dem Theme folgen.

Seit Revision 9 außerdem: `HudBox.rich(markup)`, `bar(w, h, fraction, color, label)` (ein Farbname wie oben, ein Label mit Auszeichnung), `stack(stack, size, decorations)`, `grid(stacks, columns, size, decorations)` (ein Item-Raster; 0 Spalten = eine Zeile), `icon(kind, id, size)` (ein Bild aus Utily Index) und `when(show, child)` (das Kind oder nichts).

## HudBoxElement

Das einfachste Element: `HudBoxElement` erweitern und eine Box zurückgeben. `build(editing)` läuft höchstens einmal pro Frame; `editing` ist wahr, während der HUD-Editor oder die Menü-Vorschau das Element zeichnet, damit du Beispielinhalt zeigen kannst. Gib null zurück, um das Element auszublenden.

```java
public final class StorageHud extends HudBoxElement {
    public StorageHud() {
        super("mymod:storage", "Lager");
    }

    @Override
    protected HudBox build(boolean editing) {
        int n = editing ? 42 : Storage.count();
        if (n == 0) return null;
        return HudBox.panel(HudBox.row(4,
                HudBox.item("minecraft:chest", 10),
                HudBox.text(n + " Kisten"),
                HudBox.badge("+3", HudBox.ACCENT)));
    }
}
```

Kürzer: `api.hud().box("mymod:storage", "Lager", editing -> ...)` registriert dasselbe mit einem Aufruf.

## Animationen und Kartenstapel

`HudAnim` hat kleine Helfer: `progress(start, duration)`, `easeOut`, `easeIn`, `easeInOut`, `fadeInOut(shownAt, duration, fadeMs)`, `approach(current, target, speed)` und `pulse(periodMs)`.

`HudCardStack<T>` ist eine Liste von Karten, die ein- und ausblenden und gleiten, wie ein Benachrichtigungs-Feed. `push(key, value, durationMs)` fügt eine Karte hinzu oder ersetzt sie, `remove(key)`, `clear()`. `box(anchor, value -> HudBox)` gibt den Stapel als Box zurück; er wächst vom Anker weg (obere Anker nach unten, untere nach oben). Einstellungen: `fade(ms)`, `gap(px)`, `slide(px)`.

## Wie das Aussehen des Spielers wirkt

`look()` eines Elements legt fest, welche Aussehen-Einstellungen der Spieler bekommt: `Look.ALL` (Hintergrund und Textfarbe), `Look.TEXT_ONLY`, `Look.BACKGROUND_ONLY` oder `Look.FIXED`. `Look.withDefaults(style)` setzt das Aussehen, bevor der Spieler etwas ändert. HudKit und HudBox nutzen Hintergrund und Textfarbe des Spielers automatisch.

## HUD-Einstellungs-API

`api.hud().settings(id)` gibt `HudElementSettings` für jedes Element zurück, auch für Utilys eigene. Alles, was das HUD-Menü ändern kann, ist hier les- und schreibbar, und Änderungen werden gespeichert.

| Member | Bedeutung |
| --- | --- |
| `exists()` | Ob ein solches Element registriert ist. |
| `enabled()`, `enabled(on)` | Gezeigt oder ausgeblendet. |
| `anchor()`, `offsetX()`, `offsetY()`, `position(anchor, x, y)` | Position. |
| `scale()`, `scale(f)` | Größe. |
| `look()`, `background(on)`, `backgroundOpacity(f)`, `textColor(argb)` | Aussehen. |
| `options()`, `option(key, value)` | Die eigenen Einstellungen des Elements. |
| `reset()`, `resetLook()`, `resetOptions()` | Zurück zu den Standardwerten. |

Weitere Aufrufe auf `HudRegistry`: `openEditor(selectId)` öffnet den HUD-Editor mit einem ausgewählten Element, `openSettings(id)` öffnet die Seite des Elements im HUD-Menü, `editorGrid()` / `editorGrid(size)` und `editorSnap()` / `editorSnap(on)` lesen und ändern das Raster des Editors.

## Ereignisse

`api.hud().onChange(id, event -> ...)` meldet, wenn sich etwas an einem Element ändert (`id` null = jedes Element). Das `HudEvent` hat `elementId()`, `kind()` (`ENABLED`, `POSITION`, `SCALE`, `LOOK`, `OPTION`, `RESET`, `EDITOR`) und `optionKey()` bei Options-Änderungen. Der Aufruf gibt ein `Runnable` zurück, das den Listener wieder entfernt.

```java
api.hud().onChange("mymod:storage", e -> {
    if (e.kind() == HudEvent.Kind.OPTION && "compact".equals(e.optionKey())) rebuildCache();
});
```

## Vorlagen-Optionen in Element-Einstellungen

Element-Einstellungen können jede Option der [Seitenvorlagen](templates.md) nutzen, auch die neuen Arten `secret`, `item`, `key` und `list` (siehe [Items](items.md) und [Registrierungen](registries.md)).

```java
@Override
public void settings(HudSettings s) {
    s.option(Options.item("icon", "Symbol", () -> icon.get(), v -> icon.set(v)));
    s.category("filter", "Filter", null).add(Options.list("ignore", "Ignorierte Items", () -> ignored.get(), v -> ignored.set(v)));
}
```

`s.stored(key, default)` gibt ein `Stored<T>` mit `get()` und `set(value)`, das Utily mit den Optionen des Elements speichert, für Einstellungen, die du über Vorlagen-Optionen zeigst.
