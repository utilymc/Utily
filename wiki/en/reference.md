# API reference

Every public type of the Utily API, revision 10 (revisions 6 to 10 at the end). Explanations and examples are on the topic pages.

## dev.utily.api

### UtilyPlugin

Fabric entrypoint `utily`. Called on the client once the game has finished loading.

| Member | Meaning |
| --- | --- |
| `void onUtilyInit(UtilyApi api)` | Register your HUD elements and pages here. |

### UtilyApi

| Member | Meaning |
| --- | --- |
| `static UtilyApi get()` | The running instance. Available after Utily's client initializer ran. |
| `int revision()` | API revision, currently 10. |
| `HudRegistry hud()` | HUD elements. |
| `UiRegistry ui()` | Menu pages and screens. |
| `void toast(String title, String text)` | Ore-styled notification. |
| `void openMenu()` | Opens Utily's menu. |
| `List<UtilyAddon> addons()` | Installed addons. Since revision 2. |

### UtilyAddon

`record UtilyAddon(String modId, String name, String version, String description, Type type)`. Since revision 2.

| Member | Meaning |
| --- | --- |
| `enum Type { INTERNAL, EXTERNAL }` | Official or external addon. |
| `static List<UtilyAddon> all()` | Every installed addon, by name. |
| `static Optional<UtilyAddon> of(String modId)` | The addon with this mod id. |
| `static boolean isAddon(String modId)` | Whether the mod is an addon. |

See [Addons](addons.md).

## dev.utily.api.hud

### HudRegistry

| Member | Meaning |
| --- | --- |
| `void register(HudElement element)` | Adds an element, replacing one with the same id. |
| `void unregister(String id)` | Removes an element. |
| `HudElement text(String id, String title, Supplier<String> line)` | One-line text element. Empty text hides it. |
| `HudElement lines(String id, String title, Supplier<List<String>> lines)` | Multi-line text element. An empty list hides it. |
| `List<HudElement> all()` | All elements. |
| `HudOptions options(String id)` | The player's values for an element's own settings. Since revision 2. |
| `boolean isEnabled(String id)` | Whether the element is switched on. |
| `void setEnabled(String id, boolean enabled)` | Switches the element on or off. |
| `void openEditor()` | Opens the HUD editor. |

### HudElement

| Member | Default |
| --- | --- |
| `String id()` | required |
| `String title()` | required |
| `int width()`, `int height()` | required |
| `void render(HudCanvas canvas)` | required |
| `boolean hasContent()` | `true` |
| `HudAnchor defaultAnchor()` | `TOP_LEFT` |
| `int defaultX()`, `int defaultY()` | `4` |
| `boolean enabledByDefault()` | `true` |
| `void settings(HudSettings settings)` | empty. Since revision 2. |
| `String owner()` | namespace of the id |

### HudAnchor

`TOP_LEFT`, `TOP_CENTER`, `TOP_RIGHT`, `CENTER_LEFT`, `CENTER`, `CENTER_RIGHT`, `BOTTOM_LEFT`, `BOTTOM_CENTER`, `BOTTOM_RIGHT`. Methods: `column()` (0 to 2), `row()` (0 to 2), `static of(int index)`.

### HudCanvas

| Member | Meaning |
| --- | --- |
| `panel(x, y, w, h)` | Ore panel, follows the player's look. |
| `text(s, x, y)` | Text in the player's text color. |
| `text(s, x, y, argb)` | Text in a fixed color. |
| `textBold(s, x, y, argb)` | Bold text. |
| `int textWidth(s)` | Text width. |
| `fill(x0, y0, x1, y1, argb)` | Rectangle. |
| `int tag(s, x, y, color)` | Ore tag, returns its width. |
| `progress(x, y, w, h, fraction)` | Progress bar. |
| `icon(icon, x, y, argb)` | 8×8 icon. |
| `Gfx gfx()` | Raw drawing surface. |
| `boolean editing()` | Drawn in the editor or the HUD page preview. |
| `float partialTick()` | Partial tick. |
| `HudOptions options()` | Element settings. Since revision 2. |
| `Style style()` | The player's look. Since revision 2. |
| `int textColor()` | Color of `text(s, x, y)`. Since revision 2. |
| `record Style(boolean background, float backgroundOpacity, int textColor)` | `textColor` 0 means Utily's color. `Style.DEFAULT` is on, 1.0, 0. |

### HudSettings

Since revision 2. All builder methods return the same `HudSettings`.

| Member | Meaning |
| --- | --- |
| `toggle(key, label, description, boolean default)` | Switch. |
| `toggle(key, label, boolean default)` | Switch without description. |
| `slider(key, label, min, max, step, double default)` | Number. |
| `choice(key, label, List<String> options, String default)` | One of several strings. |
| `color(key, label, int defaultArgb)` | Color. |
| `text(key, label, String default)` | Text. |
| `List<Setting> all()` | Everything declared, in order. |
| `Setting get(key)` | One setting or `null`. |
| `enum Kind { TOGGLE, SLIDER, CHOICE, COLOR, TEXT }` | Kind of a setting. |
| `record Setting(kind, key, label, description, defaultValue, min, max, step, options)` | One declared setting. |

### HudOptions

Since revision 2. Unset values return the declared default.

| Member | Meaning |
| --- | --- |
| `boolean bool(key)` | Switch. |
| `double number(key)` | Slider. |
| `int integer(key)` | Slider, rounded. |
| `String string(key)` | Text or choice. |
| `int color(key)` | Color as `0xAARRGGBB`. |

## dev.utily.api.ui

### UiRegistry

| Member | Meaning |
| --- | --- |
| `void registerPage(UtilyPage page)` | Adds a page, replacing one with the same id. |
| `void unregisterPage(String pageId)` | Removes a page. |
| `List<UtilyPage> pages()` | All pages. |
| `void group(String groupId, String title, Icons icon)` | Name and icon of a page group. Since revision 3. |
| `void openPage(String pageId)` | Opens the menu on a page. |
| `void openScreen(UiScreen screen)` | Opens a screen built with Utily's toolkit. |

### UtilyPage

| Member | Default |
| --- | --- |
| `String id()` | required |
| `String title()` | required |
| `Icons icon()` | `Icons.PUZZLE` |
| `int order()` | `500` |
| `void build(PageBuilder page)` | required |
| `String group()` | `null` (the id's namespace). Since revision 3. |
| `boolean visible()` | `true`. Since revision 3. |
| `String badge()`, `String tooltip()` | `null`. Since revision 3. |
| `void onOpen()`, `void onClose()` | nothing. Since revision 3. |

### Pages

Since revision 3. `static Pages.Spec page(String id, String title)`, `page(String id, Supplier<String> title)`. `Pages.Spec` is a `UtilyPage` with `icon`, `order`, `group`, `content`, `then`, `visibleWhen`, `badge`, `tooltip`, `onOpen`, `onClose` and `register()`.

### PageBuilder

| Member | Meaning |
| --- | --- |
| `section(title, description, content)`, `section(title, content)` | A section box. |
| `widget(w)` | A widget on the page background. |
| `columns(leftWeight, rightWeight, left, right)` | Two columns. |
| `wide(maxWidth)`, `int maxWidth()` | Wider single column. |
| `split(pageWeight, sideWeight)`, `float split()` | Width shared with the side panel. Since revision 2. |
| `SidePanel side()` | The side panel. |
| `openSubPage(SubPage)`, `closeSubPage()` | Sub pages. Since revision 2. |
| `rebuild()` | Builds the page again. |
| `UiScreen screen()` | The screen showing the page. |
| `Container root()` | The page's widget container. |

### PageBuilder.SectionBuilder

`toggle`, `checkbox`, `slider`, `button`, `buttons`, `textField`, `dropdown`, `text`, `muted`, `divider`, `widget`, `custom`. See [Menu pages](menu-pages.md).

### SidePanel

| Member | Meaning |
| --- | --- |
| `root(title, content)`, `root(title, icon, content)` | Base view. |
| `open(key, title, content)`, `open(key, title, icon, content)` | View on top of the current one. |
| `show(key, title, icon, content)` | Replaces the history with one view. |
| `boolean canGoBack()`, `back()`, `clear()` | History. |
| `View current()`, `String currentKey()` | The view on screen. |
| `refresh()` | Builds the current view again. |
| `boolean available()` | The panel is shown next to the page. |
| `boolean active()` | The page put anything into the panel. |
| `record View(key, title, icon, content)` | One view. |

### SubPage

Since revision 2.

| Member | Meaning |
| --- | --- |
| `static SubPage of(key, title, icon)` | New sub page. |
| `header(content)` | Above every entry. |
| `content(content)` | Content without entries. |
| `item(title, icon, content)` | Sidebar entry. |
| `action(title, icon, action)` | Sidebar entry that runs an action. |
| `select(index)` | Entry shown first. |
| `record Item(title, icon, content, action)` | One entry. `isAction()` |

### SimpleScreen

| Member | Meaning |
| --- | --- |
| `SimpleScreen(String title, UiScreen parent, Consumer<PageBuilder> builder)` | Ore screen with a scrolling page. `parent` may be `null`. |
| `maxWidth(int w)` | Width of the page, default 360. |
| `rebuild()` | Runs the builder again. |

## dev.utily.api.ui.template

Since revision 3. Explanations and examples: [Page templates](templates.md).

### Option

Base of every option. `Option<T, O>`: `T` is the value type, `O` the option's own type.

| Member | Meaning |
| --- | --- |
| `label(text)`, `description(text)`, `defaultValue(value)` | What is shown, the reset value. |
| `visibleWhen(condition)`, `enabledWhen(condition)` | Shown / greyed out. |
| `onChange(listener)`, `keywords(words...)` | Change listener, more search words. |
| `key()`, `label()`, `description()`, `defaultValue()`, `value()` | Reading. |
| `visible()`, `enabled()`, `changed()`, `matches(query)` | State. |
| `reset()` | Back to the default. |
| `Widget widget()` | The row. Override it for an own kind. |
| `changedHook(runnable)` | Used by templates to save after changes. |

### Options

Factories. Basic kinds: `toggle`, `slider`, `choice` (three forms), `color`, `text`, `number`, `button`, `note`, `custom`. Presets: `enabled`, `percent`, `volume`, `seconds`, `blocks`, `anchor`. Kinds: `ToggleOption`, `SliderOption` (`format`, `range`), `ChoiceOption` (`name`, `without`, `with`), `ColorOption`, `TextOption` (`placeholder`, `filter`, `maxLength`), `NumberOption`, `ButtonOption` (`variant`, `icon`), `NoteOption`, `CustomOption`.

### OptionList

| Member | Meaning |
| --- | --- |
| `category(id, title, description)`, `category(id)` | Get or make a category. |
| `categories()`, `moveCategory(id, index)`, `removeCategory(id)` | Categories. |
| `find(key)`, `find(key, kind)`, `replace(key, option)`, `move(key, categoryId)`, `remove(key)`, `all()` | Options. |
| `Category.add(option)`, `add(index, option)`, `addAfter(key, option)`, `options()`, `title(..)`, `description(..)` | One category. |

### SettingsTemplate, ListTemplate, InfoTemplate, DashboardTemplate

Each is a `Consumer<PageBuilder>`: pass it to `Pages.Spec.content`, or call `build(page)` in your own page. Their setters are listed on [Page templates](templates.md).

## Revision 4

### UtilyApi (new)

| Member | Meaning |
| --- | --- |
| `ThemeRegistry themes()` | Themes and theme tokens. See [Themes](themes.md). |
| `ItemRegistry items()` | Items: list, names, search, drawing. See [Items](items.md). |
| `IconRegistry icons()` | Icons from pixels, textures and fonts; shared icons. |
| `NotificationRegistry notifications()` | Cards in Utily's notification feed. |
| `TooltipRegistry tooltips()` | Lines in item tooltips. |
| `KeyRegistry keys()` | Key actions on Utily's key page. |
| `ContainerOverlayRegistry overlays()` | Additions to container screens. |
| `WorldMarkers markers()` | Marks in the world. |
| `SearchRegistry search()` | Results in the menu search. |

All `register` calls return a `Registration` (`unregister()`; `Registration.NONE` when refused).

### dev.utily.api.hud (new)

| Type | Members |
| --- | --- |
| `HudKit` | `panel`, `card`, `divider`, `text`, `muted`, `title`, `value`, `badge`, `progress`, `keyHint`, `icon`, `item`, `itemStack`, `arrow`, `triangle`, `fit`, `textWidth`; colors `text()`, `muted()`, `accent()`, `good()`, `warn()`, `bad()`, `info()`, `fade(argb)`, `alpha()`; static `number(v)`, `duration(ms)`, `badgeWidth`, `keyHintWidth`. |
| `HudBox` | Leaves `text`, `muted`, `bold`, `item`, `itemStack`, `icon`, `badge`, `keyHint`, `progress`, `divider`, `space`, `custom`; containers `column`, `row`, `spread`, `panel`, `card`; modifiers `pad`, `minWidth`, `faded`; `width()`, `height()`, `render(kit, x, y, w)`, `render(canvas, x, y)`. |
| `HudBoxElement` | `HudBoxElement(id, title)`, `build(editing)`, `invalidate()`. |
| `HudAnim` | `now`, `progress`, `easeOut`, `easeIn`, `easeInOut`, `fadeInOut`, `approach`, `pulse`. |
| `HudCardStack<T>` | `HudCardStack(max)`, `fade`, `gap`, `slide`, `push`, `remove`, `clear`, `isEmpty`, `values`, `box(anchor, view)`. |
| `HudElementSettings` | `exists`, `enabled`, `anchor`, `offsetX`, `offsetY`, `position`, `scale`, `look`, `background`, `backgroundOpacity`, `textColor`, `options`, `option`, `reset`, `resetLook`, `resetOptions`. |
| `HudEvent` | `elementId()`, `kind()` (`ENABLED`, `POSITION`, `SCALE`, `LOOK`, `OPTION`, `RESET`, `EDITOR`), `optionKey()`. |
| `HudRegistry` (new calls) | `box(id, title, build)`, `settings(id)`, `openEditor(selectId)`, `openSettings(id)`, `editorGrid`, `editorSnap`, `onChange(id, listener)`, static `editorOpen()`. |
| `HudElement` (new) | `look()` with `Look.ALL`, `TEXT_ONLY`, `BACKGROUND_ONLY`, `FIXED`, `withDefaults(style)`. |
| `HudSettings` (new) | `option(option)`, `category(id, title, description)`, `options(list)`, `optionList()`, `stored(key, default)`. |
| `HudCanvas` (new) | `anchor()`, `kit()`. |

### dev.utily.api.ui (new)

| Type | Members |
| --- | --- |
| `UiRegistry` (new calls) | `registerScreen(id, factory)`, `registerPages(id, build)`, `unregisterScreen(id)`, `screens()`, `open(id, args)`, `open(id)`, `group(id, title, Icon)`. |
| `ScreenContext` | `id()`, `args()`, `parent()`, `get(key)`, `string(key, fallback)`, `integer(key, fallback)`, `flag(key)`. |
| `Dialogs` | `info`, `confirm`, `prompt`, `choose`, `pickItem`, `custom`, `contextMenu`; `MenuEntry.of`, `separator`, `disabled`, `enabled`, `destructive`. |
| `Icon` | `id()`, `width()`, `height()`, `draw(gfx, x, y, argb)`. |
| `IconRegistry` | `register(id, icon)`, `get(id)`, `find(id)`, `ids()`, `sprite(...)`, `glyph(...)`, `pixels(...)`. |
| `UtilyPage` (new) | `glyph()`, `opensScreen()`. |
| `Pages.Spec` (new) | `icon(Icon)`, `opens(screenId)`. |
| `SubPage`, `SidePanel` (new) | Overloads that take any `Icon`. |
| `Options` (new kinds) | `secret`, `item` (`ItemOption`), `key` (`KeyOption`), `list` (`ListOption`); `TextOption.secret()`. |

### Other packages

| Type | Members |
| --- | --- |
| `ItemRegistry`, `ItemInfo` | `all`, `get`, `exists`, `name`, `search`, `ready`, `draw`, `drawStack`, `idOf`; `ItemInfo(id, name, modId, modName, tab)`. |
| `ThemeRegistry` | `all`, `get`, `current`, `hud`, `hudFollowsMenu`, `set`, `setHud`, `register`, `unregister`, `tokens`, `registerToken`, `color`, `hudColor`, `number`, `flag`, `choice`, `value(theme, token)`, `onChange`, `toJson`, `fromJson`. |
| `Theme` | `create(id, name)`, `name`, `author`, `description`, `base`, `color`, `number`, `flag`, `choice`, `set`, `remove`, `values`, `raw`, `copy`; `DEFAULT_ID`. |
| `ThemeToken` | `color`, `number`, `flag`, `choice` factories, `withLabel`; `id`, `kind`, `group`, `defaultValue`, `choices`, `min`, `max`. |
| `NotificationRegistry`, `Notification` | `show`, `dismiss`, `clear`, `current`, `visible`; `of`, `line`, `lines`, `itemRow`, `footer`, `item`, `stack`, `icon`, `accent`, `duration`, `key`, `progress`, `onClick`. |
| `TooltipRegistry`, `TooltipLine` | `register(id, title, provider)`, `unregister`, `ids`, `enabled`, `setEnabled`; `Context(itemId, stack, advanced, shiftDown)`; `TooltipLine.of`, `color`, `accent`, `muted`. |
| `KeyRegistry` | `register(KeyAction)`, `unregister`, `display`, `binding`, `bound`, `ids`; `KeyAction.of(id, title, defaultKey, run)`, `group`. |
| `ContainerOverlayRegistry` | `register(id, placement, overlay)`, `unregister`, `ids`, static `outlineSlot`; `Placement`, `ContainerInfo`, `SlotInfo`, `ContainerOverlay` (`build`, `tooltip`, `click`, `paint`). |
| `WorldMarkers` | `add`, `remove`, `removeGroup`, `clear`, `all`, `provider`, `nearest`; `Marker.block`, `Marker.area` and its settings; `Nearest(marker, distance, bearing, countInDimension)`. |
| `SearchRegistry` | `register(id, title, provider)`, `unregister`, `ids`, `search`, `open`, static `score`; `Result.of`, `subtitle`, `icon`, `item`, `score`. |

## Revision 5

| Type | Members |
| --- | --- |
| `UtilyApi` (new) | `IndexRegistry index()`. See [Utily Index](index-api.md). |
| `IndexRegistry` | `versions`, `currentVersion`, `all(kind)`, `get(kind, id)`, `search(query, kinds, limit)`, `versionsOf`, `existsIn`, `idsIn`, `hasImage`, `imageFile`, `draw(gfx, ...)`, `draw(canvas, ...)`, `progress`, `rebuild`, `onChange`; `Kind` (`ITEM`, `BLOCK`, `EFFECT`, `ENTITY`, `key()`, `of(key)`), `Entry(kind, id, name, modId, modName, group)`, `Progress(running, done, total, waiting, current)` with `fraction()`. |
| `Gfx` (new) | `itemLive`, `effectLive`, `entityLive`: render a thing now, without Utily Index's picture. `item` draws the picture when it is made. |
| `UiRegistry` (new) | `groupPage(groupId, pageId)`: the page a category button shows in the content area. |

## Revisions 6 to 10

| Type | Members |
| --- | --- |
| `UtilyApi` (6, 9) | `SandboxRegistry sandbox()`, `InventoryRegistry inventory()`. |
| `SandboxRegistry` (6) | `value(id, description, supplier)`, `post(id, data)`, `active()`. See [Utily Sandbox](sandbox.md). |
| `SubPage` (7) | `up(pageId)`, `up()`. See [Screens and navigation](screens.md). |
| `IndexRegistry` (8) | `Kind.CUSTOM`, `customItems()`, `CustomItem(key, baseId, name, lore, server, firstSeen, lastSeen, seen, model, customModelData, seenIn)` (the last three since 10). |
| `HudElement` (9) | `visibility()`, `menu()`, `command()`. |
| `HudVisibility` (9) | `HudVisibility(chat, inventory, other)` with `null` = global; `GLOBAL`, `PLAYING_ONLY`, `WITH_INVENTORY`. |
| `HudMenu` (9) | `HudMenu(scope, title)`; `own()`, `containers()`, `all()`, `titled(text)`, `matches(own, title)`; `OWN`, `CONTAINERS`, `ALL`. |
| `HudCanvas.Style` (9) | `mainColor`, `secondColor`, `accentColor`, `bold`, `withColors(main, second, accent, bold)`. |
| `HudText` (9) | `parse(markup)` to `Run(text, color, flags)`, `escape`, `plain`, `isHex`, `isTagName`, `hex`; `ROLES`, `BOLD`, `ITALIC`, `UNDERLINE`, `STRIKE`. |
| `HudKit` (9) | `main`, `second`, `color(name)`, `rich`, `richWidth`, `richWidthOf`, `richValue`, `stack`, `indexIcon`. |
| `HudBox` (9) | `rich`, `bar`, `stack`, `grid`, `icon(kind, id, size)`, `when`. |
| `ThemeRegistry` (9) | `HUD_TAG`, `hudTags()`, `hudTag(name, fallback)`. |
| `InventoryRegistry` (9) | `player()`, `onChange(listener)`, `lastContainer()`, `remembered(dimension, x, y, z)`, `remembered(server, dimension, x, y, z)`, `rememberedHere(max)`. See [Inventory API](inventory-api.md). |
| `InventoryView` (9) | `main`, `selected`, `hand`, `armor`, `offhand`, `cursor`, `open`, `version`, `all`, `count`, `find`, `free`, `source`, `slot`. |
| `ContainerView` (9) | `title`, `type`, `slots`, `place`, `seen`, `count`, `find`; `Place(server, dimension, x, y, z, block)`, `same`. |
| `Stack` (9) | `id`, `key`, `count`, `isEmpty`, `name`, `lore`, `damage`, `maxDamage`, `durability`, `enchantments`, `rarity`, `glint`, `tags`, `handle`; `EMPTY`, `of(...)`. |
| `ItemQuery` (9) | `of(text)`, `test(stack)`, `count(stacks)`, `find(stacks)`. |
| `InventoryChange` (9) | `stack`, `delta`, `reason`, `place`, `id`, `key`, `gained`; `PICKUP`, `DROP`, `CRAFT`, `CONTAINER`, `BREAK`, `USE`, `OTHER`, `REASONS`. |
| `ItemGrid`, `PageBuilder.SectionBuilder` (9) | `ItemGrid.stacks(supplier)`, `ItemGrid.tooltip(stack)`, `onClick`; `SectionBuilder.stacks(supplier, columns)`. |
| `IndexRegistry.CustomItem` (10) | `model()` (the item model the server gave it), `customModelData()`, `seenIn()` (where it was seen). See [Utily Index](index-api.md). |
