[![Utily](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/header.png)](https://utilymc.net/utily/)

**Utily** is a client-side Fabric mod that gives Minecraft one menu of its own and puts everyday tools into it: a mod manager that switches mods while the game runs, a HUD editor, themes, a steady field of view, an index of everything in the game and your own HUD trackers. Everything looks and works the same way, in one place, with one key.

[![Wiki and API docs](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/button-wiki.png)](https://utilymc.net/utily/wiki/) [![Release notes](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/button-versions.png)](https://utilymc.net/utily/changelog/)

## At a glance

[![Every area of Utily](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/glance.png)](https://utilymc.net/utily/#inside)

- Runs on Minecraft **1.21.11, 26.1.2, 26.2 and 26.3** with **Fabric** (needs Fabric API). Works in **LabyMod** too.
- Client side only. Servers don't need it.
- Utily ships no Minecraft textures. Every picture is made on your computer.

[![One menu](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/section-menu.png)](https://utilymc.net/utily/roadmap/menu/)

<details>
<summary>Preview</summary>

![Utily's settings overview with one tile per area](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/preview-menu.png)

</details>

- A **sidebar** with every page, the content in the middle and details on the right.
- Utily draws its text in **its own font**, so it looks the same with every resource pack.
- A **search field** finds pages, HUD elements, themes and keys. Other mods can add their own results.
- Open it from the **Utily button** on the title screen or in the pause menu, or with a key. It opens exactly where you left it.
- The **settings** start with one tile per area and open each area as a page with foldable categories.

[![Mod manager](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/section-mods.png)](https://utilymc.net/utily/roadmap/mods/)

<details>
<summary>Preview</summary>

![The mod manager with the installed mods](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/preview-mods.png)

</details>

- **Search, install and update** mods, resource packs, shaders, data packs and modpacks from Modrinth, with pictures, versions and the changes of every version.
- **Switch mods on and off**, many of them **live, without a restart**. Utily's live engine even adds mods that use mixins while the game runs. Mods that add blocks or items, register keys of their own, change the game's access rules or bring their own libraries wait for the next start; Utily tells you why.
- Mod details have the pages **About**, **Info** and **Versions**. Modrinth categories show as tags you can filter by.
- **Settings of other mods** (Cloth Config, YACL and others) open as a page inside Utily, sorted into categories and saved on their own. Those mods offer their settings through **Mod Menu**, so it needs to be installed.
- Parts of a mod are listed under their mod; system mods (Minecraft, Fabric Loader, Fabric API) can't be switched off by accident.

[![Profiles and modpacks](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/section-profiles.png)](https://utilymc.net/utily/roadmap/profiles/)

<details>
<summary>Preview</summary>

![Two saved profiles and the details of one](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/preview-profiles.png)

</details>

- A **profile** is a saved set of mods, with Utily's settings if you like. Loading one switches mods live where it can.
- Every profile can have **its own key**.
- **Modrinth modpacks** install as a profile. Mods you already have are reused.

[![HUD editor](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/section-hud.png)](https://utilymc.net/utily/roadmap/hud/)

<details>
<summary>Preview</summary>

![The HUD editor over the game world](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/preview-hud.png)

</details>

- **Place every HUD element** by dragging: a grid of 2 to 32 pixels, snapping to other elements and the middle of the screen, arrow keys for single pixels.
- Utily's elements and those of other mods in one list, each with a **preview**, its position, look and settings.
- **Show elements where you need them**: in the chat, over inventories and containers, or in other menus.
- **Colours** from the theme, colour tags or fixed colours, text with MiniMessage style tags (`<b>`, `<gold>`, `<#FF8800>`).
- **Inventory elements** sit right next to your inventory or the open container (not in the creative inventory).
- **Command buttons** next to inventories and containers: one click sends one command, with placeholders like `{player}` or `{hand.id}`.
- A **notification feed** for messages from Utily and other mods, placed and styled like any element.

[![Themes and texts](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/section-themes.png)](https://utilymc.net/utily/roadmap/themes/)

<details>
<summary>Preview</summary>

![The five built-in themes](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/preview-themes.png)

</details>

- Five built-in themes: **Ore**, **Dark / OLED**, **Light**, **High contrast** and **Classic** (Minecraft's font with a shadow).
- Make **your own themes** in a live editor: every colour, gap, the corner shape, the text shadow and the font.
- The **HUD can have its own theme**. Themes export and import as small files to share with friends.
- **Change any text of the game**, per language: Utily's, Minecraft's and other mods'.

[![View, FOV and keys](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/section-view.png)](https://utilymc.net/utily/roadmap/view/)

<details>
<summary>Preview</summary>

![View direction, saved views and the steady field of view](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/preview-view.png)

</details>

- **Field of view that stays put**: speed, slowness, sprinting, flying, water and lava no longer change it. The spyglass, zoom mods and (if you like) the bow still zoom.
- **View direction**: set your view exactly, save directions and load them with a key.
- **Input lock**: switch off chosen mouse and key input in the game, such as looking around or attacking. Menus stay usable.
- **All keys in one place**: Utily's, Minecraft's and other mods', with Ctrl, Shift and Alt and conflicts shown. Keys fire reliably, also while you sprint or sneak.

[![Utily Index](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/section-index.png)](https://utilymc.net/utily/roadmap/index/)

<details>
<summary>Preview</summary>

![The Utily Index with a picture of every item](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/preview-index.png)

</details>

- Every **item, block, status effect and mob** of the game and of your mods, with the Minecraft versions each one exists in.
- The **pictures are made on your computer** in the background and **follow your resource packs**: only what really changed is drawn again.
- **Server items**: items with a model of their own that you see on a server are kept per server, with a picture, also when the server changes its pack for a new season. Filter by where you saw them, search with `cmd:` and `model:`.
- Browse and search everything; a click copies the id.

[![Utily Sandbox](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/section-sandbox.png)](https://utilymc.net/utily/roadmap/sandbox/)

<details>
<summary>Preview</summary>

![The Sandbox page with an active pack](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/preview-sandbox.png)

</details>

- Your own **HUD elements, trackers, counters and logs** from small JSON packs, without writing a mod.
- **Formulas, variables, rules** (keys, chat lines, titles, broken blocks, picked up items …), counters with time windows, logs with CSV export, buttons and a page of their own.
- Four example packs and a guide; VS Code suggests every field.
- Off until you switch it on. Packs only read what you see yourself, and a server can switch the Sandbox off.

[![Inventory](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/section-inventory.png)](https://utilymc.net/utily/roadmap/inventory/)

<details>
<summary>Preview</summary>

![The last opened chest and the inventory as Utily reads them](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/preview-inventory.png)

</details>

- Utily tells **why your items changed**: picked up, dropped, crafted, taken from a container, broken, used up.
- **Container memory**: what was in the chests, barrels and shulker boxes you opened, per server, dimension and position. Only on your computer.
- Nothing can click or move items: mods and packs only read.

[![Storage and Sync](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/section-storage.png)](https://utilymc.net/utily/roadmap/storage/)

<details>
<summary>Preview</summary>

![A Sync profile and where each area counts](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/preview-storage.png)

</details>

- Choose per area whether settings count only in this game instance, in a **Sync profile** or everywhere on your computer.
- Running instances take each other's changes over within a second. Daily backups included.

[![Changelog](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/section-changelog.png)](https://utilymc.net/utily/roadmap/changelog/)

<details>
<summary>Preview</summary>

![The changelog of version 1.0.0](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/preview-changelog.png)

</details>

- A **changelog** with a picture for every version and a **"What's new" popup** after an update.
- **Details & history** shows everything about a version and every single change on the way to it.

[![For developers](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/section-api.png)](https://utilymc.net/utily/roadmap/api/)

Mods can put their interface into Utily with its API (revision 10):

- **Pages** in Utily's menu, **ready-made options and page templates**, **HUD elements** drawn in the player's theme.
- **Items** drawn anywhere, even without a world, item grids, slots and an item picker.
- **Screens, notifications, tooltip lines, key actions, icons, markers** in the world and **search results**.
- **Utily Index**, **Sandbox** values and events, **inventory** queries and the container memory.
- A mod can declare itself a **Utily addon** and gets its own section.
- Errors in another mod's code are caught: that part is switched off and the rest keeps working.

The documentation is in English and German: [Wiki and API docs](https://utilymc.net/utily/wiki/).

## Roadmap

[![Utily roadmap: 1.0.0 out now, 1.1.0 planned](https://raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/roadmap.png)](https://utilymc.net/utily/roadmap/)

Planned for **1.1.0**, the next update:

- [**Resource packs**](https://utilymc.net/utily/roadmap/resource-packs/) and [**worlds**](https://utilymc.net/utily/roadmap/worlds/) get a manager and a workshop, like mods in the mod manager.
- [**CurseForge**](https://utilymc.net/utily/roadmap/curseforge/) next to Modrinth.
- A [**Utily Workshop**](https://utilymc.net/utily/roadmap/utily-workshop/) of its own to share and get themes and Sandbox packs, and a [**new Sandbox UI**](https://utilymc.net/utily/roadmap/sandbox-ui/).
- A [**storage API for addons**](https://utilymc.net/utily/roadmap/storage-api/), and [**themes and texts in Sync**](https://utilymc.net/utily/roadmap/sync-themes/) with the same storage levels as all settings.
- An [**offline screen**](https://utilymc.net/utily/roadmap/offline-screen/) that tells you whether your internet or the service is down.
- A [**tutorial on the first start**](https://utilymc.net/utily/roadmap/tutorial/) that shows you around Utily right in the game.

Plans can change. Every point in detail: [roadmap on the website](https://utilymc.net/utily/roadmap/).

## Good to know

- **Requirements**: Fabric Loader 0.17 or newer, Fabric API, Java 21 (Minecraft 1.21.11) or Java 25 (26.x). **Mod Menu** is optional; other mods' settings show inside Utily only with it.
- **Hotwire**: if it is installed too, Utily asks once which mod manager you want to use. You can change it later.
- **Internet**: Utily talks to Modrinth for the mod manager (searching, mod pages, downloads into your mods folder) and loads its release notes from [github.com/utilymc/Utily](https://github.com/utilymc/Utily). Pictures and video previews that a mod page shows are loaded from where that page points (for example GitHub or YouTube). Utily only downloads; it sends no personal data and uploads nothing.
- **Website**: [utilymc.net](https://utilymc.net/utily/) with the [roadmap](https://utilymc.net/utily/roadmap/), the [changelog](https://utilymc.net/utily/changelog/) and the [wiki](https://utilymc.net/utily/wiki/).
- **Languages**: English and German.
- **Pictures**: all preview pictures on this page are taken in the game with GUI scale 2.
- **License**: [PolyForm Strict 1.0.0](https://polyformproject.org/licenses/strict/1.0.0): free for any noncommercial use; no redistribution, no changes or works based on it. Your own mods that use Utily's API are allowed, also commercial ones, as long as they don't contain or change Utily, nothing paid is tied to Utily and Utily isn't limited ([conditions](https://github.com/utilymc/Utily/blob/main/LICENSE.md)).
