# Addons

An addon is a mod that presents itself as part of Utily. Utily lists it under itself and marks the things it adds.

There are two kinds:

| Kind | Tags | Who |
| --- | --- | --- |
| External | **External** **Addon** | Any mod that builds on Utily. |
| Official | **Official** **Addon** | Utily's own optional parts, installed separately. Their mod id starts with `utily-`. |

## Making your mod an addon

Add this to the `custom` block of your `fabric.mod.json`:

```json
{
  "custom": {
    "utily": { "addon": "external" },
    "modmenu": { "parent": "utily" }
  }
}
```

`custom.utily.addon` accepts these values:

| Value | Result |
| --- | --- |
| `"external"` | External addon. |
| `true` | Same as `"external"`. |
| `"internal"` | Official addon, but only when the mod id starts with `utily-`. Any other mod is shown as an external addon. |
| `false` or missing | Not an addon. |

`custom.modmenu.parent` is optional. Utily's mod list shows addons under Utily without it. Mod Menu nests your mod under Utily only with it.

## What changes for an addon

- **Mod list:** the addon is listed under Utily with its addon tags. It is not a system mod: the player can switch it off and remove it like any other mod.
- **Utily's settings page:** the section "Addons" lists every installed addon. Clicking one opens it in the mod list.
- **HUD page:** the addon's HUD elements carry its addon tags in "External elements" instead of the plain **External** tag.
- **Mod settings page:** the addon's entry carries its addon tags.

Menu pages of addons are listed in the sidebar like pages of other mods, without a tag.

## Reading addons in code

```java
for (UtilyAddon addon : api.addons()) {
    LOGGER.info("{} {} ({})", addon.name(), addon.version(), addon.type());
}

boolean isAddon = UtilyAddon.isAddon("mymod");
Optional<UtilyAddon> mine = UtilyAddon.of("mymod");
```

| Member | Meaning |
| --- | --- |
| `modId()`, `name()`, `version()`, `description()` | From the addon's `fabric.mod.json`. |
| `type()` | `UtilyAddon.Type.INTERNAL` (official) or `UtilyAddon.Type.EXTERNAL`. |
| `UtilyAddon.all()` | Every installed addon, sorted by name. Same as `api.addons()`. |
| `UtilyAddon.of(modId)` | The addon with this mod id, if that mod is one. |
| `UtilyAddon.isAddon(modId)` | Whether that mod is an addon. |

## Related flag: API mods

`"custom": { "utily": { "api": true } }` marks a mod as an API other mods build on. Utily's mod list then shows the tag **API**. Mod ids ending in `-api` or `_api` get the tag without the flag. This is independent of the addon flag.
