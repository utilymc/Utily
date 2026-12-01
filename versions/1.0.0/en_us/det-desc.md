Utily 1.0.0 is the first version. This page explains everything it brings, area by area. The short notes in the changelog and in the popup only list the highlights.

## Menu and look

- Utily has its own menu in the style of Minecraft's Ore UI: a sidebar with every page, the content in the middle and details on the right.
- Utily draws its text in its own font, so it looks the same with every resource pack.
- On the title screen Utily is a small symbol button next to the other symbol buttons; in the pause menu it sits in the top right corner. Both work in LabyMod too.
- A **search field** at the top of the sidebar finds pages, HUD elements, themes and keys. Mods can add their own results.
- If a Utily screen is opened while a chest or another container is open, Utily closes the container properly first.
- The menu opens exactly where you closed it: in the same game session with the sub page, sub screens and scroll position, after a restart on the page used last.
- The **settings** start with one tile per area and the newest changelog on the right; each area opens as a sub page with a sidebar of foldable categories (General, Look, HUD, and Developer tools in developer mode).
- The entry at the top of the sidebar goes **up** one level and shows where to; it never closes the menu, Esc stays Back. A screen opened from the game with a key leads up to its mod's page.
- **Developer mode** (Settings → General) adds Developer tools: the Texts page and an overview of the API.
- A category button in the sidebar only folds and unfolds its pages.

## Utily Index

- Utily Index knows every **item, block, status effect and mob** of the game and of every mod, and the Minecraft versions every vanilla id exists in. It is listed as its own package under Utily.
- The **pictures are made on your computer**, in the game, invisibly in the background: a few every 3 ticks, paused below 30 FPS. Items and effects are pictured anywhere, also on the title screen; mobs once a world is open. Utily ships no Minecraft textures. A HUD element can show a loading symbol while it works (off by default).
- Pictures have fitting sizes (flat items 16 px, 3D items and blocks 64 px in full resolution, effects 18 px, mobs 128 px).
- The pictures **follow your resource packs**. After every resource reload Utily works out what each picture is made of and only draws again what really changed; the old picture stays until the new one is ready. Pictures are shared between game instances with the same look, and broken files are made again.
- **Items of servers**: on servers Utily remembers the items with a model of their own that you see (item model, custom model data, heads with their own skin; only ones the server's pack really draws differently), with a picture of the real item. They are kept per server, at most 10000, also when the server changes its pack for a new season. The Index page filters them by kind and where you saw them, shows item model and custom model data, switches this off and deletes them; search also finds text in their lore, `cmd:` and `model:`.
- Utily draws items from these pictures everywhere, so they look the same in the main menu and in a world.
- **Settings → Utily Index** shows the progress, switches the pictures on and off, makes them again, opens the folder and lets you browse and search everything; hovering shows the versions, a click copies the id.

## Themes and texts

- Every colour, gap, the corner shape, the text shadow and the font come from a **theme**.
- Five themes are built in: **Ore** (the default), **Dark / OLED**, **Light**, **High contrast** and **Classic** (Minecraft's font with a shadow).
- You can make **your own themes** from any of them. The theme editor shows every change live and saves on its own.
- The **HUD can have a theme of its own**, different from the menu.
- Themes can be **exported and imported** as small JSON files, to share them with friends.
- **Every text of the game can be changed**, per language: Utily's, Minecraft's and those of other mods. The Texts page (in developer mode) sorts them by the pack they come from, with a search and filters.
- Themes can have their own **HUD colour tags** (Ore brings gold, silver, rare and more) for HUD elements and Sandbox packs.

## Mod manager

- **Search, install and update** mods, resource packs, shaders, data packs and modpacks from Modrinth, with details, pictures, versions and the changes of every version.
- **Switch mods on and off**, many of them live without a restart. Utily's live engine also adds mods that change the game with mixins while it runs; when that is not possible it says why and the mod waits for a restart. Mods that need a restart are marked.
- Utily Index and Utily API can be switched off after a warning.
- Minecraft, Fabric Loader, Fabric API, MixinExtras and Utily are **System** mods: they can never be switched off, and a short text explains why. Other mods that cannot be switched are marked **Built-in** or **External**.
- The **Modrinth categories** of your installed mods appear as translated tags, and you can filter by them.
- Downloads run side by side without blocking each other.
- Parts of a mod (for example its API module) are listed only under their mod, "All" really shows every mod, and a jar that only wraps another mod is shown as that one mod.
- "After restart" only appears when a restart actually changes something.
- An addon is listed as a normal mod and also once more under Utily.
- **Mod details** have the pages About, Info and Versions.
- **Mod settings**: the settings of many other mods (Cloth Config, YACL and others) open as a page of their own inside Utily, sorted into categories and saved automatically.

## Profiles and modpacks

- A **profile** is a saved set of mods, optionally with Utily's settings. Loading a profile switches mods live where it can, and mods the profile needs come along.
- Every profile can have **its own key**.
- **Modrinth modpacks** are installed as a profile. Mods you already have are reused, and the pack's config files are taken over the first time it is loaded.

## HUD

- The **HUD page** lists Utily's elements first and then every other mod's elements in a category of its own, each with a preview under its name; every category folds and unfolds. On the right you set the position, the look and the element's own settings.
- The **HUD editor** places elements by clicking and dragging:
  - arrow keys move by 1 pixel, with Shift to the next grid line
  - a grid of 2, 4, 8, 16 or 32 pixels from the element's anchor
  - elements snap to other elements and to the middle of the screen
  - hold Alt to place freely, G switches snapping on and off
- A **notification feed** shows cards from Utily and other mods; you place and style it like any other HUD element.
- **Visible per screen**: for all elements and for each one you choose whether it shows while the chat is open, over inventories and containers (drawn over the menu) and in other menus.
- **Colours**: every element has a main colour, a second colour, an accent and bold, each a theme role, a theme colour tag or a fixed colour. Text can be formatted MiniMessage style (`<b>`, `<gold>`, `<#FF8800>` …).
- **Inventory elements** show only while a menu with slots is open, right next to it (your inventory, containers, both, or menus with a title). The pencil at the bottom left of the inventory moves them.
- **Command buttons**: a click sends one command and nothing else (the "/" is fixed, at most one per second, the tooltip shows it first; placeholders like `{hand.id}` or `{player}`). Commands of Sandbox packs ask before the first run; you can put in your own command.
- The element **Own command** is a button with an icon (also "from my hand"), optional text and a command; add as many as you like.
- If an element of another mod fails, it gets a placeholder size or "No preview" instead of crashing the editor, and it is marked there.

## Keys, view direction and input lock

- The **Keys page** shows the keys of Utily, Minecraft and other mods in one place. Keys can use Ctrl, Shift and Alt, and conflicts are shown.
- Keys fire reliably: also while Ctrl, Shift or Alt is held for something else (sprinting, sneaking), and also when another mod takes the key event first. Mouse buttons can use Ctrl, Shift and Alt too.
- **View direction**: set your view exactly, save directions and load them with a key; the key sits in each saved direction's row, left of "Load".
- **Field of view**: effects (speed, slowness, sprinting, flying, water, lava) can leave the field of view as you set it; the spyglass, zoom mods and, if you like, the bow still zoom.
- **Input lock** switches off chosen mouse and key input in the game, such as looking around or attacking. Menus always stay usable.
- While setting a key, Esc removes it like in Minecraft's controls. Keys of Sandbox packs have a category of their own and can be changed there.

## Inventory

- Utily tells why your items changed: picked up, dropped, crafted, taken from or put into a container, broken, used up, or other. Changes while a menu is open count when it closes.
- **Container memory** (on by default): what was in the chests, barrels, shulker boxes, hoppers and dispensers you opened, per server, dimension and position, only on this computer.
- **Settings → Inventory**: the switch, how many containers are remembered on this server, forgetting them, the last opened container and your own inventory as slots.
- Nothing can click or move items: mods and packs only read.

## Utily Sandbox

- A part that is off until you switch it on: your own HUD elements, trackers and small logic from JSON packs in `config/utily/sandbox`, without programming a mod.
- Packs have **formulas**, **variables** (kept per server, world or session), **settings**, **HUD elements** (lines or building blocks with items, bars and item grids), **rules** (every few seconds, keys, chat lines, titles, boss bars, broken and placed blocks, items in menus, picked up, dropped, crafted, containers, durability …), **counters** with time windows, **logs** with a table and CSV export, **buttons** and a **page** of their own.
- The Sandbox page lists the packs with their problems, settings, variables, counters and logs, every value formulas can read, the guide and four example packs (Basics, Mining, Server tracker, Inventory).
- Packs can be shared as ZIP files and come with resource packs (off until you switch them on). VS Code suggests fields through the JSON schemas Utily puts into the folder.
- Packs only read what you see yourself. A server can switch the Sandbox off.

## Storage & Sync

- Utily keeps its settings in databases (SQLite, with files as a fallback); only what changed is written, with a daily backup.
- **Settings → Storage & Sync**: every area of the settings counts only in this game instance, in a **Sync profile**, or everywhere on this computer. Running instances take each other's changes over within a second.
- Sandbox packs choose per value which instances share it.

## Changelog

- Utily shows its **changelog** with a picture for every version, and a **"What's new" popup** the first time you join a world after an update.
- The changelog and the popup show the **short notes**. **Details & history** (next to the version's tags) opens this page: everything about the version on the left, with its header and buttons fixed while only the text scrolls, and every single change on the way to it on the right.
- Descriptions can show pictures, animated GIF and WebP pictures and MP4 videos.

## For mod developers

Utily has an API that other mods can use to put their interface into Utily. It is now at **revision 10**:

- **Pages and groups**: own pages in Utily's menu, grouped by mod, with options such as badges, tooltips and visibility.
- **Ready-made options and page templates**: settings with search and reset, lists with details, info pages and overviews with live tiles.
- **HUD**: HUD elements, a kit to draw them in the player's theme (HudKit, HudBox), animations and settings for every element.
- **Items**: draw any item anywhere, even without a world, plus item grids, slots and an item picker.
- **Registrations**: screens and dialogs, additions to container screens, notifications, tooltip lines, key actions, icons, markers in the world and search results.
- **Addons**: a mod can declare itself a Utily addon in its `fabric.mod.json`; it is then tagged and listed in a section of its own.
- **Utily Index** (revision 5): every item, block, effect and mob with a picture and the versions it exists in; category buttons can show a page of their own. Items of servers since revision 8.
- **Sandbox** (revision 6): give Sandbox packs values and events of your mod.
- **Navigation** (revision 7): `SubPage.up` for the Up entry.
- **Server items** (revision 10): item model, custom model data and where an item was seen.
- **HUD and inventory** (revision 9): visibility per screen, theme colours and markup, building blocks (rich text, bars, stacks, item grids, icons), inventory elements and command buttons; reading the inventory and the open menu with item queries, changes with a reason, the container memory and inventory slots for pages.
- Errors in another mod's code are caught: the part is switched off and the rest keeps working.
- The documentation is in English and German.

## Minecraft versions

- Utily runs on Minecraft **1.21.11, 26.1.2, 26.2 and 26.3** with Fabric.

## Hotwire

- If Hotwire is installed too, Utily asks once which mod manager you want to use, with Utily recommended. You can change it later in the settings.
- The choice is applied to the real mod files. Pending changes survive a crash, and Utily checks them when the game closes and early at the next start, restarting once if needed, so Hotwire never runs while Utily is chosen.
- In LabyMod Utily restarts the game through the launcher and warns you if the instance folders are no longer linked.
