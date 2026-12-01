# Utily on Modrinth

Everything for Utily's project page on Modrinth. The pictures are drawn by `tools/modrinth/make_assets.py` in Utily's
own UI style (Ore UI colours and bevels, Utily's pixel font, Utily's 8 × 8 icons) and served from the public
repository (`raw.githubusercontent.com/utilymc/Utily/main/modrinth/images/…`), so they show once it is pushed.

```
python tools/modrinth/make_assets.py     draws modrinth/images/
python tools/public/export.py            copies modrinth/ into the public repository with versions/ and wiki/
```

## Project

| Field | Value |
| --- | --- |
| Name | Utily |
| Slug | `utily` |
| Summary | An Ore UI style menu with a mod manager that switches mods live, a HUD editor, themes, a steady field of view, an index of every item and your own HUD trackers. |
| Icon | `images/icon.png` (512 × 512) |
| Categories | Utility, Management, Decoration (additional: Library, Game Mechanics) |
| Environment | Client: required · Server: unsupported |
| Loader | Fabric |
| Versions | 1.21.11, 26.1.2, 26.2, 26.3 |
| Dependencies | Fabric API (required), Hotwire (optional) |
| Wiki | https://github.com/utilymc/Utily/tree/main/wiki |
| Source | none (the source code is not public) |
| License | PolyForm Strict 1.0.0 (`PolyForm-Strict-1.0.0`): use for any noncommercial purpose, no redistribution, no changes or works based on it |

## Description

`description.md` is the page body. Wherever a preview video goes there is a placeholder `{preview_vid.N}`:

| Placeholder | Section | What it should show |
| --- | --- | --- |
| `{preview_vid.1}` | Top | A short tour: open the menu, a few pages, a theme switch |
| `{preview_vid.2}` | Menu | Sidebar, search, settings tiles, opening where you left |
| `{preview_vid.3}` | Mod manager | Search a mod, install it, switch it on live |
| `{preview_vid.4}` | HUD editor | Drag elements on the grid, snapping, colours, visible in the inventory |
| `{preview_vid.5}` | Themes | Switch themes, edit one live, own HUD theme |
| `{preview_vid.6}` | Utily Index | Browse and search, pictures following a resource pack, server items |
| `{preview_vid.7}` | Sandbox | An example pack: tracker on the HUD, counter, log |

Modrinth embeds YouTube videos with `<iframe>` (`https://www.youtube-nocookie.com/embed/<id>`); a GIF or WebP also
works as a picture.

## Pictures

| File | Where |
| --- | --- |
| `header.png` | Top of the description: the newest release banner with logo, name, tagline and versions |
| `glance.png` | "At a glance": every area as a tile |
| `section-*.png` | One header per section |
| `button-wiki.png`, `button-versions.png` | Link buttons under the intro |
| `icon.png` | Project icon |

The gallery on Modrinth (screenshots of the menu, the HUD editor, the mod manager, themes and the Index) still needs
real pictures from the game.
