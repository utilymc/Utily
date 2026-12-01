# Utily Sandbox

This page is the Sandbox guide that Utily shows in its menu and puts into the sandbox folder. For mods, the part that matters is "Values and events from other mods" (`UtilyApi.get().sandbox()`, revision 6). Rules for everyone: packs only read what the player sees, and a server can switch the Sandbox off.

Build your own HUD elements, trackers and small logic from JSON files. Every folder in the sandbox folder is a **pack**. Utily loads it when the Sandbox is switched on, and again by itself when a file changes.

Packs only **read** what you see yourself: your own player, the world where you stand, what is under your crosshair, and the texts the server shows you (chat, titles, sidebar, tab list, boss bars). They can't send anything to the server, press keys for you, read or write files, or go online. There is nothing about other players' positions or hidden things, so a pack can't see through walls.

## A pack

```text
sandbox/
  my-pack/
    pack.json         name, description, version, author, links
    variables.json    values the pack remembers
    settings.json     options you change on the Sandbox page
    counters.json     amounts over time ("diamonds in the last hour")
    logs.json         tables, exported as CSV
    hud/*.json        HUD elements
    rules/*.json      what happens when
    buttons.json      buttons on the Sandbox page
    page.json         blocks on the pack's page
```

Only `pack.json` is needed. Folders starting with `.` or `_` are skipped. Use **Create example** on the Sandbox page to see every kind of file.

**Editor help:** open the sandbox folder in VS Code. Utily keeps JSON schemas in `.schema/` and a `.vscode/settings.json` there, so VS Code suggests fields and marks mistakes.

## pack.json

```json
{
  "sandbox": 1,
  "name": "My pack",
  "description": "What it does",
  "version": "1.0",
  "author": "You",
  "links": { "network": ["play.example.net", "*.example.net"] }
}
```

`links` names groups of servers for the `linked:` scope.

## Variables and scopes

```json
{
  "kills": { "default": 0, "scope": "server" },
  "shown": true
}
```

A plain value means scope `server`. The type of the default (number, text, true/false) stays the type of the variable. Formulas read them as `vars.kills`.

| Scope | Kept |
|---|---|
| `global` | one value everywhere |
| `server` | per server address; all singleplayer worlds share one |
| `world` | per singleplayer world; on servers per address |
| `session` | until you leave; not saved |
| `linked:<name>` | shared by the servers listed under that name in `links` |

Add `+account` to keep a value per Minecraft account too, e.g. `server+account`.

### Levels: which game instances share a value

`level` decides whether other game instances on this computer see the same value. It works for variables, counters and logs and comes on top of the scope:

```json
{ "diamonds": { "default": 0, "scope": "global", "level": "sync" } }
```

| Level | Shared by |
|---|---|
| `single` | only this game instance (default) |
| `sync` | the instances in the same Sync profile (**Settings → Storage & Sync**), also while both run |
| `global` | every game instance on this computer |

With `sync` and no profile, the value stays in this instance until it joins one. Several instances may count into the same counter at the same time; the sums stay right. A variable two instances change at once keeps the last change. `session` values are never saved, so they have no level. Settings use `sync` unless they say otherwise.

## Settings

```json
[
  { "id": "warnAt", "type": "slider", "name": "Warn below", "min": 1, "max": 20, "step": 1, "default": 6 },
  { "id": "sound", "type": "toggle", "name": "Play a sound", "default": true },
  { "id": "mode", "type": "choice", "name": "Mode", "options": ["short", "long"] }
]
```

Types: `toggle`, `slider`, `number`, `text`, `choice`. They show up under **Details** on the Sandbox page; formulas read them as `settings.warnAt`. `"level": "single"` keeps a setting only in this game instance (see Levels above).

## HUD elements

```json
{
  "name": "Info",
  "anchor": "top_left", "x": 4, "y": 40,
  "visible": "vars.shown",
  "lines": [
    "XYZ {player.blockX} {player.blockY} {player.blockZ}",
    { "text": "Health {player.health|0}", "color": "player.health < 6 ? 'bad' : 'text'" },
    { "text": "Biome {world.biome}", "visible": "settings.showBiome" }
  ]
}
```

Lines are text with formulas in braces. After a `|` comes how a value is shown: `0`, `0.0`, `0.00` (decimals; `0,00` with a decimal comma), `time` (seconds as 1:05), `upper`, `lower`. A line with `visible` is shown only while that formula is true. With `"label": "Money"` the line reads "Money: value": the label in the text colour, the value in the theme's accent colour. Without a colour, lines use the text colour of the theme or the one the player picked on the HUD page; `color` takes a theme role (`text`, `muted`, `accent`, `good`, `warn`, `bad`, `info`) or `#RRGGBB`. Write `{{` and `}}` for braces. Move, hide and style the element on the HUD page like any other.

Lines and labels may use markup like MiniMessage: `"<second>Money:</second> <b><gold>{vars.money}</gold></b>"`. Styles: `<b>`, `<i>`, `<u>`, `<s>`. Colours: `<main>`, `<second>`, `<accent>`, `<muted>`, `<good>`, `<warn>`, `<bad>`, `<info>`, fixed ones like `<#FF8800>` and the theme's own colour tags like `<gold>` (themes define them in the theme editor under "HUD color tags"; a tag the active theme doesn't have shows in the main colour). `</gold>` closes a tag, `</>` the last one, `<reset>` all. In JSON write `\\<` (the text gets `\<`) for a `<` that isn't a tag; something like `< 5` or `<3` stays text anyway. Values from formulas are shown exactly as they are, they can't add tags. `color` also takes a theme tag name.

`"colors": { "main": "text", "second": "muted", "accent": "gold", "bold": false }` gives the element its own default colours (each a theme role, a theme tag or `#RRGGBB`); the player can change them on the HUD page.

With a menu open the player's choice on the HUD page counts; `"show": { "chat": true, "inventory": true, "other": false }` sets the element's own default (over inventories it is drawn on top of the menu). The player can still change it per element.

### Blocks

Instead of (or after) `lines`, an element can be built from `"blocks"`:

```json
{
  "name": "Pickaxe",
  "blocks": [
    { "row": [
      { "item": "{player.hand.id}" },
      { "column": [
        { "text": "<b>{player.hand.name}</b>" },
        { "bar": "durability('hand')", "color": "durability('hand') < 0.1 ? 'bad' : 'good'", "width": 70 }
      ] }
    ], "visible": "player.hand.maxDamage > 0" },
    { "divider": true },
    { "grid": "#c:ores", "source": "inventory", "max": 9, "columns": 9 }
  ]
}
```

Blocks: `text` (formulas and markup, optional `color`), `item` (an item id, `size`), `icon` (with `kind`: `item`, `block`, `effect`, `entity` or `custom` for a server item by its Index key), `bar` (a formula giving 0–1, `color`, `label`, `width`, `height`), `grid` (items from `source`: `inventory`, `hotbar`, `armor`, `offhand`, `hand`, `container`, `last`, `all`; `max`, `columns`, `size`, `counts`), `row` and `column` (lists of blocks, `gap`, columns also `align`), `divider` and `space`. Every block may have `visible`. A grid without matching items takes no room.

Item queries (in `grid` and the functions below): `diamond` or `minecraft:diamond` (id), `#c:ores` (item tag), `key:minecraft:paper#3f2a91c0` (a server's item, key from the Index page), `name:coin` or `name:/Coin \\d+/` (name), `ench:fortune`, `*` (anything); several with `|`.

Functions: `inv('#c:ores')` (how many the player carries), `has('diamond_pickaxe')`, `container('emerald')` (in the open menu), `durability('hand')` (0–1; also `offhand`, `head`, `chest`, `legs`, `feet`). Values: `player.armor.head.id` (and `.name`, `.damage`, `.maxDamage`, also `chest`, `legs`, `feet`), `inventory.free`, `container.open`, `container.title`, `container.type`, `container.last.title`, `container.last.id`. `inv('#c:ores', 'last')` counts in the container you opened last (sources as for grids). Packs only read: nothing can click or move items.


### Inventory elements and command buttons

With `"menu"` an element shows only while a menu with slots is open, right next to it: `"own"` (the player's inventory), `"containers"` (chests, furnaces, a server's menus …), `"all"`, or `{ "scope": "containers", "title": "Shop" }` for menus whose title contains a text. `anchor` picks the side (left or right of the menu, above or below for the middle column), `x` and `y` the distance. The player moves it in the inventory (pencil at the bottom left) and can change the menus.

`"command"` makes it a button: a click runs the command, nothing else (no slot clicks, no chat messages). Write it without `/`, formulas in braces work: `"command": "sell {player.hand.id}"`. Before the first run Utily asks with the full command (remembered per pack and command; a changed command asks again). The tooltip always shows it, at most one command runs per second, and when a server switches the Sandbox off the buttons are gone. The player may put in an own command instead; then it runs without asking.

```json
{
  "name": "Balance",
  "menu": "own", "anchor": "top_left",
  "command": "balance",
  "blocks": [ { "row": [ { "item": "minecraft:gold_nugget" }, { "text": "<gold>Balance</gold>" } ] } ]
}
```

## Formulas

- Numbers `3.5`, texts `'like this'` or `"like this"`, `true`, `false`
- `+ - * / %` (`+` joins texts), `== != < <= > >=`, `&& || !`, `a ? b : c`
- Values: `player.health`, `world.biome`, `vars.x`, `settings.y`, `event.text` …

The **Values** list on the Sandbox page shows every value with what it is right now.

Functions:

| Function | Gives |
|---|---|
| `min(a, b, …)`, `max(…)`, `abs(x)`, `round(x, digits)`, `floor(x)`, `ceil(x)`, `clamp(x, lo, hi)` | numbers |
| `str(x)`, `num(x)`, `len(t)`, `lower(t)`, `upper(t)`, `replace(t, from, to)` | conversions |
| `contains(t, part)`, `startsWith(t, p)`, `endsWith(t, p)` | true/false |
| `time(seconds)` | "1:05" |
| `clock()` | the time of day, "14:30" |
| `inv('diamond')`, `inv('diamond', 'last')` | how many you carry (or: in a source, see grids) |
| `effect('speed')`, `effectTime('speed')` | effect level, seconds left |
| `match(text, 'pattern')` | first group (or the whole match), else empty |
| `matches(text, 'pattern')` | true/false |
| `sidebar('Coins: (\d+)')` | from the first matching sidebar line |
| `tab('pattern')` | from the tab list (header, players, footer) |
| `bossbar('pattern')`, `bossbarProgress('pattern')` | boss bar name, progress 0–1 (-1 if none) |
| `count('name')`, `count('name', '1h')` | counter sum (all kept, or the last hour) |
| `rate('name', '10m')` | per hour, from the last 10 minutes |
| `logSize('name')` | rows in a log |

Patterns are regular expressions (Java). In JSON a backslash is written twice: `"sidebar('Coins: (\\d+)')"`.

## Rules

```json
{
  "when": { "every": "1s" },
  "if": "player.health < settings.warnAt && !vars.warned",
  "cooldown": "10s",
  "do": [
    { "set": "warned", "to": "true" },
    { "toast": "Low health", "text": "{player.health|0} left", "kind": "warning" }
  ]
}
```

A file holds one rule or a list. `if` and `cooldown` are optional.

**when:**

| | Runs | event.* |
|---|---|---|
| `"every": "500ms"` | regularly (at least one tick) | |
| `"key": "G"` | key pressed, no screen open (`"f6"`, `"mouse4"`); listed on the Keys page under Utily Sandbox with the rule's `"name"`, where you can pick another key | `key` |
| `"change": "kills"` | a variable changed | `var`, `value`, `old` |
| `"load": true` | the pack was loaded | |
| `"join": true`, `"leave": true` | you joined or left a world or server | |
| `"chat": "pattern"` | a chat line matches | `text`, `sender`, `kind` (player/system), `match`, `g1`…`g9` |
| `"actionbar"`, `"title"`, `"subtitle"`, `"bossbar"` | that text matches | `text`, `match`, `g1`…`g9` |
| `"item": "pattern"` | an item in an open menu (a server's job menu, a shop) is new or changed: when it opens, when you turn a page | `text` (name and description, one line each), `name`, `lore`, `item`, `count`, `slot`, `menu` (its title), `match`, `g1`…`g9` |
| `"break": ["diamond_ore"]` | you broke a block | `block`, `name`, `x`, `y`, `z` |
| `"place": "*"` | you placed a block | `block`, `name`, `x`, `y`, `z` |
| `"pickup": ["diamond", "#c:ores"]` | you picked items up from the ground | `item`, `key`, `name`, `count`, `delta` |
| `"drop": "*"` | you threw items away (Q, or out of a menu) | `item`, `key`, `name`, `count`, `delta` |
| `"craft": "*"` | you took items from a result slot (crafting, furnace, smithing, stonecutter …) | `item`, `key`, `name`, `count` |
| `"container": ["diamond"]` | you took items from or put them into a container (chest, furnace, a server's menu …; counted when it closes) | `item`, `key`, `name`, `count`, `delta`, `action` (taken/put), `taken`, `put`, `container`, `x`, `y`, `z` |
| `"inventory": "*"`, `"reason": "use"` | any change of your items (with `reason`: only that one) | `item`, `key`, `name`, `count`, `delta` (+ got, − lost), `reason` |
| `"durability": { "slot": "hand", "below": 0.1 }` | the durability of a slot falls below the share (once per item) | `slot`, `item`, `name`, `durability`, `damage`, `maxDamage`, `left` |
| `"addon": "mymod:boss_killed"` | another mod posted this event | whatever the mod gives |

Use `true` or `"*"` for any text or id. In `item` patterns `.` stops at the end of a line; `[\s\S]*?` goes on to the next ones, in JSON e.g. `"^(.+)\\n[\\s\\S]*?Level (\\d+)"`. `menu.title` is the title of the open menu, for `"if": "menu.title == 'Jobs'"`.

**Item triggers** (`pickup`, `drop`, `craft`, `container`, `inventory`) take item queries like grids do (`"diamond"`, `"#c:ores"`, `"name:coin"` …, a list, or `"*"`). The reasons in `event.reason`: `pickup`, `drop`, `craft` (taken from a result slot; what crafting used up is `craft` with a negative `delta`), `container`, `break` (a tool or armor piece broke), `use` (eaten, placed, thrown, shot …), `other` (commands, trades, the creative inventory …). Changes while a menu is open count when it closes; moving items around is no change. `pickup` with `count('diamonds', '1h')` gives diamonds per hour.

**do:**

| Action | Does |
|---|---|
| `{ "set": "x", "to": "formula" }` | sets a variable |
| `{ "add": "x", "value": "formula" }` | adds (default 1) |
| `{ "toggle": "x" }`, `{ "reset": "x" }` | flips true/false, back to the default |
| `{ "toast": "title", "text": "…", "kind": "success" }` | a notification (info, success, warning, error) |
| `{ "sound": "block.note_block.bell", "volume": 1, "pitch": 1 }` | a sound only you hear |
| `{ "actionbar": "text" }` | text above your hotbar |
| `{ "count": "name", "value": "event.count" }` | adds to a counter (default 1) |
| `{ "log": "name" }` | adds a row to a log |
| `{ "clear": "name" }` | empties a counter or log |
| `{ "if": "formula", "do": […], "else": […] }` | only some actions |

## Buttons

`buttons.json` puts buttons under the pack on the Sandbox page:

```json
[
  { "id": "pause", "label": "{vars.paused ? 'Resume' : 'Pause'}", "do": { "toggle": "paused" } },
  { "id": "reset", "label": "Reset", "style": "danger", "confirm": "Set money and time back to 0?",
    "do": [ { "set": "money", "to": "0" }, { "set": "seconds", "to": "0" } ] }
]
```

`label` may change with the values, `confirm` asks first, `style` is `primary`, `secondary` or `danger`, `description` shows when the mouse is over it. The actions are the same as in rules; `event.button` is the button's id.

## Counters

```json
{ "diamonds": { "scope": "server", "keep": "24h" } }
```

`{ "count": "diamonds", "value": "event.count" }` adds, `count('diamonds', '1h')` and `rate('diamonds', '10m')` read. Kept from 1 minute up to 90 days. `level` works as for variables.

## Logs

```json
{
  "trades": {
    "scope": "server", "max": 500,
    "columns": { "Item": "event.name", "Count": "event.count" }
  }
}
```

Each `{ "log": "trades" }` adds a row with the time. **Details → Show** on the Sandbox page shows the table; **Export CSV** saves it in `config/utily/sandbox-export/`. Only the newest `max` rows are kept; `level` works as for variables. A column `{ "item": "event.item" }` is an item: the table shows its picture and name, the CSV its id.

## The pack's page

`page.json` shows blocks on the pack's page in Utily's menu (Sandbox → the pack → Details), the same blocks as in HUD elements:

```json
{
  "title": "Last chest",
  "blocks": [
    { "text": "<b>{container.last.title}</b>", "visible": "container.last.id != ''" },
    { "grid": "*", "source": "last", "columns": 9, "max": 54 },
    { "divider": true },
    { "grid": "#c:ores", "source": "inventory", "columns": 9 }
  ]
}
```

The grid source `last` is the container you opened last in this world (as it was when you closed it); `inv('diamond', 'last')` counts in it. Utily also remembers containers per server and position (Settings → Inventory, on by default, only on this computer).

## Sharing

- **Export ZIP** under a pack writes it to `config/utily/sandbox-export/` (only the pack's files, no saved values).
- To add a pack you got: put the `.zip` into the sandbox folder and press **Import ZIP files**. Only `.json`, `.md` and `.txt` files are taken, nothing outside the new pack folder; imported ZIPs move to `.imported/`.
- **Resource packs** can bring packs too: `assets/<namespace>/utily_sandbox/<pack>/pack.json` and so on. They show up when the resource pack is active and start **off**; switch them on on the Sandbox page.

## Values and events from other mods

Mods can add values (`addon.<modid>.<name>`, listed under **Values**) and events (`"when": { "addon": "modid:name" }`) through the Utily API:

```java
var sandbox = UtilyApi.get().sandbox();
sandbox.value("mymod:coins", "coins on your account", () -> myCoins);
sandbox.post("mymod:boss_killed", Map.of("boss", "Wither", "seconds", 93));
```

The same rule applies to them: only what the player can see anyway.

## For servers

A server can switch the Sandbox off for its players while they are connected:

- send `off` (or `off:reason`) on the plugin channel `utily:sandbox` (a string, Minecraft's usual UTF format); `on` allows it again, or
- put the invisible text `utilyoff` with a section sign (U+00A7) before every letter (in plugin configs usually `&u&t&i&l&y&o&f&f`) into the server list text (MOTD), a server message or the tab list.

Then no pack reads anything and no rule or HUD element runs until the player disconnects. The Sandbox page says so.

## When something is wrong

- Problems while loading are listed under the pack on the Sandbox page (file and reason).
- A rule that fails or uses too much work in one tick pauses its pack; **Run again** starts it after you fixed it.
- A HUD line that can't be worked out shows the error instead.
- Saved values live in `config/utily/sandbox-data/<pack>.db` (values with `"level": "sync"` or `"global"` in Utily's shared folder; without SQLite in `<pack>.json`); **Reset data** empties them.
