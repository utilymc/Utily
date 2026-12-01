## 2026-12-01 20:41 · Utily Index: only real server items, kept across seasons
<!-- commit: c90cc14 · kind: change -->

- Server items are now only items with a **model of their own**: an item model, custom model data or a head with its own skin. Utily follows the server's resource pack to see which model the custom model data really picks and lists only items that look different from the normal item. Renamed items, shop entries of normal items, menu fillers without a name and items that draw nothing are gone.
- Items are kept **per server, not per server pack**, at most 10000: when the server changes its pack (a new season) they stay, and their pictures are made again with the new pack. Items kept before are merged the next time you join the server.
- Utily remembers **where** you saw each item (inventory, a container in the world, on the ground, a server menu) and takes name and lore from the best place, so shop prices don't replace the real lore. The Index page filters by it ("Seen in") and shows item model and custom model data in the tooltip; search finds `cmd:6701` and `model:nexo:ruby`.
- Kept items can be drawn again without seeing them first.
- **API revision 10**: `CustomItem.model()`, `customModelData()`, `seenIn()`.

## 2026-12-01 20:29 · Field of view stays as set
<!-- commit: 5c51637 · kind: new -->

- Settings → View → **Field of view**: effects don't change the field of view (speed, slowness, sprinting, flying, water, lava, dying). The spyglass and zoom mods still zoom; drawing a bow can keep its small zoom (on by default).

## 2026-11-30 14:17 · Inventory: changes with a reason, container memory, inventory triggers
<!-- commit: 2966b0d · kind: new -->

- Utily now tells why your items changed: picked up, dropped, crafted, taken from or put into a container, broken, used up, or other. While a menu is open, changes are added up and reported shortly after it closes, so moving items around is no change.
- **Container memory** (on by default): Utily remembers what was in the chests, barrels, shulker boxes, hoppers and dispensers you open, per server, dimension and position, only on this computer.
- New settings area **Inventory**: the switch, how many containers are remembered on this server, "Forget this server's containers", the last opened container and your own inventory as slots with tooltips.
- **Sandbox**: new triggers `pickup`, `drop`, `craft`, `inventory` (with `reason`) and `durability`; `container` takes item queries and now counts every container menu (furnaces and server menus too); grid source `last` and `inv(query, source)`; log columns can be items (picture in the table, id in the CSV); `page.json` shows blocks on the pack's page; a fourth example pack "Inventory".
- **API**: `InventoryRegistry.onChange`, `lastContainer`, `remembered`, `ItemGrid.stacks` and `SectionBuilder.stacks`.

## 2026-11-30 12:24 · HUD: inventory elements and command buttons
<!-- commit: e94485a · kind: new -->

- An element can show only while a menu with slots is open, right next to it: your own inventory, containers, both, or menus whose title contains a text. Move it in the inventory with the pencil at the bottom left; a right click puts it back.
- An element can be a **command button**: a click sends one command and nothing else (the "/" is fixed, one line, at most one per second, the tooltip shows the command first). Placeholders like `{hand.id}`, `{player}`, `{x}` or `{server}` are filled in.
- Commands of Sandbox packs ask before the first run (a second click within 6 seconds); your own commands never ask. You can replace any command with your own.
- New built-in element **Own command**: an icon (item, block, effect, mob, server item or "from my hand"), optional text and a command; add as many as you like on the HUD page.
- Sandbox: `"menu"` and `"command"` in HUD elements, with schema, guide and the "Balance" example.

## 2026-11-30 12:09 · HUD: inventory reading and building blocks
<!-- commit: adfd533 · kind: api -->

- **API revision 9**: `UtilyApi.inventory()` reads your inventory and the open menu as frozen snapshots (`Stack`, `InventoryView`, `ContainerView`), read only, renewed only when something changed. Item queries: id, `#tag`, `key:` (server items), `name:`, `ench:`, `*`, several with `|`.
- `HudBox` gets rich text, bars, stacks, item grids, icons and `when`.
- **Sandbox**: HUD elements can be made of `"blocks"` (text, item, icon, bar, grid, row, column, divider, space, each with `visible`); new functions `inv()` with queries, `has()`, `container()`, `durability()`; values for armor, free slots and the open menu; example "Tool and ores".

## 2026-11-30 11:34 · HUD: theme colours and formatted text
<!-- commit: dc54fec · kind: new -->

- Every HUD element has a main colour, a second colour, an accent and bold. Each can be a theme role, a colour tag of the theme or a fixed colour. The old text colour becomes the fixed main colour.
- Themes can have their own **HUD colour tags** (Ore brings gold, silver, rare and more); edit them in the theme editor.
- Text can be formatted MiniMessage style: `<b>`, `<i>`, `<u>`, `<s>`, roles, tags and `<#RRGGBB>`. Mods use it through `HudKit.rich`, Sandbox packs in their lines (values from formulas are escaped) and with `"colors"` as defaults.

## 2026-11-30 11:10 · HUD: visible per screen
<!-- commit: 6d15172 · kind: new -->

- You choose, for all elements and for each one, whether it shows while the chat is open, over inventories and containers (drawn over the menu and sharp), and in other menus.
- Mods give a default with `HudElement.visibility()`, Sandbox packs with `"show"`; without one the global choice applies.

## 2026-11-30 09:55 · Utily Index: items of servers
<!-- commit: e745140 · kind: new -->

- On servers Utily remembers the items with their own look, name or lore that you see (inventory, open menus, item frames and items on the ground nearby), per server and server resource pack, at most 5000.
- Each gets a picture made from the real item. The Index page has a filter, a switch and "Delete" for them, and shows their lore in the tooltip; search also finds text in the lore.
- **API revision 8**: `IndexRegistry.Kind.CUSTOM` and `customItems()`.

## 2026-11-30 09:47 · Utily Index only draws what changed
<!-- commit: 42e0f82 · kind: change -->

- After every resource reload Utily works out in the background what each picture is made of (item definition, models, textures, mod version) and only draws pictures whose look really changed.
- Pictures are shared between game instances with the same look; the old picture stays visible until the new one is ready; broken files are found and made again.

## 2026-11-30 09:36 · Sandbox packs save in databases
<!-- commit: 711628f · kind: change -->

- Variables, counters, logs and settings of packs are saved row by row in databases; only what changed is written.
- A pack can choose per value which game instances share it with `"level"` (only this one, the Sync profile, every instance). Other running instances take changes over within a second.
- Old `sandbox-data/*.json` files are taken over; the pack page warns when a file gets close to 64 MB.

## 2026-11-30 09:15 · Storage & Sync: settings shared between game instances
<!-- commit: 5d7c67f · kind: new -->

- New settings area **Storage & Sync**. Every area of the settings can count only in this instance, in a **Sync profile** or everywhere on this computer.
- Make a profile, join one (take its settings or bring your own) or leave it; leaving keeps your values.
- Running instances take each other's changes over within a second.

## 2026-11-30 09:07 · Settings in a database
<!-- commit: 89b979b · kind: change -->

- Utily's settings live in `config/utily/utily.db`; only what changed is written. At the first start they are taken over from `utily.json` (renamed to `utily.json.migrated`).
- A copied game folder is recognised and gets an id of its own. Without SQLite Utily keeps using `utily.json`. The settings show where the data is.

## 2026-11-30 09:00 · Smaller download
<!-- commit: 480380e · kind: change -->

The database library only carries what Windows, macOS and Linux need; the mod file shrinks from 18.5 to 8 MB.

## 2026-11-30 08:52 · Storage core with SQLite
<!-- commit: 0b29719 · kind: change -->

- Utily brings SQLite for its data and falls back to files where it can't be loaded.
- Writes are collected and done together in the background; databases get a size limit and a daily backup. A database made by a newer Utily is only read.

## 2026-11-30 08:46 · Utily Index: fallback for empty pictures
<!-- commit: 601b959 · kind: fix -->

If the hidden picture comes out empty five times in a row, Utily Index goes back to the visible card.

## 2026-11-30 08:45 · Utily Index draws invisibly
<!-- commit: a871ea8 · kind: change -->

- The pictures are drawn into a hidden image in the background instead of on a card in the corner, a few every 3 ticks, paused below 30 FPS.
- After every resource reload the Index looks again right away.
- New HUD element **Utily Index: loading symbol** (off by default).

## 2026-11-30 08:26 · Sidebar: Up instead of Back
<!-- commit: abe6efd · kind: change -->

- The entry at the top of the sidebar goes one level up, shows where to (name, tooltip "Up to …") and never closes the menu. Esc stays Back.
- A screen opened from the game with a key leads up to its mod's page in the menu, else to the mod in the mod list, else to the menu.
- **API revision 7**: `SubPage.up(pageId)`.

## 2026-11-26 19:16 · Mods with mixins can be added while the game runs
<!-- commit: 034c0d0 · kind: new -->

- Utily's live engine now also adds mods that change Minecraft's code with mixins, without a restart: classes already loaded get the changes all at once (or none), the others when they load.
- When a mixin can't go in while the game runs, Utily says why and the mod waits for a restart.

## 2026-11-26 19:13 · Live engine: groundwork for mixins at runtime
<!-- commit: c42ad72 · kind: change -->

The steps before it (commits c42ad72, 032d558, 1d243c3, e95313a): a second mixin instance that applies only the new mod's mixins, new methods and fields for classes already loaded, MixinExtras, lambdas, the guard for moved code, and undo.

## 2026-11-26 18:05 · Keys: Esc removes the key
<!-- commit: 6327bbc · kind: change -->

While setting a key, Esc removes it like in Minecraft's controls instead of cancelling.

## 2026-11-26 17:59 · Sandbox: changed keys stay with their rule
<!-- commit: 1df4309 · kind: fix -->

A key you changed belongs to the rule's `"name"`, not to its position in the file, so it stays when the pack changes.

## 2026-11-26 17:55 · Sandbox keys on the Keys page
<!-- commit: 0584921 · kind: new -->

- The keys of Sandbox packs are listed on the Keys page in a category "Utily Sandbox", per pack, and can be changed there; a rule's `"name"` is its label.
- The switch of a pack only reacts to the switch itself.

## 2026-11-26 17:40 · Sandbox: items in menus
<!-- commit: 9a2f0c1 · kind: new -->

New trigger `item`: it reads the name and description of items in open menus (a server's job menu, a shop) when they are new or change; the value `menu.title` holds the menu's title.

## 2026-11-26 17:19 · Sandbox: buttons of packs
<!-- commit: c7cc564 · kind: new -->

`buttons.json` puts buttons under a pack on the Sandbox page: labels that change with the values, an optional question before, and a style.

## 2026-11-26 17:03 · Sandbox HUD: colours and lines
<!-- commit: 475c760 · kind: change -->

- Sandbox HUD elements take their colours from the theme and the HUD settings; colour roles like `accent` or `good`.
- Lines can have a `label` and `visible`; numbers can be formatted with a decimal comma (`0,00`).

## 2026-11-26 16:40 · Sandbox: sharing, resource packs, other mods, servers
<!-- commit: 0f4b591 · kind: new -->

- Export a pack as ZIP and import ZIP files safely (only text files, limited size).
- Packs can come with resource packs (off until you switch them on).
- Other mods can give packs values and events through the API (**revision 6**).
- A server can switch the Sandbox off through the `utily:sandbox` channel or an invisible text; packs run again when you leave.

## 2026-11-26 16:25 · Sandbox: guide, schemas and examples
<!-- commit: 4321d47 · kind: docs -->

- The Sandbox guide in English and German, in the menu and as a file in the sandbox folder.
- JSON schemas with VS Code settings, so the editor suggests fields and marks mistakes.
- Three example packs: Basics, Mining, Server tracker.

## 2026-11-26 16:17 · Sandbox: counters and logs
<!-- commit: adb464a · kind: new -->

- **Counters** add up amounts over time: `count('name', '1h')` and `rate('name', '10m')`.
- **Logs** are tables with the time; the pack's details show them, and **Export CSV** saves them for a spreadsheet.

## 2026-11-26 16:02 · Sandbox: what the server shows
<!-- commit: b259f7f · kind: new -->

- Triggers for chat lines, action bar, titles, subtitles and boss bars (with patterns), for blocks you break or place, and for items taken from chests.
- Sidebar, tab list and boss bars can be read in formulas; pattern functions have a time limit.

## 2026-11-26 14:52 · Utily Sandbox
<!-- commit: 0ad59bf · kind: new -->

- New part **Utily Sandbox** (off until you switch it on): your own HUD elements, trackers and small logic from JSON files in `config/utily/sandbox`.
- Every folder is a pack with formulas, variables kept per server, world or session, HUD elements and rules.
- The Sandbox page lists the packs with their problems, settings, variables and every value formulas can read, and creates an example pack. Packs only read what you see yourself.

## 2026-11-26 12:47 · Texts page by pack, hover texts, details per version
<!-- commit: 47c3c05 · kind: change -->

- The Texts page sorts texts by the pack they come from (mods, LabyMod addons, resource packs, other), with counts; "Reset all texts" sits fixed at the bottom.
- Utily's parts in the mod manager have their own hover texts.
- Every version in the list has a button for Details & history.

## 2026-11-26 12:24 · Index in full resolution; settings and texts reworked
<!-- commit: 438d8e0 · kind: change -->

- 3D items and blocks are drawn straight at picture size instead of stretched; pictures are made again.
- With Utily Index off, pictures show a question mark.
- Settings: data and developer mode under the tiles, the changelog on the right. The Texts page gets a search, filter chips and the list on the right.

## 2026-11-26 12:00 · Picture sizes, developer mode, Index and API can be switched off
<!-- commit: 8dd7ab0 · kind: change -->

- Pictures in fitting sizes: flat items 16 px, 3D items and blocks 64 px, effects 18 px, mobs 128 px.
- **Developer mode** shows a Developer tools category with Texts and an API overview.
- Utily API is listed under Utily; Utily Index and the API can be switched off after a warning.

## 2026-11-26 11:39 · Settings with a sidebar
<!-- commit: b3950ed · kind: change -->

- The settings areas sit in a sidebar with foldable categories; the start page keeps the tiles with the changelog on the right.
- "Version and changelog" lists every version; "Details & history" opens as a sub page.
- API: `SubPage.group`, `itemAlone` and `PageBuilder.fill`.

## 2026-11-26 11:34 · Items without a world
<!-- commit: 93ec2ec · kind: fix -->

Items that can't be drawn (on the title screen, for example) use their Utily Index picture; blocks without an item use the picture of the item with the same name.

## 2026-11-26 11:13 · Saved views: key in the row
<!-- commit: 17dba9b · kind: change -->

The key that loads a saved view direction now sits in that view's row, left of "Load", instead of on a line of its own.

## 2026-11-26 11:12 · HUD page: a foldable category per mod
<!-- commit: 6137a9b · kind: change -->

- Utily's elements come first, then every mod that added elements gets a category of its own with its icon and tags.
- Each category folds and unfolds with a click on its header; Utily remembers it.

## 2026-11-26 11:10 · The menu reopens where you closed it
<!-- commit: e513f33 · kind: new -->

Within a game session the menu opens exactly where it was closed: the page, the sub page, sub screens such as the changelog, and the scroll position. A key that closes the menu no longer opens it again right away.

## 2026-11-26 11:09 · Keys fire reliably
<!-- commit: 86710bb · kind: fix -->

- A key without Ctrl, Shift or Alt also fires while one of them is held for something else, for example Ctrl for sprinting, unless a key with exactly these modifiers is bound.
- Bound keys are also checked every tick, so they work when another mod takes the key event first.
- Mouse buttons now respect Ctrl, Shift and Alt.

## 2026-11-26 11:06 · Details & history next to the tags
<!-- commit: fd45dc6 · kind: change -->

In the changelog the "Details & history" button sits at the top right of a version, next to its title and tags; its bottom edge lines up with the tags.

## 2026-11-26 11:05 · Utily Index makes its pictures
<!-- commit: 39e217d · kind: new -->

- Pictures of every item, effect and mob are made in the game: a small card draws each thing on black and on white, and the finished frame gives colour and transparency.
- Every picture is stored once as WebP; each Minecraft version and resource pack set has its own list.
- Items are drawn from these pictures everywhere; until a picture exists they are rendered live.
- New settings area "Utily Index" with progress, switch, "Make all again", the folder and a searchable overview.

## 2026-11-26 08:01 · Utily Index: package, ids of every version, API
<!-- commit: d7a254f · kind: api -->

- New package "Utily Index", listed under Utily.
- The build reads the ids of items, blocks, effects and entities of every supported Minecraft version; the jar holds the first in full and the others as changes.
- Own lossless WebP encoder.
- New API `IndexRegistry` (revision 5).

## 2026-11-26 07:51 · Settings as tiles
<!-- commit: 47d8734 · kind: change -->

The settings start with one tile per area, fit on one screen without scrolling, and open each area as a sub page in a fixed order.

## 2026-11-26 07:49 · Details & history: fixed left panel
<!-- commit: 1ff4c55 · kind: change -->

On the details page the left panel has a fixed height: its header and buttons stay in place and only the text scrolls.

## 2026-11-26 07:47 · Mod manager fixes
<!-- commit: 4a52085 · kind: fix -->

- Parts of a mod only show together with their mod.
- "All" shows every mod.
- A jar that only wraps another mod shows as that mod.
- "After restart" only when something really changes.
- Addons are listed normally and once more under Utily.

## 2026-11-26 07:45 · Category buttons only fold
<!-- commit: 0f47c43 · kind: api -->

A category button in the sidebar no longer opens a sub menu; it folds its pages. Mods can let it show a page in the content area instead (`UiRegistry.groupPage`, revision 5).

## 2026-11-26 07:44 · Item errors logged, notification preview visible
<!-- commit: 81cd076 · kind: fix -->

- When an item cannot be drawn, the reason is logged once.
- The preview of the notification feed in the HUD editor is visible again.

## 2026-11-26 07:15 · Changelog with details and history
<!-- commit: 7136a5f · kind: new -->

Every version can now have a detailed description and a history next to its short notes.

- The changelog and the "What's new" popup keep showing the short notes.
- **Details & history** opens a page of its own: on the left everything about the version (picture, facts, the detailed description), on the right every change as a timeline, grouped by day and searchable.
- Each change shows its kind (new, changed, fix, API, docs), date, time and commit.
- The changelog's search also finds changes in the history and leads straight to them.
- This version got its full history and description afterwards.

## 2026-11-26 07:07 · Startup crash fixed
<!-- commit: b3ede68 · kind: fix -->

The previous development build could crash right at the start while it loaded the themes. The values for the buttons were read before Utily had set them up. Their order is fixed, and the other parts that load at start were checked for the same mistake.

## 2026-11-26 06:57 · Themes, HUD kit, items and registrations (API revision 4)
<!-- commit: ab4bd3a · kind: new -->

**Themes and texts**

- Every colour and gap of Utily's interface now comes from a theme instead of being fixed.
- Built-in themes: Ore, Dark / OLED, Light, High contrast and Classic.
- Own themes with a live editor, a separate theme for the HUD, import and export.
- Any text of the game can be changed, per language.
- New page "Themes and texts" in the settings.

**HUD**

- New kit for drawing HUD elements in the player's theme (HudKit, HudBox, animations, card stacks).
- HUD elements can have settings with the same ready-made options as pages.
- A notification feed as a HUD element.

**Items**

- Items can be drawn anywhere, even on the title screen without a world.
- Item grid, item slot and item picker for pages; new options for secret text, items, keys and lists.

**Registrations for other mods**

- Screens and dialogs, additions to container screens, notifications, tooltip lines, key actions, icons, markers in the world and search results.
- The menu got a search field.
- Utily screens now close an open chest properly before they open.

**Docs**: new pages on HUD design, items, themes and registrations, in English and German.

## 2026-11-26 05:36 · Page groups, page options and templates (API revision 3)
<!-- commit: ebd28b2 · kind: api -->

- Pages of other mods are grouped, by default per mod; a mod with several pages gets one entry that folds open.
- New page options: group, visibility, badge, tooltip and what happens when a page opens or closes.
- Ready-made options (on/off, percent, volume, seconds, blocks, anchor and more) that mods can change, move and remove.
- Page templates: settings with search and reset, lists with details, info from `fabric.mod.json` and overviews with live tiles.
- Errors in pages and options of other mods are caught; pages of mods that were switched off live are hidden.
- **HUD**: an element that fails while measuring or drawing its preview gets a placeholder instead of crashing the HUD editor, and it is marked there.
- Docs: a new page on page templates.

## 2026-11-26 04:27 · HUD editor, addons, mod settings and safe mod manager switching
<!-- commit: d1aa06b · kind: new -->

**HUD**

- The HUD page was rebuilt: Utily's elements and those of other mods apart, a preview under each name, position, look and settings on the right.
- HUD editor: select by clicking, arrow keys move by 1 pixel (with Shift to the next grid line), a grid of 2 to 32 pixels, snapping to other elements and the middle of the screen, Alt to place freely, G to switch snapping.

**Mods**

- Addons: mods can declare themselves Utily addons; they are tagged and get a section of their own in the settings.
- The settings of other mods (Cloth Config, YACL and others) open as pages in Utily, sorted into categories and saved automatically.

**Changelog**: release notes with pictures and the "What's new" popup; descriptions can show animated GIF and WebP pictures and MP4 videos.

**Hotwire**

- Choosing the mod manager now works on the real files. Pending changes survive a crash and are checked when the game closes and early at the next start, so Hotwire never runs while Utily is chosen.
- In LabyMod Utily restarts the game through the launcher and warns when the instance folders are no longer linked.
- The choice list recommends Utily with a star.

**Docs**: the API documentation in English and German.

## 2026-11-25 07:37 · System mods, Modrinth categories, profiles and modpacks
<!-- commit: 14bdd1b · kind: new -->

- Minecraft, Fabric Loader, Fabric API, MixinExtras and Utily are now called **System** mods. They can never be switched off and have a short explanation. Other locked mods are **Built-in** or **External**.
- The Modrinth categories of installed mods appear as translated tags, with a filter.
- **Profiles**: saved sets of mods, optionally with Utily's settings. Loading switches live where it can and brings needed mods along. Each profile can have its own key.
- **Modpacks** from Modrinth are installed as a profile; mods you already have are reused and config files are taken over the first time.
- Downloads run on their own threads, so several downloads no longer block each other.

## 2026-11-25 07:18 · Utily button on the title screen and a new logo
<!-- commit: ba30d82 · kind: change -->

- On the title screen the Utily button now sits next to the small symbol buttons and is a symbol itself, with its own hover look.
- The pause menu keeps its small button in the top right corner.
- The same pixel picture is Utily's new logo.

## 2026-11-25 07:01 · First build: Ore UI menu, HUD, view direction, input lock and mod manager
<!-- commit: 3470c30 · kind: new -->

- Utily's own interface following the Ore UI rules, with an API for HUD elements and pages of other mods.
- **View direction**: set it exactly, save it and load it with a key.
- **Input lock** for mouse and key input in the game.
- **Mod manager** with Modrinth: search, details, install and updates.
- **Keys page** for the keys of Utily, Minecraft and other mods.
- Utily's own engine to switch mods on and off without a restart.
- Builds for Minecraft 1.21.11, 26.1.2, 26.2 and 26.3.
