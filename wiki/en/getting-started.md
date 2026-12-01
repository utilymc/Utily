# Getting started

This page sets up a mod that uses the Utily API and adds a first HUD element.

## 1. Add Utily to your build

Utily is not published to a Maven repository at the moment. Compile against the Utily jar for your Minecraft version:

1. Put the jar into a `libs` folder of your project, for example `libs/utily-fabric-26.3-1.0.0.jar`.
2. Add it as a compile-only mod dependency in `build.gradle`:

```groovy
dependencies {
    modCompileOnly files("libs/utily-fabric-26.3-1.0.0.jar")
}
```

To test in your development client, also put the jar into `run/mods`, or use `modLocalRuntime files(...)` with the same path.

The API classes are in the main Utily jar (packages `dev.utily.api`, `dev.utily.api.hud` and `dev.utily.api.ui`).

## 2. Declare the entrypoint

Utily calls every entrypoint named `utily` once the game has finished loading. Translations are ready at that point. Add it to your `fabric.mod.json`:

```json
{
  "entrypoints": {
    "utily": ["com.example.mymod.MyUtilyPlugin"]
  },
  "suggests": {
    "utily": "*"
  }
}
```

Use `suggests` when your mod works without Utily. Use `depends` when it needs Utily.

## 3. Write the plugin class

```java
package com.example.mymod;

import dev.utily.api.UtilyApi;
import dev.utily.api.UtilyPlugin;

public final class MyUtilyPlugin implements UtilyPlugin {
    @Override
    public void onUtilyInit(UtilyApi api) {
        api.hud().text("mymod:speed", "Speed", () -> "Speed: " + MyMod.speed());
    }
}
```

The element shows up in Utily's HUD menu under "External elements" and in the HUD editor. The player can move it, scale it and switch it off. Utily saves all of that.

## Keeping Utily optional

Fabric only loads the classes of a `utily` entrypoint when Utily asks for them, and Utily only does that when it is installed. Keep every reference to Utily classes inside your plugin class (or classes only it uses). Then your mod still loads without Utily.

If you need the API at another time, check first that Utily is loaded:

```java
if (FabricLoader.getInstance().isModLoaded("utily")) {
    UtilyApi.get().toast("My mod", "Ready");
}
```

`UtilyApi.get()` works after Utily's client initializer has run.

## API revision

`api.revision()` returns the API revision. It grows when calls are added.

| Revision | Added |
| --- | --- |
| 1 | HUD elements, menu pages, toasts, side panel |
| 2 | HUD element settings and look (`HudSettings`, `HudOptions`, `HudCanvas.Style`), addons (`UtilyAddon`, `api.addons()`), sub pages (`SubPage`), `PageBuilder.split` |
| 3 | Page groups and page options (`UtilyPage.group`, `visible`, `badge`, `tooltip`, `onOpen`, `onClose`, `UiRegistry.group`), `Pages`, option and page templates (`dev.utily.api.ui.template`) |
| 4 | Themes (`api.themes()`), HUD design (`HudKit`, `HudBox`, `HudBoxElement`, `HudCardStack`), HUD settings API and events (`settings(id)`, `onChange`), items (`api.items()`, `ItemGrid`, `ItemPicker`), screens and dialogs (`registerPages`, `registerScreen`, `open`, `Dialogs`), container overlays, notifications, tooltips, key actions, icons, world marks, search, option kinds `secret`, `item`, `key`, `list` |
| 5 | Utily Index (`api.index()`), `Gfx.itemLive`, `effectLive`, `entityLive`, a page in a category's content area (`UiRegistry.groupPage`), sidebar categories (`SubPage.group`, `itemAlone`), `PageBuilder.fill` |
| 6 | Sandbox values and events (`api.sandbox()`) |
| 7 | "Up" for registered screens (`SubPage.up`) |
| 8 | Items of servers in Utily Index (`IndexRegistry.Kind.CUSTOM`, `customItems()`) |
| 9 | HUD update: `HudElement.visibility`, `menu`, `command`; element colors (`HudCanvas.Style`, `HudKit.main`, `second`, `color`, `rich`), `HudText` markup, theme HUD color tags; `HudBox.rich`, `bar`, `stack`, `grid`, `icon`, `when`; the inventory (`api.inventory()`, changes, container memory), `ItemGrid.stacks`, `SectionBuilder.stacks` |
| 10 | Server items: only items with a model of their own, kept per server across pack changes; `CustomItem.model`, `customModelData`, `seenIn` |

Check the revision before you use newer calls if your mod should also run with older Utily versions:

```java
if (api.revision() >= 2) {
    // HudSettings, UtilyAddon, SubPage ...
}
```

## Next steps

- [HUD elements](hud.md): custom drawing and settings for your element.
- [Menu pages](menu-pages.md): a page of your own in Utily's menu.
- [Addons](addons.md): list your mod as a Utily addon.
