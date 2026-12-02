# Utily API

Utily is a client-side Fabric mod for Minecraft 1.21.11 and 26.1 to 26.3. It has its own menu in Ore UI style, a HUD with a drag-and-drop editor, a mod manager and a settings view for other mods. Other mods can build on it through the Utily API.

This documentation is for mod developers. It describes API revision 10 (Utily 1.0.0).

## What the API can do

| Area | What you get | Page |
| --- | --- | --- |
| HUD | Add HUD elements. Utily positions, scales and saves them, and shows them in its HUD editor and HUD menu. | [HUD elements](hud.md) |
| HUD settings | Give your element its own settings (switches, sliders, choices, colors, text). Utily shows and saves them. | [HUD elements](hud.md) |
| Menu pages | Add pages to Utily's menu, with sections, settings rows, a side panel and sub pages. | [Menu pages](menu-pages.md) |
| Page templates | Build pages from ready-made options and templates (settings, list, info, dashboard), change any part, or mix them with your own code. | [Page templates](templates.md) |
| Mod settings | Show your mod's settings in Utily's "Mod settings" page. | [Mod settings](mod-settings.md) |
| Addons | Present your mod as part of Utily. It is listed under Utily and its parts carry an addon tag. | [Addons](addons.md) |
| Notifications | Show an Ore-styled toast, or cards in Utily's notification feed on the HUD. | [Registrations](registries.md) |
| HUD design | Build HUD elements from panels, cards, text, items, progress bars and badges that follow the player's theme. Read and change every HUD setting, get events. | [HUD design](hud-design.md) |
| Items | Draw any item in the HUD and in pages, also in the main menu; item grids and an item picker. | [Items](items.md) |
| Themes | Read the theme's colors, add themes and theme tokens. Players pick and edit themes and change texts. | [Themes](themes.md) |
| Utily Index | Every item, block, effect and mob of the game with a picture, and the Minecraft versions every vanilla id exists in. | [Utily Index](index-api.md) |
| Registrations | Screens, dialogs, container overlays, tooltips, key actions, icons, world marks and search results. | [Registrations](registries.md) |
| Screens | Screens laid out like Utily's menu, opened from the game, with "Up" back into the menu. | [Screens and navigation](screens.md) |
| Inventory | Read the player's inventory and the open menu, item queries, changes with a reason, the container memory. | [Inventory API](inventory-api.md) |
| Sandbox | Give players' JSON packs values and events of your mod. | [Utily Sandbox](sandbox.md) |

## Pages

1. [Getting started](getting-started.md): dependency, entrypoint, first HUD element.
2. [HUD elements](hud.md): `HudElement`, `HudCanvas`, `HudSettings`, `HudOptions`.
3. [Menu pages](menu-pages.md): `UtilyPage`, `PageBuilder`, `SidePanel`, `SubPage`, `SimpleScreen`.
4. [Page templates](templates.md): `Options`, `OptionList`, `SettingsTemplate`, `ListTemplate`, `InfoTemplate`, `DashboardTemplate`, `Pages`.
5. [Mod settings](mod-settings.md): how Utily finds and shows other mods' settings.
6. [Addons](addons.md): `custom.utily.addon` in `fabric.mod.json`, `UtilyAddon`.
7. [HUD design](hud-design.md): `HudKit`, `HudBox`, `HudBoxElement`, `HudCardStack`, HUD settings API and events.
8. [Items](items.md): `ItemRegistry`, `ItemGrid`, `ItemPicker`, item options.
9. [Themes](themes.md): `ThemeRegistry`, `Theme`, `ThemeToken`, texts.
10. [Registrations](registries.md): screens, dialogs, overlays, notifications, tooltips, keys, icons, world marks, search.
11. [Utily Index](index-api.md): `IndexRegistry`, pictures, ids of every version.
12. [Screens and navigation](screens.md): `registerPages`, `SubPage.up`, Up instead of Back.
13. [Inventory API](inventory-api.md): `InventoryRegistry`, `InventoryView`, `Stack`, `ItemQuery`, `InventoryChange`, container memory.
14. [Utily Sandbox](sandbox.md): packs from JSON files, and `SandboxRegistry` for mods.
15. [Storage & Sync](storage.md): where Utily keeps data, levels, Sync profiles.
16. [Live engine](live-engine.md): switching and adding mods without a restart, what needs one.
17. [API reference](reference.md): every public type and method in one place.
18. [FAQ](faq.md)

## Packages

| Package | Contents |
| --- | --- |
| `dev.utily.api` | `UtilyApi`, `UtilyPlugin`, `UtilyAddon`, `Registration` |
| `dev.utily.api.hud` | `HudRegistry`, `HudElement`, `HudCanvas`, `HudSettings`, `HudOptions`, `HudAnchor`, `HudKit`, `HudBox`, `HudBoxElement`, `HudAnim`, `HudCardStack`, `HudElementSettings`, `HudEvent`, `HudVisibility`, `HudMenu`, `HudText` |
| `dev.utily.api.ui` | `UiRegistry`, `UtilyPage`, `Pages`, `PageBuilder`, `SidePanel`, `SubPage`, `SimpleScreen`, `Dialogs`, `ScreenContext`, `Icon`, `IconRegistry` |
| `dev.utily.api.item` | `ItemRegistry`, `ItemInfo` |
| `dev.utily.api.index` | `IndexRegistry` (`Kind`, `Entry`, `Progress`, `CustomItem`) |
| `dev.utily.api.inventory` | `InventoryRegistry`, `InventoryView`, `ContainerView`, `Stack`, `ItemQuery`, `InventoryChange` |
| `dev.utily.api.sandbox` | `SandboxRegistry` |
| `dev.utily.api.theme` | `ThemeRegistry`, `Theme`, `ThemeToken` |
| `dev.utily.api.notify` | `NotificationRegistry`, `Notification` |
| `dev.utily.api.tooltip` | `TooltipRegistry`, `TooltipLine` |
| `dev.utily.api.keys` | `KeyRegistry` |
| `dev.utily.api.overlay` | `ContainerOverlayRegistry` |
| `dev.utily.api.world` | `WorldMarkers` |
| `dev.utily.api.search` | `SearchRegistry` |
| `dev.utily.api.ui.template` | `Option`, `Options`, `OptionList`, `SettingsTemplate`, `ListTemplate`, `InfoTemplate`, `DashboardTemplate` |

Widgets used by `PageBuilder` live in `dev.utily.ui.widget` (for example `Button`, `Toggle`, `Slider`). Icons are the enum `dev.utily.ui.ore.Icons`, colors are constants in `dev.utily.ui.ore.Ore`.

## Rules that apply everywhere

- Utily runs on the client only. Call the API on the client thread.
- Use your mod id as the namespace of every id: `mymod:speed`, `mymod:settings`. Utily uses the namespace to find the mod a HUD element or page belongs to.
- Labels of HUD settings and the title of `text(...)` and `lines(...)` HUD elements may be translation keys. Utily translates them when the language has the key.
- Utily is optional for your mod if you only touch its classes from your `utily` entrypoint class. See [Getting started](getting-started.md).
