# Live engine

Utily's mod manager switches many mods on and off while the game runs, and adds new ones without a restart. This page explains what works live, what needs a restart and why, so you can keep your mod live friendly.

## Switching a mod off

- Every method of the mod starts with a guard; switched off, it returns its type's default value at once. Methods the mod merged into game classes with mixins are guarded too, so the game behaves as without them.
- The mod's listeners are taken out of every Fabric API event (a listener asked "may this happen?" would otherwise answer false and block the game); switched on again, they go back in.
- Everything else that calls into the mod, Utily API registrations included, hits the guard.

## Adding a mod

Utily puts the jar on the game's class path, tells Fabric Loader about it and runs its entrypoints. Since 1.0.0 this also works for mods with mixins:

- A second Mixin instance that only knows the new mod's mixin configs turns each target class into "class plus mixins".
- Classes that are loaded already get the change through a redefinition. New methods go into a hidden side class next to the game class and are called from there; new fields of loaded classes live in a companion store per object (static ones in the side class). MixinExtras and lambdas work.
- Either all loaded targets are changed or none: if one can't be done, nothing changes and the mod waits for a restart.
- Classes that are not loaded yet get the mixins when they load.

## What needs a restart

| Reason shown | Why |
| --- | --- |
| Part of Minecraft, Fabric or Utily | System mods are never switched. |
| Adds blocks, items or worlds | Registries are frozen once the game runs. |
| Starts before the game | `preLaunch` entrypoints have already run. |
| Replaces game code entirely (`@Overwrite`) | An overwritten method can't be given back while it runs. |
| Redirects game code (`@Redirect`) | The same for redirected calls. |
| Uses an injector Utily can't switch off live | Some third-party injectors. |
| Changes access rules in the game | Access wideners only work at start. |
| Adds its own keys | Fabric only takes new key mappings before the game's options exist. |
| Its mixins can't go in while the game runs | A loaded class would change its shape in a way the JVM refuses: another superclass or interfaces, removed fields or methods, a new constructor, changed modifiers, a new abstract or synchronized method, or a method that overrides one of a superclass. |
| Needs, bundles or breaks another mod | Its dependencies must run first; incompatible mods stay apart. |

The reason is shown next to the mod in the mod manager.

## Keeping your mod live friendly

- Listen to the game through Fabric API events, so Utily can take your listeners out and put them back.
- Don't keep threads or timers running that you never stop; calls into your mod while it is off are caught at the guard, but your thread keeps living.
- Prefer `@Inject`, `@ModifyArg` and similar injectors to `@Overwrite` and `@Redirect`.
- Don't add interfaces or constructors to game classes with mixins if your mod should be added live.
- Content (blocks, items, dimensions) always needs a restart.

When Hotwire is installed and chosen as the mod manager, Utily's engine stays off.
