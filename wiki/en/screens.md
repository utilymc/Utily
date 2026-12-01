# Screens and navigation

A page in Utily's menu is enough for most mods ([Menu pages](menu-pages.md)). When your mod needs a screen of its own, for example one opened with a key from the game, register it with Utily: it looks like Utily's menu, follows the player's theme and gets Utily's navigation.

## A screen like the menu

`registerPages` registers a screen laid out like Utily's menu: a sidebar with the entries of a `SubPage`, their content in the middle, a side panel (`page.side()`) and sub pages with their own back history.

```java
UiRegistry ui = UtilyApi.get().ui();
ui.registerPages("mymod:storage", ctx -> SubPage.of("mymod:storage", "Storage", Icons.CHEST)
        .item("Search", Icons.SEARCH, page -> searchPage(page, ctx.string("query", "")))
        .item("Chests", Icons.CHEST, this::chestsPage)
        .up("mymod:overview"));
ui.open("mymod:storage", Map.of("query", "diamond"));
```

- `ScreenContext` holds the arguments given to `open` (`get`, `string`, `integer`, `flag`).
- `SubPage.group(title, icon)` starts a foldable category in the sidebar, `itemAlone(...)` puts an entry outside of categories, `select(index)` opens another entry first.
- `registerScreen(id, factory)` registers any `UiScreen` (or a `SimpleScreen`) instead.
- `open(id, args)` opens a registered screen on top of the Utily screen shown, if any; `screens()` lists the ids, `unregisterScreen(id)` removes one.

## Up instead of Back

The entry at the top of the sidebar goes **up** one level in Utily's hierarchy and shows where to: its name, and the tooltip "Up to …". It never closes the menu. Esc stays Back.

| Opened from | "Up" leads to |
| --- | --- |
| A Utily screen or page | That screen again. |
| The game (a key, a command) | The page set with `SubPage.up(pageId)` (since revision 7). |
| The game, without `up` | The first page of your mod's group in the menu (the screen id's namespace), else your mod in the mod list, else the menu. |

Set `up` when your screen belongs to a page of your own:

```java
SubPage.of("mymod:storage", "Storage", Icons.CHEST)
        .item("Chests", Icons.CHEST, this::chestsPage)
        .up("mymod:overview");   // the page id of your UtilyPage
```

## Sub pages inside a page

Inside a page, `page.openSubPage(SubPage)` opens a sub page with the same sidebar layout; the sidebar's top entry leads back up to the page. `page.side().open(...)` opens something in the side panel with its own history. See [Menu pages](menu-pages.md).

## Dialogs

`Dialogs` shows confirmations, text input and choices in Utily's look on top of any screen. See [Registrations](registries.md).
