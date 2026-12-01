# Inventory API

Since revision 9 mods can read the player's inventory and the open menu, follow every change of the player's items with a reason, and read the container memory. Everything is read only: nothing in this API can click slots, move items or throw them away. That would be automation, which many servers forbid.

```java
InventoryRegistry inv = UtilyApi.get().inventory();
InventoryView now = inv.player();
int diamonds = now.count("diamond");
double pick = now.hand().durability();
inv.onChange(ch -> {
    if (ch.reason().equals(InventoryChange.PICKUP) && ch.id().equals("minecraft:diamond")) found += ch.delta();
});
inv.lastContainer().ifPresent(c -> log(c.title() + ": " + c.count("emerald") + " emeralds"));
```

## Rules

- Only what the player sees: their own inventory, the menu they have open, the containers they opened themselves. Nothing about other players, not even their armour.
- No Minecraft objects: everything comes as frozen snapshots (`Stack`, `InventoryView`, `ContainerView`) that look the same in 1.21.11 and 26.x.
- Cheap: Utily only reads the inventory again when the game's change counters moved (or once a second). Calling `player()` every frame is fine.

## Snapshots

`InventoryRegistry.player()` returns the `InventoryView` of right now; outside a world it is empty.

| Call | Returns |
| --- | --- |
| `main()` | The 36 main slots; 0 to 8 are the hotbar. |
| `selected()`, `hand()` | The selected hotbar slot and its stack. |
| `armor()` | Head, chest, legs, feet. |
| `offhand()`, `cursor()` | The offhand stack and the stack on the mouse cursor in a menu. |
| `open()` | The open menu with slots (chest, furnace, a server's menu …) as `ContainerView`; empty without one and in the player's own inventory. |
| `version()` | Counts up whenever something changed. Equal numbers mean nothing changed. |
| `all()` | Main slots, armour and offhand. |
| `count(query)`, `find(query)` | How many items match a query, and the matching stacks. |
| `free()` | Empty main slots. |
| `source(name)` | Stacks by source: `inventory`, `hotbar`, `armor`, `offhand`, `hand`, `container`, `all`. |
| `slot(name)` | One stack: `hand`, `offhand`, `head`, `chest`, `legs`, `feet`, `cursor`. |

A `Stack` has `id()` (`minecraft:air` when empty), `key()`, `count()`, `isEmpty()`, `name()` (without formatting), `lore()`, `damage()`, `maxDamage()`, `durability()` (0 to 1, 1 for items without durability), `enchantments()` (id to level), `rarity()`, `glint()` and `tags()`. `key()` is the id for normal items and `id#hash` for items of a server with their own look, the same key Utily Index uses. `Stack.EMPTY` is an empty slot; `Stack.of(...)` makes a stack without a live item (as the container memory does).

`ContainerView(title, type, slots, place, seen)`: `type` is the menu type (`minecraft:generic_9x3`, `minecraft:furnace` …), `slots` only the menu's own slots. `place` is set for chests, barrels, shulker boxes, hoppers, dispensers and droppers the player opened in the world: `Place(server, dimension, x, y, z, block)`, where `server` is `server:host` or `world:name` in singleplayer. `seen` is when the player saw it like this (0 for the open menu).

## Item queries

One small format for mods and Sandbox packs (`ItemQuery.of(text)`, `test(stack)`, `count(stacks)`, `find(stacks)`):

| Query | Matches |
| --- | --- |
| `diamond`, `minecraft:diamond` | The item id. |
| `#minecraft:logs`, `#c:ores` | An item tag. |
| `key:minecraft:paper#3f2a91c0` | An item of a server by its key (see the Index page). |
| `name:coin`, `name:/Coin \d+/` | The name: a text it contains (any case) or a pattern. |
| `ench:fortune` | An enchantment. |
| `*` | Everything. |
| `diamond|emerald` | Any of several queries. |

## Changes with a reason

`onChange(listener)` calls the listener on the client thread for every change of the player's items. An `InventoryChange(stack, delta, reason, place)` holds one of the stacks it is about (for its id, name and look), the amount (`delta`: positive = got, negative = lost) and the reason:

| Reason | When |
| --- | --- |
| `pickup` | Picked up from the ground (the game showed the pickup). |
| `drop` | Thrown away with Q, or out of a menu. |
| `craft` | Taken from a result slot (crafting, furnace, smithing, stonecutter …), or used up for it (negative). |
| `container` | Taken from or put into a chest, furnace, a server's menu …; `place` says where the container stands, if known. |
| `break` | A worn-out tool or armour piece is gone. |
| `use` | Used up: the item in hand (eaten, placed, thrown) or arrows. |
| `other` | Anything else: commands, trades, the creative inventory. |

While a menu is open, Utily adds everything up and reports it shortly after the menu closes (items from a crafting grid come back a moment later). Moving items around is therefore no change. Changes in the first two seconds after joining a world are not reported (the server sends the inventory then).

## Container memory

The player can switch it off in Settings → Inventory; it is on by default. Utily keeps what was in each container the player opened, per server, dimension and position, in `config/utily/containers.db` (only this game instance, at most 5000 per server).

| Call | Returns |
| --- | --- |
| `lastContainer()` | The container opened last in this world, as it was when it closed (also with the memory off). |
| `remembered(dimension, x, y, z)` | What was at that place on the server the player is on. |
| `remembered(server, dimension, x, y, z)` | The same for any server. |
| `rememberedHere(max)` | Every remembered container on this server, last seen first. |

## Showing stacks

- In the HUD: `HudKit.stack(stack, x, y, size, decorations)`, `HudBox.stack(...)` and `HudBox.grid(stacks, columns, size, decorations)`. Stacks without a live item (remembered ones) are drawn from Utily Index's pictures, with count and durability bar.
- On pages: `SectionBuilder.stacks(() -> stacks, 9)` or `ItemGrid.stacks(supplier)`: inventory slots with tooltips (name, lore, enchantments, durability). Set `onClick` if a click should do something.
- In inventories: an element with `menu()` shows next to the open menu, see [HUD elements](hud.md).
