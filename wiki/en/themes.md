# Themes

Since revision 4 every color, spacing, corner style, text shadow and the font of Utily's UI come from a theme. The player picks a theme in Utily's settings (Settings, Look, Themes and texts), can give the HUD its own theme, makes own themes and changes any text of the game. Mods can add themes and read the theme's values.

## What a theme is

A theme is a set of tokens. Each token has an id, a kind and a group:

| Kind | Example tokens |
| --- | --- |
| `COLOR` | `bg`, `panel`, `text`, `text.muted`, `focus`, `button.primary.normal.face`, `hud.panel`, `hud.accent` |
| `NUMBER` | `gap`, `pad` |
| `FLAG` | `rounded`, `text.shadow` |
| `CHOICE` | `font` (`utily` or `vanilla`) |

Groups: `surface`, `text`, `controls`, `buttons`, `tags`, `hud`, `style`. `api.themes().tokens()` lists every token with its default.

A theme only stores the tokens it changes; all others come from its base theme (`base`), and finally from Ore. Utily ships Ore (`utily:ore`), Dark / OLED (`utily:dark`), Light (`utily:light`), High contrast (`utily:contrast`) and Classic (`utily:classic`, Minecraft's font with shadow).

## Reading values

Draw with the theme instead of fixed colors. Widgets, `HudKit` and `HudBox` do this already. For your own drawing:

```java
ThemeRegistry themes = UtilyApi.get().themes();
int panel = themes.color("panel");
int accent = themes.hudColor("hud.accent");   // the HUD's theme, which may differ from the menu's
boolean rounded = themes.flag("rounded");
```

`themes.onChange(theme -> ...)` tells you when the player switches themes or changes theirs; it returns a `Runnable` that removes the listener. Read values when you draw rather than caching them, then nothing goes stale.

## HUD color tags

Since revision 9 a theme can name extra colors for the HUD, such as `gold`, `silver` or `rare` (Ore brings a few). Players edit them in the theme editor under "HUD color tags". HUD elements use them as colors (`HudKit.color("gold")`) and in markup (`<gold>`), Sandbox packs too. `ThemeRegistry.hudTags()` returns the tags of the HUD theme as name → ARGB, `hudTag(name, fallback)` one of them; in a theme they are color tokens named `hud.tag.<name>` (`ThemeRegistry.HUD_TAG`).

## Adding a theme

```java
Theme t = Theme.create("mymod:forest", "Forest")
        .author("My Mod")
        .description("Green and calm.")
        .base(Theme.DEFAULT_ID)
        .color("bg", 0xFF0F1A12)
        .color("panel", 0xFF1B2B1F)
        .color("hud.accent", 0xFF7BD88F)
        .flag("rounded", true);
UtilyApi.get().themes().register(t);
```

Theme ids use your mod id; `utily:` and `custom:` are reserved. `unregister(id)` removes the theme again. `set(id)` and `setHud(id)` switch the menu or HUD theme (only do that when the player asks for it).

## Own tokens

A mod can add tokens for its own UI so players can theme it too: `registerToken(ThemeToken.color("mymod:card", "surface", 0xFF202020).withLabel("My card"))`. The token shows up in the theme editor; read it with `themes.color("mymod:card")`.

## Import and export

`toJson(theme)` and `fromJson(json)` convert a theme to and from this format:

```json
{
  "utily_theme": 1,
  "id": "custom:forest",
  "name": "Forest",
  "author": "Alex",
  "base": "utily:dark",
  "values": {
    "bg": "#FF0F1A12",
    "rounded": true
  }
}
```

The player's own themes are files in `config/utily/themes/`. Colors are `#AARRGGBB` or `#RRGGBB`.

## Texts

The player can change every text of the game, including Utily's, Minecraft's and other mods' texts, per language. The changes are stored in `config/utily/texts.json` and apply wherever the game looks up a translation key. Nothing is needed from mods; use translation keys for your texts and players can adjust them.
