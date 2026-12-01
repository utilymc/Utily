# HUD design

Since revision 4 Utily gives HUD elements ready-made building blocks. Elements built with them look like Utily's own, follow the player's theme and need no drawing code of their own. This page also covers the HUD settings API: reading and changing every setting of an element, events, and template options in element settings.

## HudKit: drawing in the theme

`canvas.kit()` returns a `HudKit` for the element being drawn. Its colors come from the active HUD theme, and everything it draws follows the element's fade.

| Call | What it draws |
| --- | --- |
| `panel(x, y, w, h)` | The theme's HUD panel (background, light top edge, dark bottom edge). |
| `card(x, y, w, h, accent)` | A panel with a colored stripe on the left. |
| `divider(x, y, w)` | A thin line. |
| `text(s, x, y)`, `muted(s, x, y)`, `title(s, x, y)` | Text in the text, muted or bold style. |
| `value(s, rightX, y)` | Text that ends at `rightX` (numbers in columns). |
| `badge(s, x, y, color)` | A small colored label. Returns its width. |
| `progress(x, y, w, h, fraction)` | A progress bar in the accent color (or a color you pass). |
| `keyHint(key, x, y)` | A key cap, for example `[B]`. |
| `icon(icon, x, y, argb)`, `item(id, x, y, size)`, `itemStack(stack, x, y, size, decorations)` | Icons and items, also in the main menu. |
| `arrow(cx, cy, radius, degrees, argb)`, `triangle(...)` | A direction arrow (0 degrees = up), a filled triangle. |

Colors: `text()`, `muted()`, `accent()`, `good()`, `warn()`, `bad()`, `info()`. `fade(argb)` applies the current fade to any color. `HudKit.number(12345)` gives `12.3k` (with the player's decimal separator), `HudKit.duration(ms)` gives `1:05` or `2h 05m`.

```java
@Override
public void render(HudCanvas c) {
    HudKit k = c.kit();
    k.card(0, 0, width(), height(), k.accent());
    k.item("minecraft:diamond", 6, 4, 16);
    k.title("Diamonds", 26, 4);
    k.value(HudKit.number(count), width() - 4, 4, k.good());
    k.progress(26, 15, width() - 30, 2, count / 64.0);
}
```

Since revision 9 also: `main()`, `second()` and `color(name)` (the element's colors, see [HUD elements](hud.md)), `rich(markup, x, y)` and `rich(markup, x, y, argb)` (text with markup, returns the width), `richWidth(markup)`, `HudKit.richWidthOf(markup)`, `richValue(markup, rightX, y)`, `stack(stack, x, y, size, decorations)` for [inventory](inventory-api.md) stacks, and `indexIcon(kind, id, x, y, size)` for anything Utily Index has a picture of (`item`, `block`, `effect`, `entity`, `custom`).

### Text with markup

`HudText` reads MiniMessage-like markup: `<b>`, `<i>`, `<u>`, `<s>`; the roles `<main>`, `<second>`, `<accent>`, `<muted>`, `<good>`, `<warn>`, `<bad>`, `<info>`, `<text>`; the theme's HUD color tags like `<gold>`; fixed colors `<#FF8800>`. `</b>` closes a tag, `</>` the last one, `<reset>` all; `\<` is a plain `<`. A tag the theme doesn't have shows in the main color. Escape text from players or servers with `HudText.escape(text)`; `HudText.plain(markup)` drops the tags.

```java
k.rich("<second>Coins:</second> <b><gold>" + HudText.escape(coins) + "</gold></b>", 4, 4);
```

## HudBox: layout without coordinates

A `HudBox` describes what to show; Utily works out sizes and positions. Size and drawing come from the same description, so `width()` and `height()` always match what is drawn.

| Factory | Box |
| --- | --- |
| `text(s)`, `text(s, color)`, `muted(s)`, `bold(s)` | Text. |
| `item(id, size)`, `itemStack(stack, size, decorations)`, `icon(icon)` | Item or icon. |
| `badge(s, color)`, `keyHint(key)` | Label or key cap. |
| `progress(w, h, fraction, color)` | Progress bar; `w <= 0` takes the full width. |
| `divider()`, `space(w, h)` | Line, empty room. |
| `custom(width, height, painter)` | Your own drawing inside the layout. |
| `column(gap, children...)`, `column(gap, align, list)` | Below each other. |
| `row(gap, children...)` | Next to each other, centered vertically. |
| `spread(left, right)` | Left and right edge of the available width. |
| `panel(child)`, `card(accent, child)` | Child on a panel or card. |

Modifiers: `pad(all)`, `pad(left, top, right, bottom)`, `minWidth(px)`, `faded(alpha)`. Colors can be ARGB values or the placeholders `HudBox.ACCENT`, `HudBox.TEXT` and `HudBox.MUTED`, which follow the theme.

Since revision 9 also: `HudBox.rich(markup)`, `bar(w, h, fraction, color, label)` (a color name as above, a label with markup), `stack(stack, size, decorations)`, `grid(stacks, columns, size, decorations)` (an item grid; 0 columns = one row), `icon(kind, id, size)` (a Utily Index picture) and `when(show, child)` (the child, or nothing).

## HudBoxElement

The easiest element: extend `HudBoxElement` and return a box. `build(editing)` runs at most once per frame; `editing` is true while the HUD editor or the menu preview draws the element, so you can show sample content. Return null to hide the element.

```java
public final class StorageHud extends HudBoxElement {
    public StorageHud() {
        super("mymod:storage", "Storage");
    }

    @Override
    protected HudBox build(boolean editing) {
        int n = editing ? 42 : Storage.count();
        if (n == 0) return null;
        return HudBox.panel(HudBox.row(4,
                HudBox.item("minecraft:chest", 10),
                HudBox.text(n + " chests"),
                HudBox.badge("+3", HudBox.ACCENT)));
    }
}
```

Shorter: `api.hud().box("mymod:storage", "Storage", editing -> ...)` registers the same thing in one call.

## Animations and card stacks

`HudAnim` has small helpers: `progress(start, duration)`, `easeOut`, `easeIn`, `easeInOut`, `fadeInOut(shownAt, duration, fadeMs)`, `approach(current, target, speed)` and `pulse(periodMs)`.

`HudCardStack<T>` is a list of cards that fade and slide in and out, like a notification feed. `push(key, value, durationMs)` adds or replaces a card, `remove(key)`, `clear()`. `box(anchor, value -> HudBox)` returns the stack as a box; it grows away from the anchor (top anchors downwards, bottom anchors upwards). Settings: `fade(ms)`, `gap(px)`, `slide(px)`.

## How the player's look applies

`look()` of an element says which look settings the player gets: `Look.ALL` (background and text color), `Look.TEXT_ONLY`, `Look.BACKGROUND_ONLY` or `Look.FIXED`. `Look.withDefaults(style)` sets the look before the player changes anything. HudKit and HudBox use the player's background and text color automatically.

## HUD settings API

`api.hud().settings(id)` returns a `HudElementSettings` for any element, also Utily's own. Everything the HUD menu can change is readable and writable here, and changes are saved.

| Member | Meaning |
| --- | --- |
| `exists()` | Whether such an element is registered. |
| `enabled()`, `enabled(on)` | Shown or hidden. |
| `anchor()`, `offsetX()`, `offsetY()`, `position(anchor, x, y)` | Position. |
| `scale()`, `scale(f)` | Size. |
| `look()`, `background(on)`, `backgroundOpacity(f)`, `textColor(argb)` | Look. |
| `options()`, `option(key, value)` | The element's own settings. |
| `reset()`, `resetLook()`, `resetOptions()` | Back to the defaults. |

More calls on `HudRegistry`: `openEditor(selectId)` opens the HUD editor with an element selected, `openSettings(id)` opens the element's page in the HUD menu, `editorGrid()` / `editorGrid(size)` and `editorSnap()` / `editorSnap(on)` read and change the editor's grid.

## Events

`api.hud().onChange(id, event -> ...)` tells you when something of an element changes (`id` null = every element). The `HudEvent` has `elementId()`, `kind()` (`ENABLED`, `POSITION`, `SCALE`, `LOOK`, `OPTION`, `RESET`, `EDITOR`) and `optionKey()` for option changes. The call returns a `Runnable` that removes the listener.

```java
api.hud().onChange("mymod:storage", e -> {
    if (e.kind() == HudEvent.Kind.OPTION && "compact".equals(e.optionKey())) rebuildCache();
});
```

## Template options in element settings

Element settings can use every option of the [page templates](templates.md), including the new kinds `secret`, `item`, `key` and `list` (see [Items](items.md) and [Registrations](registries.md)).

```java
@Override
public void settings(HudSettings s) {
    s.option(Options.item("icon", "Icon", () -> icon.get(), v -> icon.set(v)));
    s.category("filter", "Filter", null).add(Options.list("ignore", "Ignored items", () -> ignored.get(), v -> ignored.set(v)));
}
```

`s.stored(key, default)` gives a `Stored<T>` with `get()` and `set(value)` that Utily saves with the element's options, for settings you show through template options.
