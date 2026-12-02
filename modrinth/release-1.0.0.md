The first release of Utily: one menu of its own with a mod manager, a HUD editor, themes and tools for every day.

## What's in it

- **Menu**: a sidebar with every page, a search for pages, HUD elements, themes and keys, settings at a glance. It opens from the Utily button on the title screen and in the pause menu, or with a key, exactly where you left it. Utily draws its text in its own font, so it looks the same with every resource pack.
- **Mod manager**: search, install and update mods, resource packs, shaders, data packs and modpacks from Modrinth, and switch mods on and off, many of them without a restart (mods with mixins too). Mod details with About, Info and Versions; other mods' settings open as a page inside Utily (with Mod Menu).
- **Profiles**: saved sets of mods with their own key; Modrinth modpacks install as a profile.
- **HUD editor**: place every HUD element on a grid with snapping, style it with theme colours and show it in the chat, over inventories or in other menus. Elements next to your inventory and your own command buttons.
- **Themes**: five built-in themes, your own themes in a live editor, a theme just for the HUD, and any text of the game changed to your liking.
- **View and keys**: a field of view that stays put, an exact view direction you can save, an input lock, and every key of the game in one place.
- **Utily Index**: every item, block, effect and mob with a picture made on your computer that follows your resource packs, and the items of the servers you play on.
- **Utily Sandbox**: your own HUD elements, trackers, counters and logs from small JSON packs, without writing a mod. Off until you switch it on.
- **Inventory**: why your items changed, and what was in the chests you opened (only on your computer).
- **Storage & Sync**: settings per game instance, per Sync profile or everywhere on your computer, with a daily backup.
- **Changelog** in the game with a "What's new" popup after updates.

## For mod developers

One API (revision 10) for pages, settings, HUD elements, items, notifications, tooltips, keys, markers in the world, Utily Index, Sandbox values and the inventory. Documentation in English and German: https://github.com/utilymc/Utily/tree/main/wiki

## Good to know

- Client side only. Needs Fabric Loader 0.17 or newer and Fabric API; Mod Menu is optional.
- If Hotwire is installed, Utily asks once which mod manager you want to use. You can change it later in the settings.
- Utily only downloads: from Modrinth, its release notes from GitHub, and the pictures that mod pages show. It sends no personal data.
