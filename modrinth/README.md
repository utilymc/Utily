# Utily on Modrinth

Everything for Utily's project page on Modrinth. The pictures are drawn by `tools/modrinth/make_assets.py` in Utily's
own UI style (Utily's colours and bevels, its pixel font, Utily's 8 × 8 icons) and served from the public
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
| Summary | One menu for everything: a mod manager that switches mods live, a HUD editor, themes, a steady field of view, an index of every item and your own HUD trackers. |
| Icon | `images/icon.png` (512 × 512) |
| Categories | Utility, Management, Library (no Decoration: Utily adds no blocks or items) |
| Environment | Client: required · Server: unsupported |
| Loader | Fabric |
| Versions | One Modrinth version per jar: `1.0.0+1.21.11`, `1.0.0+26.1.2`, `1.0.0+26.2`, `1.0.0+26.3`, each with its own game version, release channel Release |
| Dependencies | Fabric API (required), Mod Menu (optional: other mods' settings inside Utily), Hotwire (optional) |
| Wiki | https://github.com/utilymc/Utily/tree/main/wiki |
| Source | none (the source code is not public) |
| License | `PolyForm-Strict-1.0.0` with the license URL https://github.com/utilymc/Utily/blob/main/LICENSE.md (PolyForm Strict plus the additional permission for mods that use the API) |
| Content disclosures | "Contains AI-generated content" where Modrinth's rules 6.1 apply: the description, summary and release text were written with AI help; the pictures are drawn by scripts (no image model) |

## Description

`description.md` is the page body: what Utily does, why to use it and what to know before downloading (Modrinth
content rules 2.1). It has a plain text for every picture (the bullets under each section header, alt texts on the
headers). Preview videos can go back in later as YouTube embeds (`<iframe>` with
`https://www.youtube-nocookie.com/embed/<id>`), one after each section header; `videos.md` says which video goes where.

## Release 1.0.0

`release-1.0.0.md` is the changelog of the version on Modrinth (the same text for all four jars): between the short
notes of the popup and the detailed page, with its own banner and a slim divider per area. The banner's scene, tagline,
tags and dividers are set in `RELEASES` in `tools/modrinth/make_assets.py`. The jars come from
`gradlew release -Pchannel=beta` and then `gradlew release -Pchannel=stable` on the same commit (a stable release is
built from exactly the commit of the last beta), into `build/release/stable/1.0.0/`.

## Pictures

| File | Where |
| --- | --- |
| `header.png` | Top of the description: the newest release banner with logo, name, tagline and versions |
| `glance.png` | "At a glance": every area as a tile |
| `section-*.png` | One header per section |
| `button-wiki.png`, `button-versions.png` | Link buttons under the intro |
| `release-<version>.png` | Top of a release text: the version's own scene with logo, version, tags and Minecraft versions |
| `release-<version>-<id>.png` | Slim dividers between the areas of a release text |
| `icon.png` | Project icon |

The gallery on Modrinth (screenshots of the menu, the HUD editor, the mod manager, themes and the Index) still needs
real pictures from the game.
