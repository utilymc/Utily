# API-Referenz

Alle öffentlichen Typen der Utily-API, Revision 10 (Revisionen 6 bis 10 am Ende). Erklärungen und Beispiele stehen auf den Themenseiten.

## dev.utily.api

### UtilyPlugin

Fabric-Einstiegspunkt `utily`. Wird auf dem Client aufgerufen, sobald das Spiel fertig geladen hat.

| Mitglied | Bedeutung |
| --- | --- |
| `void onUtilyInit(UtilyApi api)` | Hier meldest du deine HUD-Elemente und Seiten an. |

### UtilyApi

| Mitglied | Bedeutung |
| --- | --- |
| `static UtilyApi get()` | Die laufende Instanz. Verfügbar, sobald Utilys Client-Initialisierung gelaufen ist. |
| `int revision()` | API-Revision, zurzeit 10. |
| `HudRegistry hud()` | HUD-Elemente. |
| `UiRegistry ui()` | Menüseiten und Bildschirme. |
| `void toast(String title, String text)` | Benachrichtigung im Ore-Stil. |
| `void openMenu()` | Öffnet Utilys Menü. |
| `List<UtilyAddon> addons()` | Installierte Addons. Seit Revision 2. |

### UtilyAddon

`record UtilyAddon(String modId, String name, String version, String description, Type type)`. Seit Revision 2.

| Mitglied | Bedeutung |
| --- | --- |
| `enum Type { INTERNAL, EXTERNAL }` | Offizielles oder externes Addon. |
| `static List<UtilyAddon> all()` | Alle installierten Addons, nach Name. |
| `static Optional<UtilyAddon> of(String modId)` | Das Addon mit dieser Mod-ID. |
| `static boolean isAddon(String modId)` | Ob die Mod ein Addon ist. |

Siehe [Addons](addons.md).

## dev.utily.api.hud

### HudRegistry

| Mitglied | Bedeutung |
| --- | --- |
| `void register(HudElement element)` | Meldet ein Element an und ersetzt eines mit derselben ID. |
| `void unregister(String id)` | Entfernt ein Element. |
| `HudElement text(String id, String title, Supplier<String> line)` | Einzeiliges Text-Element. Leerer Text blendet es aus. |
| `HudElement lines(String id, String title, Supplier<List<String>> lines)` | Mehrzeiliges Text-Element. Eine leere Liste blendet es aus. |
| `List<HudElement> all()` | Alle Elemente. |
| `HudOptions options(String id)` | Die Werte des Spielers für die eigenen Einstellungen eines Elements. Seit Revision 2. |
| `boolean isEnabled(String id)` | Ob das Element eingeschaltet ist. |
| `void setEnabled(String id, boolean enabled)` | Schaltet das Element ein oder aus. |
| `void openEditor()` | Öffnet den HUD-Editor. |

### HudElement

| Mitglied | Standard |
| --- | --- |
| `String id()` | Pflicht |
| `String title()` | Pflicht |
| `int width()`, `int height()` | Pflicht |
| `void render(HudCanvas canvas)` | Pflicht |
| `boolean hasContent()` | `true` |
| `HudAnchor defaultAnchor()` | `TOP_LEFT` |
| `int defaultX()`, `int defaultY()` | `4` |
| `boolean enabledByDefault()` | `true` |
| `void settings(HudSettings settings)` | leer. Seit Revision 2. |
| `String owner()` | Namensraum der ID |

### HudAnchor

`TOP_LEFT`, `TOP_CENTER`, `TOP_RIGHT`, `CENTER_LEFT`, `CENTER`, `CENTER_RIGHT`, `BOTTOM_LEFT`, `BOTTOM_CENTER`, `BOTTOM_RIGHT`. Methoden: `column()` (0 bis 2), `row()` (0 bis 2), `static of(int index)`.

### HudCanvas

| Mitglied | Bedeutung |
| --- | --- |
| `panel(x, y, w, h)` | Ore-Panel, folgt dem Aussehen nach Wahl des Spielers. |
| `text(s, x, y)` | Text in der Textfarbe des Spielers. |
| `text(s, x, y, argb)` | Text in einer festen Farbe. |
| `textBold(s, x, y, argb)` | Fetter Text. |
| `int textWidth(s)` | Textbreite. |
| `fill(x0, y0, x1, y1, argb)` | Rechteck. |
| `int tag(s, x, y, color)` | Ore-Tag, gibt seine Breite zurück. |
| `progress(x, y, w, h, fraction)` | Fortschrittsbalken. |
| `icon(icon, x, y, argb)` | 8×8-Icon. |
| `Gfx gfx()` | Rohe Zeichenfläche. |
| `boolean editing()` | Im Editor oder in der Vorschau der HUD-Seite gezeichnet. |
| `float partialTick()` | Teil-Tick. |
| `HudOptions options()` | Element-Einstellungen. Seit Revision 2. |
| `Style style()` | Aussehen nach Wahl des Spielers. Seit Revision 2. |
| `int textColor()` | Farbe von `text(s, x, y)`. Seit Revision 2. |
| `record Style(boolean background, float backgroundOpacity, int textColor)` | `textColor` 0 heißt Utilys Farbe. `Style.DEFAULT` ist an, 1.0, 0. |

### HudSettings

Seit Revision 2. Alle Builder-Methoden geben dasselbe `HudSettings` zurück.

| Mitglied | Bedeutung |
| --- | --- |
| `toggle(key, label, description, boolean default)` | Schalter. |
| `toggle(key, label, boolean default)` | Schalter ohne Beschreibung. |
| `slider(key, label, min, max, step, double default)` | Zahl. |
| `choice(key, label, List<String> options, String default)` | Einer von mehreren Strings. |
| `color(key, label, int defaultArgb)` | Farbe. |
| `text(key, label, String default)` | Text. |
| `List<Setting> all()` | Alles Festgelegte, in Reihenfolge. |
| `Setting get(key)` | Eine Einstellung oder `null`. |
| `enum Kind { TOGGLE, SLIDER, CHOICE, COLOR, TEXT }` | Art einer Einstellung. |
| `record Setting(kind, key, label, description, defaultValue, min, max, step, options)` | Eine festgelegte Einstellung. |

### HudOptions

Seit Revision 2. Nicht gesetzte Werte liefern den festgelegten Standard.

| Mitglied | Bedeutung |
| --- | --- |
| `boolean bool(key)` | Schalter. |
| `double number(key)` | Schieberegler. |
| `int integer(key)` | Schieberegler, gerundet. |
| `String string(key)` | Text oder Auswahl. |
| `int color(key)` | Farbe als `0xAARRGGBB`. |

## dev.utily.api.ui

### UiRegistry

| Mitglied | Bedeutung |
| --- | --- |
| `void registerPage(UtilyPage page)` | Fügt eine Seite hinzu und ersetzt eine mit derselben ID. |
| `void unregisterPage(String pageId)` | Entfernt eine Seite. |
| `List<UtilyPage> pages()` | Alle Seiten. |
| `void group(String groupId, String title, Icons icon)` | Name und Icon einer Seitengruppe. Seit Revision 3. |
| `void openPage(String pageId)` | Öffnet das Menü auf einer Seite. |
| `void openScreen(UiScreen screen)` | Öffnet einen Bildschirm aus Utilys Baukasten. |

### UtilyPage

| Mitglied | Standard |
| --- | --- |
| `String id()` | Pflicht |
| `String title()` | Pflicht |
| `Icons icon()` | `Icons.PUZZLE` |
| `int order()` | `500` |
| `void build(PageBuilder page)` | Pflicht |
| `String group()` | `null` (der Namensraum der ID). Seit Revision 3. |
| `boolean visible()` | `true`. Seit Revision 3. |
| `String badge()`, `String tooltip()` | `null`. Seit Revision 3. |
| `void onOpen()`, `void onClose()` | nichts. Seit Revision 3. |

### Pages

Seit Revision 3. `static Pages.Spec page(String id, String title)`, `page(String id, Supplier<String> title)`. `Pages.Spec` ist eine `UtilyPage` mit `icon`, `order`, `group`, `content`, `then`, `visibleWhen`, `badge`, `tooltip`, `onOpen`, `onClose` und `register()`.

### PageBuilder

| Mitglied | Bedeutung |
| --- | --- |
| `section(title, description, content)`, `section(title, content)` | Ein Abschnitt. |
| `widget(w)` | Ein Widget auf dem Seitenhintergrund. |
| `columns(leftWeight, rightWeight, left, right)` | Zwei Spalten. |
| `wide(maxWidth)`, `int maxWidth()` | Breitere einzelne Spalte. |
| `split(pageWeight, sideWeight)`, `float split()` | Breite, die sich die Seite mit der Seitenleiste teilt. Seit Revision 2. |
| `SidePanel side()` | Die Seitenleiste. |
| `openSubPage(SubPage)`, `closeSubPage()` | Unterseiten. Seit Revision 2. |
| `rebuild()` | Baut die Seite neu. |
| `UiScreen screen()` | Der Bildschirm, der die Seite zeigt. |
| `Container root()` | Der Widget-Container der Seite. |

### PageBuilder.SectionBuilder

`toggle`, `checkbox`, `slider`, `button`, `buttons`, `textField`, `dropdown`, `text`, `muted`, `divider`, `widget`, `custom`. Siehe [Menüseiten](menu-pages.md).

### SidePanel

| Mitglied | Bedeutung |
| --- | --- |
| `root(title, content)`, `root(title, icon, content)` | Grundansicht. |
| `open(key, title, content)`, `open(key, title, icon, content)` | Ansicht über der aktuellen. |
| `show(key, title, icon, content)` | Ersetzt den Verlauf durch eine Ansicht. |
| `boolean canGoBack()`, `back()`, `clear()` | Verlauf. |
| `View current()`, `String currentKey()` | Die sichtbare Ansicht. |
| `refresh()` | Baut die aktuelle Ansicht neu. |
| `boolean available()` | Die Leiste wird neben der Seite gezeigt. |
| `boolean active()` | Die Seite hat etwas in die Leiste gelegt. |
| `record View(key, title, icon, content)` | Eine Ansicht. |

### SubPage

Seit Revision 2.

| Mitglied | Bedeutung |
| --- | --- |
| `static SubPage of(key, title, icon)` | Neue Unterseite. |
| `header(content)` | Über jedem Eintrag. |
| `content(content)` | Inhalt ohne Einträge. |
| `item(title, icon, content)` | Eintrag in der Seitenleiste. |
| `action(title, icon, action)` | Eintrag, der eine Aktion ausführt. |
| `select(index)` | Eintrag, der zuerst gezeigt wird. |
| `record Item(title, icon, content, action)` | Ein Eintrag. `isAction()` |

### SimpleScreen

| Mitglied | Bedeutung |
| --- | --- |
| `SimpleScreen(String title, UiScreen parent, Consumer<PageBuilder> builder)` | Ore-Bildschirm mit scrollender Seite. `parent` darf `null` sein. |
| `maxWidth(int w)` | Breite der Seite, Standard 360. |
| `rebuild()` | Führt den Builder erneut aus. |

## dev.utily.api.ui.template

Seit Revision 3. Erklärungen und Beispiele: [Seitenvorlagen](templates.md).

### Option

Basis jeder Option. `Option<T, O>`: `T` ist der Werttyp, `O` der eigene Typ der Option.

| Mitglied | Bedeutung |
| --- | --- |
| `label(text)`, `description(text)`, `defaultValue(value)` | Was gezeigt wird, der Wert zum Zurücksetzen. |
| `visibleWhen(condition)`, `enabledWhen(condition)` | Sichtbar / ausgegraut. |
| `onChange(listener)`, `keywords(words...)` | Änderungs-Listener, weitere Suchwörter. |
| `key()`, `label()`, `description()`, `defaultValue()`, `value()` | Lesen. |
| `visible()`, `enabled()`, `changed()`, `matches(query)` | Zustand. |
| `reset()` | Zurück zum Standard. |
| `Widget widget()` | Die Zeile. Für eine eigene Art überschreiben. |
| `changedHook(runnable)` | Nutzen die Vorlagen, um nach Änderungen zu speichern. |

### Options

Fabrikmethoden. Grundarten: `toggle`, `slider`, `choice` (drei Formen), `color`, `text`, `number`, `button`, `note`, `custom`. Vorlagen: `enabled`, `percent`, `volume`, `seconds`, `blocks`, `anchor`. Arten: `ToggleOption`, `SliderOption` (`format`, `range`), `ChoiceOption` (`name`, `without`, `with`), `ColorOption`, `TextOption` (`placeholder`, `filter`, `maxLength`), `NumberOption`, `ButtonOption` (`variant`, `icon`), `NoteOption`, `CustomOption`.

### OptionList

| Mitglied | Bedeutung |
| --- | --- |
| `category(id, title, description)`, `category(id)` | Kategorie holen oder anlegen. |
| `categories()`, `moveCategory(id, index)`, `removeCategory(id)` | Kategorien. |
| `find(key)`, `find(key, kind)`, `replace(key, option)`, `move(key, categoryId)`, `remove(key)`, `all()` | Optionen. |
| `Category.add(option)`, `add(index, option)`, `addAfter(key, option)`, `options()`, `title(..)`, `description(..)` | Eine Kategorie. |

### SettingsTemplate, ListTemplate, InfoTemplate, DashboardTemplate

Jede ist ein `Consumer<PageBuilder>`: an `Pages.Spec.content` übergeben oder in der eigenen Seite `build(page)` aufrufen. Ihre Setter stehen unter [Seitenvorlagen](templates.md).

## Revision 4

### UtilyApi (neu)

| Mitglied | Bedeutung |
| --- | --- |
| `ThemeRegistry themes()` | Themes und Theme-Tokens. Siehe [Themes](themes.md). |
| `ItemRegistry items()` | Items: Liste, Namen, Suche, Zeichnen. Siehe [Items](items.md). |
| `IconRegistry icons()` | Symbole aus Pixeln, Texturen und Schriftarten; geteilte Symbole. |
| `NotificationRegistry notifications()` | Karten im Benachrichtigungs-Feed von Utily. |
| `TooltipRegistry tooltips()` | Zeilen in Item-Tooltips. |
| `KeyRegistry keys()` | Tastenaktionen auf Utilys Tastenseite. |
| `ContainerOverlayRegistry overlays()` | Ergänzungen von Container-Bildschirmen. |
| `WorldMarkers markers()` | Markierungen in der Welt. |
| `SearchRegistry search()` | Treffer in der Menüsuche. |

Alle `register`-Aufrufe geben eine `Registration` zurück (`unregister()`; `Registration.NONE`, wenn abgelehnt).

### dev.utily.api.hud (neu)

| Typ | Mitglieder |
| --- | --- |
| `HudKit` | `panel`, `card`, `divider`, `text`, `muted`, `title`, `value`, `badge`, `progress`, `keyHint`, `icon`, `item`, `itemStack`, `arrow`, `triangle`, `fit`, `textWidth`; Farben `text()`, `muted()`, `accent()`, `good()`, `warn()`, `bad()`, `info()`, `fade(argb)`, `alpha()`; statisch `number(v)`, `duration(ms)`, `badgeWidth`, `keyHintWidth`. |
| `HudBox` | Blätter `text`, `muted`, `bold`, `item`, `itemStack`, `icon`, `badge`, `keyHint`, `progress`, `divider`, `space`, `custom`; Container `column`, `row`, `spread`, `panel`, `card`; Modifikatoren `pad`, `minWidth`, `faded`; `width()`, `height()`, `render(kit, x, y, w)`, `render(canvas, x, y)`. |
| `HudBoxElement` | `HudBoxElement(id, title)`, `build(editing)`, `invalidate()`. |
| `HudAnim` | `now`, `progress`, `easeOut`, `easeIn`, `easeInOut`, `fadeInOut`, `approach`, `pulse`. |
| `HudCardStack<T>` | `HudCardStack(max)`, `fade`, `gap`, `slide`, `push`, `remove`, `clear`, `isEmpty`, `values`, `box(anchor, view)`. |
| `HudElementSettings` | `exists`, `enabled`, `anchor`, `offsetX`, `offsetY`, `position`, `scale`, `look`, `background`, `backgroundOpacity`, `textColor`, `options`, `option`, `reset`, `resetLook`, `resetOptions`. |
| `HudEvent` | `elementId()`, `kind()` (`ENABLED`, `POSITION`, `SCALE`, `LOOK`, `OPTION`, `RESET`, `EDITOR`), `optionKey()`. |
| `HudRegistry` (neue Aufrufe) | `box(id, title, build)`, `settings(id)`, `openEditor(selectId)`, `openSettings(id)`, `editorGrid`, `editorSnap`, `onChange(id, listener)`, statisch `editorOpen()`. |
| `HudElement` (neu) | `look()` mit `Look.ALL`, `TEXT_ONLY`, `BACKGROUND_ONLY`, `FIXED`, `withDefaults(style)`. |
| `HudSettings` (neu) | `option(option)`, `category(id, title, description)`, `options(list)`, `optionList()`, `stored(key, default)`. |
| `HudCanvas` (neu) | `anchor()`, `kit()`. |

### dev.utily.api.ui (neu)

| Typ | Mitglieder |
| --- | --- |
| `UiRegistry` (neue Aufrufe) | `registerScreen(id, factory)`, `registerPages(id, build)`, `unregisterScreen(id)`, `screens()`, `open(id, args)`, `open(id)`, `group(id, title, Icon)`. |
| `ScreenContext` | `id()`, `args()`, `parent()`, `get(key)`, `string(key, fallback)`, `integer(key, fallback)`, `flag(key)`. |
| `Dialogs` | `info`, `confirm`, `prompt`, `choose`, `pickItem`, `custom`, `contextMenu`; `MenuEntry.of`, `separator`, `disabled`, `enabled`, `destructive`. |
| `Icon` | `id()`, `width()`, `height()`, `draw(gfx, x, y, argb)`. |
| `IconRegistry` | `register(id, icon)`, `get(id)`, `find(id)`, `ids()`, `sprite(...)`, `glyph(...)`, `pixels(...)`. |
| `UtilyPage` (neu) | `glyph()`, `opensScreen()`. |
| `Pages.Spec` (neu) | `icon(Icon)`, `opens(screenId)`. |
| `SubPage`, `SidePanel` (neu) | Überladungen, die jedes `Icon` nehmen. |
| `Options` (neue Arten) | `secret`, `item` (`ItemOption`), `key` (`KeyOption`), `list` (`ListOption`); `TextOption.secret()`. |

### Weitere Pakete

| Typ | Mitglieder |
| --- | --- |
| `ItemRegistry`, `ItemInfo` | `all`, `get`, `exists`, `name`, `search`, `ready`, `draw`, `drawStack`, `idOf`; `ItemInfo(id, name, modId, modName, tab)`. |
| `ThemeRegistry` | `all`, `get`, `current`, `hud`, `hudFollowsMenu`, `set`, `setHud`, `register`, `unregister`, `tokens`, `registerToken`, `color`, `hudColor`, `number`, `flag`, `choice`, `value(theme, token)`, `onChange`, `toJson`, `fromJson`. |
| `Theme` | `create(id, name)`, `name`, `author`, `description`, `base`, `color`, `number`, `flag`, `choice`, `set`, `remove`, `values`, `raw`, `copy`; `DEFAULT_ID`. |
| `ThemeToken` | Fabriken `color`, `number`, `flag`, `choice`, `withLabel`; `id`, `kind`, `group`, `defaultValue`, `choices`, `min`, `max`. |
| `NotificationRegistry`, `Notification` | `show`, `dismiss`, `clear`, `current`, `visible`; `of`, `line`, `lines`, `itemRow`, `footer`, `item`, `stack`, `icon`, `accent`, `duration`, `key`, `progress`, `onClick`. |
| `TooltipRegistry`, `TooltipLine` | `register(id, title, provider)`, `unregister`, `ids`, `enabled`, `setEnabled`; `Context(itemId, stack, advanced, shiftDown)`; `TooltipLine.of`, `color`, `accent`, `muted`. |
| `KeyRegistry` | `register(KeyAction)`, `unregister`, `display`, `binding`, `bound`, `ids`; `KeyAction.of(id, title, defaultKey, run)`, `group`. |
| `ContainerOverlayRegistry` | `register(id, placement, overlay)`, `unregister`, `ids`, statisch `outlineSlot`; `Placement`, `ContainerInfo`, `SlotInfo`, `ContainerOverlay` (`build`, `tooltip`, `click`, `paint`). |
| `WorldMarkers` | `add`, `remove`, `removeGroup`, `clear`, `all`, `provider`, `nearest`; `Marker.block`, `Marker.area` und ihre Einstellungen; `Nearest(marker, distance, bearing, countInDimension)`. |
| `SearchRegistry` | `register(id, title, provider)`, `unregister`, `ids`, `search`, `open`, statisch `score`; `Result.of`, `subtitle`, `icon`, `item`, `score`. |

## Revision 5

| Typ | Mitglieder |
| --- | --- |
| `UtilyApi` (neu) | `IndexRegistry index()`. Siehe [Utily Index](index-api.md). |
| `IndexRegistry` | `versions`, `currentVersion`, `all(kind)`, `get(kind, id)`, `search(query, kinds, limit)`, `versionsOf`, `existsIn`, `idsIn`, `hasImage`, `imageFile`, `draw(gfx, ...)`, `draw(canvas, ...)`, `progress`, `rebuild`, `onChange`; `Kind` (`ITEM`, `BLOCK`, `EFFECT`, `ENTITY`, `key()`, `of(key)`), `Entry(kind, id, name, modId, modName, group)`, `Progress(running, done, total, waiting, current)` mit `fraction()`. |
| `Gfx` (neu) | `itemLive`, `effectLive`, `entityLive`: zeichnen ein Ding sofort, ohne das Bild von Utily Index. `item` zeichnet das Bild, sobald es erstellt ist. |
| `UiRegistry` (neu) | `groupPage(groupId, pageId)`: die Seite, die ein Kategorie-Knopf im Inhaltsbereich zeigt. |

## Revisionen 6 bis 10

| Typ | Mitglieder |
| --- | --- |
| `UtilyApi` (6, 9) | `SandboxRegistry sandbox()`, `InventoryRegistry inventory()`. |
| `SandboxRegistry` (6) | `value(id, description, supplier)`, `post(id, data)`, `active()`. Siehe [Utily Sandbox](sandbox.md). |
| `SubPage` (7) | `up(pageId)`, `up()`. Siehe [Bildschirme und Navigation](screens.md). |
| `IndexRegistry` (8) | `Kind.CUSTOM`, `customItems()`, `CustomItem(key, baseId, name, lore, server, firstSeen, lastSeen, seen, model, customModelData, seenIn)` (die letzten drei seit 10). |
| `HudElement` (9) | `visibility()`, `menu()`, `command()`. |
| `HudVisibility` (9) | `HudVisibility(chat, inventory, other)` mit `null` = global; `GLOBAL`, `PLAYING_ONLY`, `WITH_INVENTORY`. |
| `HudMenu` (9) | `HudMenu(scope, title)`; `own()`, `containers()`, `all()`, `titled(text)`, `matches(own, title)`; `OWN`, `CONTAINERS`, `ALL`. |
| `HudCanvas.Style` (9) | `mainColor`, `secondColor`, `accentColor`, `bold`, `withColors(main, second, accent, bold)`. |
| `HudText` (9) | `parse(markup)` zu `Run(text, color, flags)`, `escape`, `plain`, `isHex`, `isTagName`, `hex`; `ROLES`, `BOLD`, `ITALIC`, `UNDERLINE`, `STRIKE`. |
| `HudKit` (9) | `main`, `second`, `color(name)`, `rich`, `richWidth`, `richWidthOf`, `richValue`, `stack`, `indexIcon`. |
| `HudBox` (9) | `rich`, `bar`, `stack`, `grid`, `icon(kind, id, size)`, `when`. |
| `ThemeRegistry` (9) | `HUD_TAG`, `hudTags()`, `hudTag(name, fallback)`. |
| `InventoryRegistry` (9) | `player()`, `onChange(listener)`, `lastContainer()`, `remembered(dimension, x, y, z)`, `remembered(server, dimension, x, y, z)`, `rememberedHere(max)`. Siehe [Inventar-API](inventory-api.md). |
| `InventoryView` (9) | `main`, `selected`, `hand`, `armor`, `offhand`, `cursor`, `open`, `version`, `all`, `count`, `find`, `free`, `source`, `slot`. |
| `ContainerView` (9) | `title`, `type`, `slots`, `place`, `seen`, `count`, `find`; `Place(server, dimension, x, y, z, block)`, `same`. |
| `Stack` (9) | `id`, `key`, `count`, `isEmpty`, `name`, `lore`, `damage`, `maxDamage`, `durability`, `enchantments`, `rarity`, `glint`, `tags`, `handle`; `EMPTY`, `of(...)`. |
| `ItemQuery` (9) | `of(text)`, `test(stack)`, `count(stacks)`, `find(stacks)`. |
| `InventoryChange` (9) | `stack`, `delta`, `reason`, `place`, `id`, `key`, `gained`; `PICKUP`, `DROP`, `CRAFT`, `CONTAINER`, `BREAK`, `USE`, `OTHER`, `REASONS`. |
| `ItemGrid`, `PageBuilder.SectionBuilder` (9) | `ItemGrid.stacks(supplier)`, `ItemGrid.tooltip(stack)`, `onClick`; `SectionBuilder.stacks(supplier, columns)`. |
| `IndexRegistry.CustomItem` (10) | `model()` (das Item-Modell vom Server), `customModelData()`, `seenIn()` (wo es gesehen wurde). Siehe [Utily Index](index-api.md). |
