# Page templates and options

Since API revision 3. A page can be built from ready-made parts instead of row by row. Every part can be changed, extended or left out, and a page can mix parts with its own `PageBuilder` code. Building a page completely by hand stays possible, see [Menu pages](menu-pages.md).

| Part | What it is |
| --- | --- |
| `Options` | Ready-made options: basic kinds and presets with label, range and format already set. |
| `OptionList` | Options in categories. Add, find, replace, move and remove them. |
| `SettingsTemplate` | A settings page made from an `OptionList`, with search and reset per section. |
| `ListTemplate` | A list with icons, tags, switches, search and details in the side panel. |
| `InfoTemplate` | An about page: description, version, authors, links, changelog. |
| `DashboardTemplate` | Tiles with live values and a row of buttons. |
| `Pages` | A page set up in one expression, with all page options. |

All of them live in `dev.utily.api.ui.template`, except `Pages` in `dev.utily.api.ui`.

## A settings page in a few lines

```java
OptionList list = new OptionList();
list.category("general", "General", null)
        .add(Options.enabled(() -> cfg.enabled, v -> cfg.enabled = v))
        .add(Options.percent("opacity", "Panel opacity", () -> cfg.opacity, v -> cfg.opacity = v).defaultValue(0.8))
        .add(Options.anchor("position", "Position", () -> cfg.anchor, v -> cfg.anchor = v).defaultValue(0));
list.category("sound", "Sound", "When the mod plays a sound")
        .add(Options.volume("volume", "Volume", () -> cfg.volume, v -> cfg.volume = v));

Pages.page("mymod:settings", "My Mod")
        .icon(Icons.GEAR)
        .content(new SettingsTemplate(list).onSave(cfg::save))
        .register();
```

Each category is one section. `onSave` runs after every change. With more than six options a search field is shown on top. Sections with options that have a default get a "Reset this section" button.

## Options

### Basic kinds

| Method | Value |
| --- | --- |
| `toggle(key, label, get, set)` | `Boolean` |
| `slider(key, label, min, max, step, get, set)` | `Double` |
| `choice(key, label, values, names, get, set)` | any type, one of `values` |
| `choice(key, label, values, get, set)` | same, names from `toString()` |
| `choice(key, label, enumClass, name, get, set)` | an enum constant |
| `color(key, label, get, set)` | ARGB `Integer`, default `0` means "the mod's own color" |
| `text(key, label, get, set)` | `String` |
| `number(key, label, min, max, get, set)` | `Integer` typed in a field |
| `button(key, label, action)` | no value |
| `note(key, text)` | no value, a line of muted text |
| `custom(key, widget)` | no value, any widget |

### Presets

| Method | What is set |
| --- | --- |
| `enabled(get, set)` | Key `enabled`, translated label "Enabled", description, default `true`. |
| `percent(key, label, get, set)` | 0 to 1 in steps of 0.05, shown as percent. |
| `volume(key, label, get, set)` | Like `percent`, default 100 %, found by the search words "sound" and "volume". |
| `seconds(key, label, min, max, get, set)` | Whole seconds, shown as "12 s". |
| `blocks(key, label, min, max, get, set)` | Whole blocks, shown as "32 blocks". |
| `anchor(key, label, get, set)` | One of the nine screen positions as index 0 to 8, names translated. |

### Changing an option

Every setter returns the same option, so a ready-made option can be changed where it is made or later:

| Method | Meaning |
| --- | --- |
| `label(text)`, `description(text)` | What the player reads. |
| `defaultValue(value)` | The value "reset" goes back to. Without it the option is not reset. |
| `visibleWhen(condition)` | Shown only while the condition is true. Asked every frame. |
| `enabledWhen(condition)` | Greyed out while the condition is false. |
| `onChange(listener)` | Called after the player changed the value. |
| `keywords(words...)` | More words the search finds the option by. |

Kind specific: `SliderOption.format(...)` and `range(...)`, `ChoiceOption.name(value, name)`, `without(value)` and `with(value, name)`, `TextOption.placeholder(...)`, `filter(...)` and `maxLength(...)`, `ButtonOption.variant(...)` and `icon(...)`.

For a kind Utily does not have, subclass `Option` and return your own widget from `widget()`, or use `Options.custom`.

## OptionList

| Method | Meaning |
| --- | --- |
| `category(id, title, description)` | The category with this id, made at the end if there is none. |
| `category(id)` | The category, if there is one. |
| `Category.add(option)`, `add(index, option)`, `addAfter(key, option)` | Adds an option. An option with the same key in the category is replaced. |
| `find(key)`, `find(key, kind)` | An option in any category. |
| `replace(key, option)` | Puts another option in its place. |
| `move(key, categoryId)` | Moves an option to another category. |
| `remove(key)` | Removes an option. |
| `moveCategory(id, index)`, `removeCategory(id)` | Order and removal of categories. |
| `all()` | Every option in order. |

This makes lists easy to share: one part of a mod can prepare a list and another part can change it before it is shown.

```java
OptionList list = MySharedOptions.create();
list.find("opacity", Options.SliderOption.class).ifPresent(o -> o.label("Card opacity").defaultValue(1.0));
list.remove("position");
list.category("general").ifPresent(c -> c.addAfter("enabled", Options.note("hint", () -> "Changes apply at once.")));
```

## SettingsTemplate

| Method | Meaning |
| --- | --- |
| `SettingsTemplate(list)` | The template for an option list. |
| `onSave(runnable)` | Runs after every change. |
| `search(boolean)` | Search field on top. Default on, shown with more than six options. |
| `resetButtons(boolean)` | "Reset this section" buttons. Default on. |
| `before(content)`, `after(content)` | Own `PageBuilder` content above and below. |
| `options()` | The option list. |
| `build(page)` | Builds into a page. Use it inside your own `build` to mix. |

## ListTemplate

```java
new ListTemplate<Waypoint>(() -> waypoints.all(), Waypoint::name)
        .section("Waypoints", "Click one for details")
        .meta(w -> w.x() + ", " + w.z())
        .tags(w -> w.shared() ? List.of(new Misc.TagSpec("Shared", Ore.TAG_INFO)) : List.of())
        .toggle(Waypoint::shown, Waypoint::setShown)
        .details((w, side) -> side.section(w.name(), s -> s.text("Dimension: " + w.dimension())))
        .empty("No waypoints yet.");
```

| Method | Meaning |
| --- | --- |
| `ListTemplate(items, title)` | The entries (read each time the page is built) and their title. |
| `meta(fn)`, `description(fn)` | Small text after the title, one line below it. |
| `icon(painter)` | Draws the 28 by 28 icon. Without it a letter tile is shown. |
| `tags(fn)` | Colored tags, colors from `Ore` (`TAG_PRIMARY`, `TAG_INFO`, `TAG_NOTICE`, `TAG_WARNING`). |
| `dim(fn)` | Rows drawn faded. |
| `toggle(get, set)` | A switch on each row. |
| `details(fn)` | Content of the side panel for the clicked entry. |
| `onClick(fn)` | Runs when an entry is clicked. |
| `key(fn)` | Identifies an entry for the side panel. Default: its title. |
| `section(title, description)`, `empty(text)`, `search(boolean)` | Section heading, text for an empty list, search field. |
| `before(content)`, `after(content)` | Own content above and below. |

## InfoTemplate

```java
InfoTemplate.forMod("mymod")
        .changelog(MyMod.changelogMarkdown())
        .link("Discord", "https://example.com/discord", Icons.LINK);
```

`forMod` takes name, version, description, authors and the `homepage`, `sources` and `issues` links from the mod's `fabric.mod.json`. `title`, `version`, `description`, `authors`, `link`, `clearLinks`, `changelog`, `before` and `after` change any part. Description and changelog are Markdown.

## DashboardTemplate

```java
new DashboardTemplate("Storage", "Live numbers of this world")
        .tile("Chests", () -> String.valueOf(store.chests()))
        .tile("Queue", () -> String.valueOf(sync.pending()), () -> sync.pending() > 0 ? Ore.TAG_NOTICE : Ore.TAG_PRIMARY)
        .button("Open storage", Button.Variant.PRIMARY, Icons.SEARCH, MyMod::openStorage);
```

Tile values and colors are read every frame. `columns(n)` sets the tiles per row (default 3).

## Pages

`Pages.page(id, title)` returns a `Pages.Spec`, a `UtilyPage` with setters for every page option:

| Method | Meaning |
| --- | --- |
| `icon(icon)`, `order(n)`, `group(id)` | Sidebar icon, position and group. |
| `content(content)` | What the page shows: a template, own code, or both. |
| `then(content)` | More content after what is there. |
| `visibleWhen(condition)` | Shown in the sidebar only while true. |
| `badge(text)`, `tooltip(text)` | Short text on the entry, text on hover. |
| `onOpen(runnable)`, `onClose(runnable)` | The page was selected or left. |
| `register()` | Registers the page. |

Mixing a template with own sections:

```java
Pages.page("mymod:storage", "Storage")
        .group("mymod")
        .content(new DashboardTemplate("Storage", null).tile("Chests", () -> "12"))
        .then(page -> page.section("Tools", s -> s.button("Rebuild index", Button.Variant.SECONDARY, MyMod::reindex)))
        .register();
```

## What is fixed

Only what keeps the menu working:

- Page ids are namespaced (`mymod:settings`). Ids in Utily's namespace `utily` are refused for other mods.
- A page, option or template part that throws is shown as a short error note. The rest of the page and the menu keep working, and the error is logged.
- Pages of a mod that the player switched off live are hidden until it is switched on again.
