[![Utily 1.0.0, the first release](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/release-1.0.0.png)](https://utilymc.net/utily/changelog/1.0.0/)

**Utily 1.0.0** is the first release: one menu of its own for Minecraft, with a mod manager that switches mods while the game runs, a HUD editor, themes, a steady field of view, an index of everything in the game and your own HUD trackers. Below is what it brings, area by area. Every single detail is in the game under **Changelog → Details & history** and in the [release notes on the website](https://utilymc.net/utily/changelog/1.0.0/).

---

[![Menu and look](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/release-1.0.0-menu.png)](https://utilymc.net/utily/roadmap/menu/)

- Its own menu: a **sidebar** with every page, the content in the middle and details on the right.
- Utily draws its text in **its own font**, so it looks the same with every resource pack.
- Open it from the **Utily button** (title screen and pause menu, LabyMod too) or with a key. It opens exactly where you left it: same page, sub page and scroll position.
- A **search field** finds pages, HUD elements, themes and keys; other mods can add their own results.
- The **settings** start with one tile per area and the newest changelog; each area opens with foldable categories.
- The **Up** entry at the top of the sidebar goes one level up and never closes the menu; Esc stays Back.

[![Mod manager](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/release-1.0.0-mods.png)](https://utilymc.net/utily/roadmap/mods/)

- **Search, install and update** mods, resource packs, shaders, data packs and modpacks from Modrinth, with pictures, versions and the changes of every version.
- **Switch mods on and off**, many of them **live without a restart**. The live engine also adds mods that use mixins while the game runs; when that is not possible, Utily says why and the mod waits for the next start.
- **System** mods (Minecraft, Fabric Loader, Fabric API, MixinExtras, Utily) can never be switched off; others that can't be switched are marked Built-in or External.
- Modrinth **categories** show as translated tags you can filter by. Downloads run side by side.
- Mod details with **About, Info and Versions**. The **settings of other mods** (Cloth Config, YACL and others, through Mod Menu) open as a page inside Utily and save on their own.

[![Profiles and modpacks](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/release-1.0.0-profiles.png)](https://utilymc.net/utily/roadmap/profiles/)

- A **profile** is a saved set of mods, with Utily's settings if you like. Loading one switches mods live where it can and brings the mods it needs.
- Every profile can have **its own key**.
- **Modrinth modpacks** install as a profile: mods you already have are reused, and the pack's config files are taken over the first time.

[![HUD and HUD editor](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/release-1.0.0-hud.png)](https://utilymc.net/utily/roadmap/hud/)

- The **HUD page** lists Utily's elements and those of every other mod, each with a preview, its position, look and settings.
- The **HUD editor**: drag elements on a grid of 2 to 32 pixels, snap to other elements and the middle of the screen, arrow keys for single pixels. Hold Alt to place freely, G switches snapping.
- **Visible per screen**: choose for every element whether it shows in the chat, over inventories and containers, or in other menus.
- **Colours** from the theme, colour tags or fixed colours; text with MiniMessage style tags (`<b>`, `<gold>`, `<#FF8800>`).
- **Inventory elements** sit right next to your inventory or the open container. **Command buttons** send one command per click (at most one a second), with placeholders like `{player}` or `{hand.id}`; the element **Own command** makes your own.
- A **notification feed** for messages from Utily and other mods, placed and styled like any element.

[![Themes and texts](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/release-1.0.0-themes.png)](https://utilymc.net/utily/roadmap/themes/)

- Five built-in themes: **Ore** (the default), **Dark / OLED**, **Light**, **High contrast** and **Classic** (Minecraft's font with a shadow).
- **Your own themes** in a live editor: every colour, gap, the corner shape, the text shadow and the font. It saves on its own.
- The **HUD can have its own theme**. Themes export and import as small JSON files to share with friends, and can bring **colour tags** (gold, silver, rare …) for HUD elements.
- **Change any text of the game** per language: Utily's, Minecraft's and other mods' (Texts page in developer mode).

[![Keys, view and input lock](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/release-1.0.0-view.png)](https://utilymc.net/utily/roadmap/view/)

- The **Keys page** shows the keys of Utily, Minecraft and other mods in one place, with Ctrl, Shift and Alt and conflicts shown.
- Keys fire reliably: also while you sprint or sneak, and when another mod takes the key first. Mouse buttons can use modifiers too.
- **Field of view that stays put**: speed, slowness, sprinting, flying, water and lava no longer change it. The spyglass, zoom mods and (if you like) the bow still zoom.
- **View direction**: set your view exactly, save directions and load each one with its own key.
- **Input lock**: switch off chosen mouse and key input in the game, such as looking around or attacking. Menus always stay usable.

[![Utily Index](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/release-1.0.0-index.png)](https://utilymc.net/utily/roadmap/index/)

- Every **item, block, status effect and mob** of the game and of your mods, with the Minecraft versions each vanilla id exists in.
- The **pictures are made on your computer**, in the background (a few every 3 ticks, paused below 30 FPS). Utily ships no Minecraft textures.
- They **follow your resource packs**: after a reload only what really changed is drawn again, and the old picture stays until the new one is ready.
- **Server items**: items with a model of their own that you see on a server are kept per server (at most 10000), also when the server changes its pack. Filter them by kind and where you saw them; search with `cmd:` and `model:`.
- **Settings → Utily Index** shows the progress and lets you browse and search everything; a click copies the id.

[![Utily Sandbox](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/release-1.0.0-sandbox.png)](https://utilymc.net/utily/roadmap/sandbox/)

- **Off until you switch it on.** Your own HUD elements, trackers and small logic from JSON packs in `config/utily/sandbox`, without writing a mod.
- Packs have **formulas, variables** (per server, world or session), **settings, HUD elements, rules** (keys, chat lines, titles, boss bars, blocks, items …), **counters** with time windows, **logs** with CSV export, **buttons** and a page of their own.
- The Sandbox page shows every pack with its problems and values, a guide and four example packs (Basics, Mining, Server tracker, Inventory). VS Code suggests every field.
- Packs share as ZIP files. They only read what you see yourself, and a server can switch the Sandbox off.

[![Inventory](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/release-1.0.0-inventory.png)](https://utilymc.net/utily/roadmap/inventory/)

- Utily tells **why your items changed**: picked up, dropped, crafted, taken from or put into a container, broken or used up.
- **Container memory** (on by default): what was in the chests, barrels, shulker boxes, hoppers and dispensers you opened, per server, dimension and position. Only on your computer.
- **Settings → Inventory** switches it off, shows how many containers are remembered and forgets them.
- Nothing can click or move items: mods and packs only read.

[![Storage, Sync and changelog](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/release-1.0.0-storage.png)](https://utilymc.net/utily/roadmap/storage/)

- Settings live in small databases (with files as a fallback), and a **daily backup** keeps the last 7 days.
- **Storage & Sync**: every area counts only in this game instance, in a **Sync profile** or everywhere on your computer. Running instances take each other's changes over within a second.
- A **changelog** with a picture for every version, and a **"What's new" popup** the first time you join a world after an update. **Details & history** shows everything about a version.

[![For mod developers](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/release-1.0.0-api.png)](https://utilymc.net/utily/roadmap/api/)

Mods can put their interface into Utily with its API, now at **revision 10**:

- **Pages and groups** in Utily's menu, **ready-made options and page templates** (settings with search and reset, lists, info pages, overviews with live tiles).
- **HUD elements** drawn in the player's theme, building blocks (rich text, bars, item grids), inventory elements and command buttons.
- **Items** drawn anywhere, even without a world, item grids, slots and an item picker.
- **Screens, dialogs, notifications, tooltip lines, key actions, icons, markers** in the world and **search results**.
- **Utily Index**, **Sandbox** values and events, **inventory** queries with reasons, the container memory and **server items**.
- A mod can declare itself a **Utily addon** and gets a section of its own. Errors in another mod's code are caught: that part is switched off and the rest keeps working.

Documentation in English and German: [Wiki and API docs](https://github.com/utilymc/Utily/tree/main/wiki).

[![Good to know](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/release-1.0.0-notes.png)](https://utilymc.net/utily/changelog/1.0.0/)

- **Minecraft 1.21.11, 26.1.2, 26.2 and 26.3** with Fabric; one file per Minecraft version. Client side only.
- **Requirements**: Fabric Loader 0.17 or newer, Fabric API, Java 21 (1.21.11) or Java 25 (26.x). **Mod Menu** is optional.
- **Hotwire**: if it is installed too, Utily asks once which mod manager you want to use (Utily recommended). You can change it later in the settings.
- **Internet**: Utily only downloads: from Modrinth for the mod manager, its release notes from GitHub, and the pictures and video previews that mod pages show. It sends no personal data and uploads nothing.
- **Languages**: English and German.
