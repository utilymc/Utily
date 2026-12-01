# Registrations

Since revision 4 a mod can hand almost every part of its client UI to Utily: screens, dialogs, additions to container screens, notifications, tooltip lines, key actions, icons, marks in the world and search results. Utily draws all of it in the player's theme, saves what needs saving, and keeps running when a mod's code throws: the error is logged once, the player sees a short notice, and only that part is switched off. Parts of a mod that was switched off live are hidden.

Every `register` call returns a `Registration`; `unregister()` removes the part again. All ids are namespaced with your mod id.

## Screens

`api.ui().registerPages(id, ctx -> SubPage)` registers a screen laid out like Utily's menu: the sidebar shows the sub page's entries, the right side its content and detail pane. `api.ui().registerScreen(id, ctx -> UiScreen)` registers any own `UiScreen`. Open them from anywhere with `api.ui().open(id, args)`; `ctx.string("key", fallback)`, `ctx.integer(...)` and `ctx.flag(...)` read the arguments.

```java
api.ui().registerPages("mymod:storage", ctx -> SubPage.of("mymod:storage", "Storage", Icons.CHEST)
        .item("Items", Icons.CHEST, page -> itemsPage(page, ctx.string("item", null)))
        .item("Settings", Icons.GEAR, page -> settingsPage(page)));
api.ui().open("mymod:storage", Map.of("item", "minecraft:diamond"));
```

A menu entry that opens such a screen instead of a page: `Pages.page("mymod:open", "Storage").opens("mymod:storage").register()`. Opening a Utily screen while a chest is open closes the chest properly first.

## Dialogs

`Dialogs` in `dev.utily.api.ui` opens dialogs over the current screen:

| Call | Dialog |
| --- | --- |
| `info(title, text)` | A message with OK. |
| `confirm(title, text, label, destructive, onConfirm)` | Yes / Cancel; `destructive` colors the button red. |
| `prompt(title, label, initial, value -> ...)` | A text field. |
| `choose(title, options, index -> ...)` | A list to pick from. |
| `pickItem(title, current, id -> ...)` | The item picker (see [Items](items.md)). |
| `custom(title, width, page -> ...)` | Your own content built with `PageBuilder`. |
| `contextMenu(entries)` | A popup menu at the mouse; `MenuEntry.of(label, icon, action)`, `separator()`, `.disabled()`, `.destructive()`. |

## Container overlays

`api.overlays().register(id, placement, overlay)` adds something to every container screen (chests, furnaces, the inventory; not the creative inventory). Placements: `ABOVE_LEFT`, `ABOVE_RIGHT`, `BELOW_LEFT`, `BELOW_RIGHT`, `LEFT`, `RIGHT`. Overlays of all mods in one placement line up next to each other in the order they were registered.

A `ContainerOverlay` returns a `HudBox` from `build(info)` (null = nothing for this screen). Optional: `tooltip(info, x, y)` for lines while the mouse is over it, `click(info, x, y, button)` (return true and the slot below is not clicked), and `paint(info, gfx)` for free drawing over the window, for example outlines on slots with `ContainerOverlayRegistry.outlineSlot(gfx, slot, argb)`.

`ContainerInfo` tells you about the screen: `menuType()` (registry id, empty for the player inventory), `title()`, the window's `left()`, `top()`, `width()`, `height()`, the mouse position, `slots()` (each `SlotInfo` with index, screen position, item id, count, whether it belongs to the player inventory, and the stack) and `isContainer()`.

```java
api.overlays().register("mymod:sort", ContainerOverlayRegistry.Placement.ABOVE_RIGHT, new ContainerOverlay() {
    public HudBox build(ContainerInfo c) {
        return c.isContainer() ? HudBox.panel(HudBox.text("Sort")) : null;
    }
    public boolean click(ContainerInfo c, int x, int y, int button) {
        Sorter.sort(c);
        return true;
    }
});
```

## Notifications

`api.notifications().show(Notification.of(title)...)` adds a card to Utily's notification feed, a HUD element the player places and themes like any other. A card has an item (`item(id)` or `stack(stack)`) or `icon(icon)`, lines, `itemRow(item, amount, color, text)` lines with a small item, a `footer`, an `accent` color, `progress(fraction)`, a `duration` in milliseconds and an `onClick` action. Cards with the same `key` replace each other. `dismiss(key)` and `clear(modId)` remove cards, `visible()` says whether the player has the feed switched on.

## Tooltips

`api.tooltips().register(id, title, (ctx, lines) -> ...)` adds lines to item tooltips everywhere. `ctx` has `itemId()`, `stack()`, `advanced()` (F3+H) and `shiftDown()`. Add `TooltipLine.of(text)`, colored with `.color(argb)`, `.accent()` or `.muted()`. Every provider appears in Utily's settings under "Item tooltips" with a switch, named by `title` (may be a translation key).

## Key actions

`api.keys().register(KeyAction.of(id, title, defaultKey, action).group(group))` puts an action on Utily's key page. The player binds it there, also with Ctrl, Shift and Alt, and sees conflicts. `defaultKey` is a Minecraft key name such as `key.keyboard.b`, with optional modifiers (`ctrl+key.keyboard.h`), or null for unbound. The action runs while playing (no screen open). `display(id)`, `binding(id)` and `bound(id)` read the binding.

## Icons

`api.icons()` makes and shares icons. `pixels(rows...)` builds an icon from text rows (`#` = pixel), `sprite(texture, u, v, w, h, texW, texH)` cuts one from a texture of your mod, `glyph(font, text, w, h)` uses a character of a font of your mod. `register(id, icon)` makes it findable with `get(id)` by other mods; `utily:` ids are Utily's own icons. Every place that takes an icon (`SubPage`, `Pages`, buttons, side panel, notifications, search results) accepts any `Icon`.

## World marks

`api.markers()` outlines blocks or areas in the world with an optional label above them, drawn with Minecraft's own debug shapes:

```java
api.markers().add(WorldMarkers.Marker.block("mymod:target", 10, 64, -3)
        .color(0xFF4FD1C5).label("Diamonds × 12").seconds(30).throughWalls(true).pulse(true));
```

Settings of a mark: `dimension(id)`, `color(argb)`, `fill(alpha)`, `label(text)`, `labelColor(argb)`, `throughWalls(on)`, `seconds(s)` (fades out in the last seconds), `pulse(on)`, `maxDistance(blocks)`, `lineWidth(px)`, `group(name)`. Adding the same id replaces the mark; `remove(id)`, `removeGroup(name)` and `clear(modId)` remove marks. `provider(id, supplier)` adds marks computed every tick, for marks that follow moving things. `nearest(prefix)` returns the closest mark with its distance and direction relative to the player's view, for compasses.

## Search

The search field at the top of Utily's menu sidebar finds pages, HUD elements, themes and key actions. `api.search().register(id, title, (query, limit) -> results)` adds your own results; `SearchRegistry.Result.of(title, open)` with `.subtitle(text)`, `.item(id)` or `.icon(icon)` and `.score(0..100)`. `SearchRegistry.score(text, query)` gives a sensible score. `api.search().open(query)` opens the menu with a search.

## New option kinds

The [templates](templates.md) gained four option kinds: `Options.secret(key, label, get, set)` (a hidden text field for API keys and passwords: shown as stars and not copyable), `Options.item(...)` (an item with a picker), `Options.key(...)` (a key combination) and `Options.list(...)` (a list of texts with add and remove).
