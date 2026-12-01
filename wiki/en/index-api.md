# Utily Index

Since revision 5 Utily knows everything in the game: every item, block, status effect and entity of Minecraft and of every installed mod, with a picture of each and the Minecraft versions every vanilla id exists in. Utily Index shows up as its own package under Utily in the mod list.

```java
IndexRegistry index = UtilyApi.get().index();
index.draw(gfx, IndexRegistry.Kind.ENTITY, "minecraft:creeper", x, y, 32);
List<String> since = index.versionsOf(IndexRegistry.Kind.ITEM, "minecraft:copper_golem_statue");
```

## Where the data comes from

- **Ids of every version.** Utily's build reads the ids of each Minecraft version it supports (1.21.11, 26.1.2, 26.2, 26.3). The jar holds the first version in full and every later one only as what it adds and removes. No textures or other Mojang files are shipped.
- **Pictures.** Utily makes them in the game, on the player's computer, invisibly: a second renderer draws a batch every 3 ticks into a hidden image (paused below 30 FPS), each thing once on black and once on white; the two copies give every pixel's color and transparency. 3D items and blocks are rendered straight at the picture's size (Minecraft itself would stretch a small 16 × GUI scale picture), so they stay sharp. Items and effects are pictured anywhere, also on the title screen. Mobs are pictured once a world is open.
- **Resource packs.** The pictures follow the active resource packs. Another pack set gets its own list; switching back uses the pictures made before.
- **Storage.** `config/utily/index/images/<hash>.webp` holds every picture once, named after its content (lossless WebP: flat items in Minecraft's own 16 × 16, 3D items and blocks 64 × 64, effects 18 × 18, mobs 128 × 128). `config/utily/index/<minecraft>/<packs>.json` lists for one version and pack set which picture belongs to which id. A picture that looks the same in another version or with other packs is not stored again.

Utily draws items from these pictures everywhere (`Gfx.item`, `HudCanvas.item`, `ItemGrid`), so items look the same in the main menu and in a world. Until a picture is made, the item is rendered live. Players can switch the pictures off in Settings → Utily Index.

- **Only what changed.** After every resource reload Utily works out in the background what each picture is made of (item definition, models of every branch, parents, textures with their `.mcmeta`, entity textures, the mod version). That gives a fingerprint per picture; only pictures without one for their fingerprint are drawn. With SQLite the pictures and `index.db` live in Utily's shared folder, and game instances with the same look share them. The old picture stays until the new one is ready.
- **Loading symbol.** The HUD element "Utily Index: loading symbol" (off by default) shows while pictures are made.

## Items of servers

Since revision 8. On servers Utily looks once a second at the items the player sees (inventory, open menus, item frames and items on the ground nearby) and keeps the ones with a **model of their own**: an item model, custom model data or a head with its own skin. Since revision 10 only those: renamed items and shop entries of normal items are not kept. Utily follows the server's resource pack (the `condition`, `select` and `range_dispatch` on custom model data) and lists only items that look different from the normal item; items that draw nothing (menu fillers) or have no name are kept but not listed.

Each item has a key made of its base id and what picks its model (`minecraft:paper#3f2a91c0`, the same as `Stack.key()` in the [Inventory API](inventory-api.md)); colour, trim, glint, name, lore and the server's pack are not in it. Items are kept per server, at most 10000, and stay when the server changes its pack; their pictures are then made again. Name and lore come from the best place the item was seen: the player's inventory, a container in the world, the ground, last a server menu.

- `Kind.CUSTOM` entries are these items of the server the player is on; `draw(gfx, Kind.CUSTOM, key, ...)` draws one.
- `customItems()` lists them as `CustomItem(key, baseId, name, lore, server, firstSeen, lastSeen, seen, model, customModelData, seenIn)`. `model` is the item model it is drawn from (`nexo:ruby_sword`), `customModelData` its custom model data as text (`6701`), `seenIn` where it was seen (`inventory`, `container`, `world`, `menu`); the last three since revision 10.
- The player can switch this off, filter by where an item was seen and delete them on the Index page; search also finds text in their lore, `cmd:6701` and `model:nexo:ruby`.

## Kinds and entries

`IndexRegistry.Kind` is `ITEM`, `BLOCK`, `EFFECT`, `ENTITY` or `CUSTOM`; `key()` gives `"item"`, `"block"`, `"effect"`, `"entity"` or `"custom"`.

`Entry(kind, id, name, modId, modName, group)`: the name is in the game's language, `modName` is `"Minecraft"` for vanilla, and `group` is the creative tab of an item (empty when unknown).

| Call | Returns |
| --- | --- |
| `all(kind)` | Everything of one kind in the running game, sorted by id. |
| `get(kind, id)` | One entry, if the running game has it. |
| `search(query, kinds, limit)` | Matches by name, id or mod, best first. An empty `kinds` set searches every kind. |

## Versions

| Call | Returns |
| --- | --- |
| `versions()` | The Minecraft versions Utily knows, oldest first (the running one included). |
| `currentVersion()` | The running Minecraft version. |
| `versionsOf(kind, id)` | The versions a vanilla id exists in. For ids of mods only the running version is known. |
| `existsIn(kind, id, version)` | Whether an id exists in a version. |
| `idsIn(kind, version)` | All vanilla ids of a version. |

## Pictures

| Call | Meaning |
| --- | --- |
| `hasImage(kind, id)` | The picture is made. Blocks use the picture of the item with the same id. |
| `imageFile(kind, id)` | The WebP file, once made. |
| `draw(gfx, kind, id, x, y, size)` | Draws the picture in a square of `size`; without a picture it renders the thing live. False when nothing could be drawn. While the player has switched Utily Index off in the mod list, it draws a question mark and returns true. |
| `draw(canvas, kind, id, x, y, size)` | The same in a HUD element. |
| `progress()` | `Progress(running, done, total, waiting, current)`, `fraction()`. `waiting` counts things that can only be pictured later (mobs before a world is open, items that failed). |
| `rebuild()` | Makes every picture again. |
| `onChange(listener)` | Called on the render thread when pictures were added; returns a `Runnable` that removes the listener. |

## Drawing without the index

`Gfx.itemLive(id, x, y, size)`, `Gfx.effectLive(id, x, y, size)` and `Gfx.entityLive(id, x, y, size)` render a thing right now, without Utily Index's picture. `entityLive` needs a world.
