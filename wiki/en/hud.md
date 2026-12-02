# HUD elements

A HUD element is something Utily draws on the in-game HUD. Utily handles position, size, visibility and look. The player changes them in the HUD editor and in the HUD page of Utily's menu, and Utily saves them (see [Storage & Sync](storage.md)).

## Simple text

For text you only need a supplier:

```java
// one line in an Ore panel; an empty string hides it
api.hud().text("mymod:speed", "Speed", () -> "Speed: " + speed());

// several lines in one panel; an empty list hides it
api.hud().lines("mymod:stats", "Stats", () -> List.of("Kills: " + kills(), "Deaths: " + deaths()));
```

The title is shown in the HUD menu and the editor. It may be a translation key. While the text is empty, the editor shows the title in its place. Both calls return the registered `HudElement`.

## Custom elements

Implement `HudElement` for anything else and register it with `api.hud().register(element)`:

```java
public final class CompassHud implements HudElement {
    @Override public String id() { return "mymod:compass"; }
    @Override public String title() { return "Compass"; }
    @Override public int width() { return 60; }
    @Override public int height() { return 14; }

    @Override
    public void render(HudCanvas c) {
        c.panel(0, 0, width(), height());
        c.text(direction(), 4, 3);
    }
}
```

Draw with the top-left corner at (0, 0). Utily moves and scales the drawing to where the player put the element. `width()` and `height()` are the size before the player's scale.

### Methods of HudElement

| Method | Default | Meaning |
| --- | --- | --- |
| `String id()` | required | Unique id with your mod id as namespace: `mymod:compass`. |
| `String title()` | required | Name in the HUD menu and the editor. |
| `int width()`, `int height()` | required | Size in GUI pixels before scaling. |
| `void render(HudCanvas canvas)` | required | Draws the element. |
| `boolean hasContent()` | `true` | `false` hides the element for now. The editor still shows it. |
| `HudAnchor defaultAnchor()` | `TOP_LEFT` | Where the element sits before the player moves it. |
| `int defaultX()`, `int defaultY()` | `4`, `4` | Distance from the anchored edge, measured inwards. Ignored on a centered axis. |
| `boolean enabledByDefault()` | `true` | Whether the element is visible before the player decides. |
| `void settings(HudSettings settings)` | nothing | Declares the element's own settings, see below. |
| `String owner()` | namespace of `id()` | Mod the element belongs to. |
| `HudVisibility visibility()` | `null` (the player's global choice) | Whether it shows with the chat, an inventory or another menu open. Since revision 9. |
| `Look look()` | everything | Which look settings the player gets; `Look.withDefaults(style)` gives your element default colors. |
| `HudMenu menu()` | `null` | Makes it an inventory element, see below. Since revision 9. |
| `String command()` | `null` | With `menu()`: a click runs this command, see below. Since revision 9. |

### Where elements can be

`HudAnchor` has nine values: `TOP_LEFT`, `TOP_CENTER`, `TOP_RIGHT`, `CENTER_LEFT`, `CENTER`, `CENTER_RIGHT`, `BOTTOM_LEFT`, `BOTTOM_CENTER` and `BOTTOM_RIGHT`. The anchor keeps the element in place when the window size changes.

Utily keeps every element inside the screen. Elements are also pushed out of the area at the bottom center where the hotbar is.

The player's position is the anchor plus an offset in GUI pixels. In the HUD editor, the offset snaps to a grid of 2, 4, 8, 16 or 32 pixels, counted from the anchored edge or center. Elements also line up with the edges and centers of other elements. Both use `width()` and `height()`, so return the size you really draw.

### When rendering fails

If `render` throws an exception, Utily logs it and switches the element off. The player can switch it on again in the HUD page.

## HudCanvas

`HudCanvas` draws in Utily's style. All coordinates are local to the element.

| Method | Meaning |
| --- | --- |
| `panel(x, y, w, h)` | Semi-transparent Ore panel. Follows the player's background setting and opacity. |
| `text(s, x, y)` | Text in the player's text color (or Utily's white). |
| `text(s, x, y, argb)` | Text in a fixed color. |
| `textBold(s, x, y, argb)` | Bold text. |
| `textWidth(s)` | Width of a text in pixels. |
| `fill(x0, y0, x1, y1, argb)` | Filled rectangle. |
| `tag(s, x, y, color)` | Ore tag. Returns its width. Colors: `Ore.TAG_*`. |
| `progress(x, y, w, h, fraction)` | Progress bar, `fraction` from 0 to 1. |
| `icon(icon, x, y, argb)` | One of Utily's 8×8 icons (`Icons`). |
| `gfx()` | The raw drawing surface for anything else. |
| `editing()` | `true` in the HUD editor and in the preview of Utily's HUD page. Show sample content then if you have none. |
| `partialTick()` | Partial tick of the frame. |
| `options()` | The player's values for the element's own settings. |
| `style()` | The look the player chose: `background()`, `backgroundOpacity()`, `textColor()` (0 = Utily's). |
| `textColor()` | The color `text(s, x, y)` uses. |

## The player's look settings

Every element gets three look settings in Utily's HUD page: background on or off, background opacity and text color. They take effect through `panel(...)` and `text(s, x, y)`. If you draw with fixed colors or with `gfx()` directly, read `c.style()` yourself.

## Element settings

An element can offer its own settings. Declare them in `settings(...)`. Utily calls it once, when the element is registered.

```java
@Override
public void settings(HudSettings s) {
    s.toggle("seconds", "Show seconds", "Adds seconds to the time", true)
     .slider("decimals", "Decimals", 0, 3, 1, 1)
     .choice("unit", "Unit", List.of("m/s", "km/h"), "m/s")
     .color("color", "Time color", 0xFFFFD75E)
     .text("prefix", "Prefix", "Time: ");
}
```

Utily shows them in the element's panel of the HUD page under "Element settings", with a button to reset them. Labels, descriptions and choice values may be translation keys.

| Builder method | Saved value | Read with |
| --- | --- | --- |
| `toggle(key, label, description, default)` | boolean | `bool(key)` |
| `toggle(key, label, default)` | boolean | `bool(key)` |
| `slider(key, label, min, max, step, default)` | number (use `step` 1 for whole numbers) | `number(key)`, `integer(key)` |
| `choice(key, label, options, default)` | the chosen string | `string(key)` |
| `color(key, label, defaultArgb)` | color as `0xAARRGGBB` | `color(key)` |
| `text(key, label, default)` | string | `string(key)` |

A key declared twice replaces the first declaration.

### Reading the values

In `render`, use the canvas:

```java
@Override
public void render(HudCanvas c) {
    String pattern = c.options().bool("seconds") ? "HH:mm:ss" : "HH:mm";
    c.panel(0, 0, width(), height());
    c.text(c.options().string("prefix") + LocalTime.now().format(DateTimeFormatter.ofPattern(pattern)), 4, 3, c.options().color("color"));
}
```

Anywhere else, for example in `width()` or `hasContent()`, use the registry:

```java
HudOptions o = UtilyApi.get().hud().options("mymod:clock");
int decimals = o.integer("decimals");
```

Values the player has not changed return the declared default. Reading is cheap enough for every frame.

## Visible with menus open

Without a menu open an element always shows. With one open, the player decides per element whether it shows while the chat is open, over inventories and containers, and in other menus (pause, options …). `visibility()` gives your default: `HudVisibility.GLOBAL` (follow the player's global choice), `PLAYING_ONLY`, `WITH_INVENTORY`, or `new HudVisibility(chat, inventory, other)` with `null` for "global". Over inventories an element is drawn over the menu and stays sharp; with the chat and other menus it is drawn in the HUD layer below the menu.

## Colors and bold

The player can give every element a main color, a second color, an accent and bold. Each color is a theme role (`main`, `second`, `accent`, `muted`, `good`, `warn`, `bad`, `info`), a HUD color tag of the theme (`gold`) or a fixed color (`#FF8800`). `HudKit.main()`, `second()`, `accent()` and `color(name)` return them; text drawn through `HudKit` is bold when the player asked for it. Give your element its own defaults with `Look.ALL.withDefaults(new HudCanvas.Style(true, 1f, 0).withColors("gold", null, "accent", false))`. See [HUD design](hud-design.md) for text with markup.

## Inventory elements and command buttons

An element whose `menu()` returns a `HudMenu` is an **inventory element**: it shows only while a menu with slots is open, right next to it, and nowhere else (not in the normal HUD, not in the HUD editor).

| HudMenu | Menus |
| --- | --- |
| `HudMenu.own()` | The player's own inventory. |
| `HudMenu.containers()` | Chests, furnaces, a server's menus … |
| `HudMenu.all()` | Both. |
| `HudMenu.titled("Shop")` | Containers whose title contains the text (any case). |

Without a position of its own it sits on the side `defaultAnchor()` names: left or right of the menu for the left and right columns, above or below it for the middle column; several elements on one side stack. The player moves it in the inventory (the pencil at the bottom left: drag, right click puts it back) and can change the menus per element.

With `command()` the element becomes a **button**: a click sends that command, nothing else. Write it without "/"; it becomes one line of at most 256 characters, at most one command runs per second, and the tooltip shows it before. Placeholders are filled in when it runs: `{hand.id}`, `{hand.item}`, `{hand.name}`, `{hand.count}`, the same for `{offhand.…}`, `{player}`, `{x}`, `{y}`, `{z}`, `{world}`, `{server}`. The player may put in a command of their own instead.

```java
@Override public HudMenu menu() { return HudMenu.own(); }
@Override public String command() { return "sell {hand.id}"; }
```

## How your element is shown

Utily's HUD page lists Utily's own elements first. Elements of other mods are listed under "External elements" with the tag **External**. If your mod is a Utily addon, they carry the addon tags instead (**External** **Addon**, or **Official** **Addon**), see [Addons](addons.md).

Each element's row shows a small preview under its title. It is drawn with `editing()` true at 1x, scaled down when it is higher than about two lines of text. The element should look right at that size, also with no real content yet.

Clicking an element opens its panel on the right: preview, visible, size, position (anchor and offset), look, element settings and info.

## The HUD editor

| Action | Effect |
| --- | --- |
| Drag | Moves the element. It lines up with other elements and the screen center (guide lines), otherwise it snaps to the grid. |
| Alt while dragging | Places freely, no grid and no lining up. |
| Click | Selects the element. |
| Arrow keys | Move the selected element by 1 pixel. |
| Shift + arrow keys | Move the selected element to the next grid line. |
| Mouse wheel | Changes the size. |
| Right click | Shows or hides the element. |
| R | Resets the element under the mouse, else the selected one. |
| G | Switches grid snapping on or off. |

The grid size and snapping can also be set in the overview of the HUD page.

## HudRegistry

| Method | Meaning |
| --- | --- |
| `register(element)` | Adds an element. Replaces one with the same id. |
| `unregister(id)` | Removes an element. |
| `text(id, title, line)` | Registers a one-line text element. |
| `lines(id, title, lines)` | Registers a multi-line text element. |
| `all()` | All registered elements. |
| `options(id)` | The player's values for an element's own settings. |
| `isEnabled(id)`, `setEnabled(id, on)` | Whether the player has the element switched on. |
| `openEditor()` | Opens the HUD editor. |
