# FAQ

## Does my mod need Utily to run?

No, as long as you only touch Utily classes from your `utily` entrypoint class. Declare Utily under `suggests` in `fabric.mod.json`. See [Getting started](getting-started.md).

## When is my plugin called?

Once, on the client, after the game has finished loading. Translations are available then.

## Where are the player's HUD settings saved?

In Utily's settings database (`config/utily/utily.db`, or the player's Sync profile), one entry per element id; without SQLite in `config/utily.json` under `hud`. Position, size, visibility, look and the values of your element settings are stored there. You don't need to save anything yourself. See [Storage & Sync](storage.md).

## Why is my HUD element not shown?

Check these points:

- The player may have switched it off. `enabledByDefault()` decides the first state.
- `hasContent()` returns `false`, or a `text(...)` supplier returns an empty string.
- `render` threw an exception. Utily then switches the element off and logs the error.
- HUD elements are only drawn while a world is open.
- A menu is open and the player (or your `visibility()`) hides the element there.
- It is an inventory element (`menu()`): those only show next to an open menu with slots.

## Why is my element listed under "External elements"?

Every element whose id does not start with `utily:` belongs to another mod. Utily lists those apart from its own elements. If your mod is an addon, its elements carry the addon tags there.

## How do I make my mod an official addon?

Official addons are Utily's own optional parts. Their mod id starts with `utily-`. Other mods are always shown as external addons, even with `"addon": "internal"`. See [Addons](addons.md).

## Can I use translation keys?

Yes for the title of `text(...)` and `lines(...)` elements and for labels, descriptions and choice values in `HudSettings`. Titles of your own `HudElement` and `UtilyPage` are shown as you return them, so translate them yourself.

## Which Minecraft versions are supported?

Utily runs on Minecraft 1.21.11, 26.1.2, 26.2 and 26.3, with Fabric Loader 0.17.0 or newer. The API is the same on all of them. Build against the Utily jar for the version you target.

## Can my mod read or move items?

Read: yes, through the [Inventory API](inventory-api.md) (the player's own inventory, the open menu, containers they opened). Move: no. Nothing in Utily's API clicks slots or moves items.

## Can my mod be switched on and off without a restart?

Often, yes. See [Live engine](live-engine.md) for what needs a restart and how to avoid it.

## May I publish or sell a mod that uses Utily's API?

Yes. Utily is under PolyForm Strict 1.0.0 with an additional permission for mods that use its API: you may publish them, free or commercial (cosmetics for sale, advertising of your own). The conditions: your mod doesn't contain Utily or any part of it (keep the jar you compile against out of what you publish), it uses Utily only through `dev.utily.api` and doesn't change it, nothing it sells or advertises goes through Utily or locks a Utily feature, it doesn't limit Utily or its features, and it doesn't pretend to come from Utily. The full text is at the top of [LICENSE.md](https://github.com/utilymc/Utily/blob/main/LICENSE.md).
