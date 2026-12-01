# Storage & Sync

Utily keeps its data in SQLite databases. Players with several game instances (another modpack, another Minecraft version) can share settings between them. This page explains where things are and what it means for your mod.

## Where Utily keeps its data

| File | What |
| --- | --- |
| `config/utily/utily.db` | This instance's settings (level Single): one entry per area and per HUD element. |
| `config/utily/sandbox-data/<pack>.db` | Values of Sandbox packs kept only in this instance. |
| `config/utily/containers.db` | The container memory (this instance only). |
| `<shared folder>/global.db` | Settings for every instance, Sync profiles and the list of instances. |
| `<shared folder>/sync/<profile>.db` | Settings of one Sync profile. |
| `<shared folder>/cache/index.db`, `index/images/` | Utily Index's pictures and the items of servers, shared by instances with the same look. |

The shared folder is a folder for the whole computer (`-Dutily.globalDir=<folder>` sets another one). Settings → Storage & Sync shows both places.

When SQLite can't be loaded, Utily keeps its settings in `config/utily.json` as before, for this instance only; Sync and Global are off then. A cloud or network folder is not safe for SQLite: Utily notices that and keeps everything in the instance.

## Levels

Every entry has a level:

| Level | Shared by |
| --- | --- |
| Only here (Single) | This game instance. |
| In the profile (Sync) | The instances in the same Sync profile. |
| Everywhere (Global) | Every instance on this computer. |

A value is read from Single first, then Sync, then Global. By default the look and the menu count everywhere; the HUD layout, view, input blocker, keys and the inventory settings count in the profile; mod profiles, parts and the mod manager choice belong to the instance. The player moves each area on the Storage & Sync page.

## Sync profiles

- An instance is in one profile or in none. The player makes a profile, joins one ("take its settings" or "bring mine") or leaves; leaving keeps the values.
- Running instances look for each other's changes once a second and take them over, also while both are running.
- A copied game folder is recognised and gets an id of its own.

## Writing

Utily only writes what changed, collects writes for half a second and writes them together in the background. Every database has a size limit and a daily backup. A database made by a newer Utily is opened read only, so an older Utily never breaks it.

## What it means for your mod

- HUD element positions, looks and element settings are saved by Utily, in the HUD layout area (one entry per element). You don't need to save them yourself, and they follow the player's Sync profile.
- Sandbox packs choose per variable, counter, log and setting with `"level"` whether a value is kept only here, in the profile or everywhere.
- Your own mod's files are not touched; Utily has no storage API for other mods.
