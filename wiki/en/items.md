# Items

Since revision 4 Utily draws Minecraft items wherever its UI draws: in the HUD, in menu pages, in dialogs, and also in the main menu without a loaded world. You pass item ids such as `minecraft:diamond`; you never touch rendering code.

## The item registry

`api.items()` returns the `ItemRegistry`.

| Member | Meaning |
| --- | --- |
| `all()` | Every item as `ItemInfo` (id, name, modId, modName, creative tab). |
| `get(id)`, `exists(id)`, `name(id)` | One item. `name` is the translated name. |
| `search(query, limit)` | Items by name, id, creative tab or mod name, best matches first. |
| `ready()` | False only very early during start-up, before the item list exists. |
| `draw(gfx, id, x, y, size)` | Draws an item at any size. Returns false when the id is unknown. |
| `draw(canvas, id, x, y, size)` | The same inside a HUD element. |
| `drawStack(gfx, stack, x, y, size, decorations)` | Draws an `ItemStack` your mod made (enchantment glint, count and damage bar when `decorations` is true). |
| `idOf(stack)` | The id of a stack. |

Without a world, Minecraft has not bound the item data yet. Utily then draws the item from its model, so icons look right in the main menu too; counts and damage bars need a world.

## In the HUD

`HudKit.item(id, x, y, size)`, `HudKit.itemStack(stack, x, y, size, decorations)`, `HudBox.item(id, size)` and `HudBox.itemStack(stack, size, decorations)`. See [HUD design](hud-design.md).

Stacks from the [inventory](inventory-api.md): `HudKit.stack`, `HudBox.stack` and `HudBox.grid` (revision 9).

## In pages: ItemGrid, ItemSlot, ItemPicker

Since revision 9 `ItemGrid.stacks(() -> stacks)` and `SectionBuilder.stacks(() -> stacks, columns)` show inventory stacks as slots with their count, durability and a tooltip (name, lore, enchantments, durability); `onClick(entry -> …)` reacts to clicks, the entry's `data()` is the stack.

The widgets live in `dev.utily.ui.widget`.

`ItemGrid` shows slots like an inventory and draws only the visible rows, so thousands of items stay fast. Each slot is an `ItemGrid.Entry`:

| Entry | Meaning |
| --- | --- |
| `Entry.of(id)`, `Entry.ofStack(stack)`, `Entry.empty()` | An item, a stack, or an empty slot. |
| `count(label)`, `count(n)` | Label at the bottom right (`n` is shortened to `1.2k`). |
| `tooltip(text)` | Tooltip; default is the item name. |
| `highlight(on)` | Outlined in the accent color. |
| `data(object)` | Anything you want back in the click handler. |

```java
page.widget(new ItemGrid(() -> storage.stream()
        .map(s -> ItemGrid.Entry.of(s.id()).count(s.count()).data(s))
        .toList(), e -> showDetails((Stored) e.data()))
        .onRightClick(e -> mark((Stored) e.data()))
        .slotSize(20).columns(9));
```

The entry supplier is asked every frame. Cache the list if building it is expensive.

`ItemSlot` is one slot with a label, for single items in settings. `ItemPicker` is a search field with a grid (switchable to a list) over all items; `filter(predicate)` and `limit(n)` narrow it down.

## Choosing an item

`Dialogs.pickItem(title, current, id -> ...)` opens a dialog with the item picker. In templates and HUD settings, `Options.item(key, label, get, set)` is a row with the item, its name and a "Change" button that opens the same dialog.

```java
list.category("display", "Display", null)
        .add(Options.item("icon", "Icon", () -> cfg.icon, v -> cfg.icon = v).defaultValue("minecraft:compass"));
```
