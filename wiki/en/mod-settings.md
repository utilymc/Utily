# Mod settings

Utily's "Mod settings" page lists every installed mod whose settings Utily can show or open. Clicking a mod opens its settings. The same settings open from the mod's panel in Utily's mod list.

## Where Utily gets settings from

Utily checks these sources in this order and uses the first that works:

1. **A Utily page of the mod.** The mod registered a menu page whose id starts with its mod id (`mymod:...`). The list shows the tag **Utily page** and opens that page.
2. **NeoForge or Forge configs** (on Fabric through Forge Config API Port). Utily reads values, comments, ranges and translation keys from the config spec and shows them in its own layout. The list shows the tag **In Utily**.
3. **A Mod Menu screen built with YACL, Cloth Config or LibGui.** Utily reads the options from the screen and shows them in its own layout.
4. **Any other Mod Menu screen.** Utily opens the mod's own screen.

## Utily's own layout

When Utily shows settings in its own layout (sources 2 and 3):

- The settings open as a sub page. The sidebar shows "Back", the mod and its categories.
- Categories and groups of the mod become sidebar entries. Inside a category, options are sorted into boxes by kind: switches, choices, values, text and lists, other.
- A long list without any groups is split by kind.
- Every change is saved right away. Typed values are saved shortly after the player stops typing and when the page is left.
- Options with a default get a reset button.
- If a change only takes effect after a restart, Utily shows a note with a restart button.
- The panel on the right shows the mod's details and an "Original menu" button that opens the mod's own screen.

## Recommendations for mod developers

- If your mod already has a YACL or Cloth Config screen in Mod Menu, you don't need to do anything. Give your options and categories clear names and descriptions. Utily uses them as they are.
- If you want full control over the look, register a [menu page](menu-pages.md) with an id that starts with your mod id. Utily then lists your mod with the tag **Utily page** and opens your page.
- If your mod is a Utily addon, the list also shows its addon tags. See [Addons](addons.md).
