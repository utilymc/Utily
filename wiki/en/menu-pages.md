# Menu pages

Your mod can add pages to Utily's menu. They appear in the sidebar under "From other mods" and look like Utily's own pages.

## A first page

```java
public final class MyPage implements UtilyPage {
    @Override public String id() { return "mymod:settings"; }
    @Override public String title() { return "My mod"; }
    @Override public Icons icon() { return Icons.GEAR; }

    @Override
    public void build(PageBuilder page) {
        page.section("Zoom", "How the zoom key behaves", s -> {
            s.toggle("Smooth zoom", "Animate between levels", () -> Config.smooth, v -> Config.smooth = v);
            s.slider("Zoom level", 1, 10, 0.5, () -> Config.level, v -> Config.level = v);
            s.button("Reset", Button.Variant.DESTRUCTIVE, Config::reset);
        });
    }
}
```

Register it in your plugin:

```java
api.ui().registerPage(new MyPage());
```

`build` runs every time the page is opened. Read your values in the suppliers (`() -> Config.smooth`) so the page always shows the current state. Utily does not save your values; save them yourself in the setter.

If the page id starts with your mod id (`mymod:...`), Utily's "Mod settings" page lists your mod with the tag **Utily page** and opens this page. See [Mod settings](mod-settings.md).

### Methods of UtilyPage

| Method | Default | Meaning |
| --- | --- | --- |
| `String id()` | required | Namespaced id: `mymod:settings`. |
| `String title()` | required | Label in the sidebar. |
| `Icons icon()` | `Icons.PUZZLE` | Sidebar icon. |
| `int order()` | `500` | Position in the sidebar. Lower numbers come first. Utily's own pages use 0 to 100, its settings 990 and its about page 1000. |
| `void build(PageBuilder page)` | required | Builds the page. |
| `String group()` | `null` | Pages with the same group are listed together. `null` means the id's namespace, so all pages of a mod form one group. Since revision 3. |
| `boolean visible()` | `true` | `false` hides the page from the sidebar, for example while no world is open. Asked every frame. Since revision 3. |
| `String badge()` | `null` | Short text on the sidebar entry, for example a count. Since revision 3. |
| `String tooltip()` | `null` | Text shown when hovering the sidebar entry. Since revision 3. |
| `void onOpen()`, `void onClose()` | nothing | The page was selected, or another page was selected or the menu closed. Since revision 3. |

### Several pages

A mod can register as many pages as it likes. Under "From other mods" the pages of one group are listed together:

- A group with one page is a plain entry, as before.
- A group with several pages is one entry with the group's name. A click opens or closes it and shows its first page; its pages are listed below it.

The group's name is the mod's name when the group id is a mod id. Set another name and icon with `api.ui().group("mymod", "My Mod", Icons.GEAR)`. A group's button in the sidebar only folds and unfolds its pages; it never opens a sub menu. Since revision 5, `api.ui().groupPage("mymod", "mymod:overview")` also shows one of the group's pages in the content area when the button is clicked (a page that opens a screen of its own is refused). Ready-made page parts and a shorter way to set up pages are on [Page templates](templates.md).

## PageBuilder

| Method | Meaning |
| --- | --- |
| `section(title, description, content)` | A box with a title, an optional description and rows. |
| `section(title, content)` | The same without a description. |
| `widget(w)` | Any widget directly on the page background. |
| `columns(leftWeight, rightWeight, left, right)` | Two columns sharing the width by weight. They stack on narrow screens. |
| `wide(maxWidth)` | Lets a page without side panel use more width than the usual column. |
| `side()` | The side panel on the right, see below. |
| `split(pageWeight, sideWeight)` | How page and side panel share the width, for example `split(1.6f, 1.4f)`. Default 1.7 : 1.3. |
| `openSubPage(subPage)`, `closeSubPage()` | Sub pages, see below. |
| `rebuild()` | Builds the page again, for example after its data changed. |
| `screen()` | The screen that shows the page, for example to open a modal. |

### Rows in a section

The `content` of a section gets a `SectionBuilder`:

| Method | Widget |
| --- | --- |
| `toggle(label, description, get, set)` | Switch |
| `checkbox(label, get, set)` | Checkbox |
| `slider(label, min, max, step, get, set)` | Slider. `.format(v -> ...)` changes the shown value. |
| `dropdown(label, description, options, get, set)` | Dropdown. `get` and `set` use the index. |
| `textField(label, description, get, set)` | Text field. `.filter(...)`, `.placeholder(...)`, `.maxLength(n)`, `.onSubmit(...)` |
| `button(label, variant, action)` | Button. Variants: `HERO`, `PRIMARY`, `SECONDARY`, `DESTRUCTIVE`, `NEUTRAL`. `.icon(Icons.X)` adds an icon. |
| `buttons(b1, b2, ...)` | Buttons side by side with equal width. |
| `text(s)`, `muted(s)` | A line of text, normal or grey. |
| `divider()` | A thin line. |
| `custom(height, painter)` | A free drawing area. The painter gets `(gfx, x, y, width, height, mouseX, mouseY)`. |
| `widget(w)` | Any other widget. |

Every widget can be shown or enabled depending on a condition:

```java
s.slider("Zoom speed", 1, 5, 1, () -> Config.speed, v -> Config.speed = v)
 .visibleWhen(() -> Config.smooth);
s.button("Apply", Button.Variant.PRIMARY, Config::apply)
 .enabledWhen(Config::changed);
```

Tags (small colored labels) come from `Misc.tags(...)`:

```java
s.widget(Misc.tags(() -> List.of(new Misc.TagSpec("Beta", Ore.TAG_NOTICE))));
```

## Side panel

The side panel is the pane on the right. A page that never uses it stays a single column. Once the page puts a view into it, the menu splits into page and panel.

```java
SidePanel side = page.side();
side.root("Overview", Icons.INFO, b -> b.section("Nothing selected", null, s -> {}));

// in a list: show the clicked item, replacing what was there
s.button(item.name(), Button.Variant.SECONDARY,
        () -> side.show("mymod:item/" + item.id(), item.name(), Icons.INFO, b -> details(b, item)));
```

| Method | Meaning |
| --- | --- |
| `root(title, icon, content)` | Base view when nothing else is open. Call it on every build. |
| `show(key, title, icon, content)` | Replaces the whole history with one view. Use it when the player selects another item in a list. |
| `open(key, title, icon, content)` | Opens a view on top of the current one. The panel's back arrow returns. |
| `back()`, `clear()` | One view back, or back to the root. |
| `currentKey()` | Key of the view on screen, for example to mark the selected row. |
| `refresh()` | Builds the current view again. |

The key identifies a view. Opening a key that is already open does not stack it again.

## Sub pages

A sub page is a page below another one. While it is open, the sidebar shows "Back" at the top and the sub page's own entries below it.

```java
page.openSubPage(SubPage.of("mymod:item/42", "Item 42", Icons.INFO)
        .header(b -> b.section("Item 42", "Shown above every entry", s -> {}))
        .item("Overview", Icons.INFO, b -> b.section("Overview", s -> s.text("...")))
        .item("History", Icons.REFRESH, b -> b.section("History", s -> s.text("...")))
        .action("Settings", Icons.GEAR, b -> b.openSubPage(settingsPage())));
```

| Method | Meaning |
| --- | --- |
| `SubPage.of(key, title, icon)` | Creates a sub page. |
| `header(content)` | Built above the content of every entry. |
| `content(content)` | The content when the sub page has no entries. |
| `item(title, icon, content)` | A sidebar entry with its own content. |
| `action(title, icon, action)` | A sidebar entry that runs an action instead, for example opens a deeper sub page. |
| `select(index)` | The entry shown first. Without it, Utily shows the entry last shown for this key. |

`page.closeSubPage()` goes back to the page the sub page was opened from. The player can also use "Back" or Escape.

## Screens of your own

`SimpleScreen` is a ready Ore screen with a header and a scrolling page:

```java
api.ui().openScreen(new SimpleScreen("My mod", null, page -> {
    page.section("Hello", s -> s.text("A screen of my own"));
}).maxWidth(400));
```

The second argument is the screen to return to. With `null`, closing returns to the game.

## Other calls

| Call | Meaning |
| --- | --- |
| `api.ui().openPage(pageId)` | Opens Utily's menu on a page. |
| `api.ui().unregisterPage(pageId)` | Removes a page from the sidebar. |
| `api.ui().pages()` | All pages in the menu. |
| `api.openMenu()` | Opens Utily's menu. |
| `api.toast(title, text)` | Shows an Ore-styled notification at the top right, in menus and on the HUD. |

## Icons

`Icons` has these values: `CHECK`, `BACK`, `FORWARD`, `CLOSE`, `DOWN`, `UP`, `SEARCH`, `TOGGLE_ON`, `TOGGLE_OFF`, `HUD`, `EYE`, `MOUSE`, `PUZZLE`, `INFO`, `GEAR`, `LOCK`, `UNLOCK`, `REFRESH`, `DOWNLOAD`, `PLUS`, `TRASH`, `PAUSE`, `PLAY`, `DRAG`, `WARNING`, `KEYBOARD`, `IMAGE`, `LINK`.

## Tag colors

`Ore.TAG_NEUTRAL`, `Ore.TAG_PRIMARY` (green), `Ore.TAG_INFO` (blue), `Ore.TAG_NOTICE` (yellow), `Ore.TAG_WARNING` (red), `Ore.TAG_REALMS` (purple).
