# Addons

Ein Addon ist eine Mod, die sich als Teil von Utily zeigt. Utily führt sie unter sich und markiert, was sie hinzufügt.

Es gibt zwei Arten:

| Art | Markierungen | Wer |
| --- | --- | --- |
| Extern | **Extern** **Addon** | Jede Mod, die auf Utily aufbaut. |
| Offiziell | **Offiziell** **Addon** | Utilys eigene optionale Teile, die man getrennt installiert. Ihre Mod-ID beginnt mit `utily-`. |

## Deine Mod zum Addon machen

Füge das in den `custom`-Block deiner `fabric.mod.json` ein:

```json
{
  "custom": {
    "utily": { "addon": "external" },
    "modmenu": { "parent": "utily" }
  }
}
```

`custom.utily.addon` kennt diese Werte:

| Wert | Ergebnis |
| --- | --- |
| `"external"` | Externes Addon. |
| `true` | Wie `"external"`. |
| `"internal"` | Offizielles Addon, aber nur, wenn die Mod-ID mit `utily-` beginnt. Jede andere Mod wird als externes Addon gezeigt. |
| `false` oder fehlt | Kein Addon. |

`custom.modmenu.parent` ist optional. Utilys Mod-Liste zeigt Addons auch ohne diesen Eintrag unter Utily. Mod Menu ordnet deine Mod nur mit ihm unter Utily ein.

## Was sich für ein Addon ändert

- **Mod-Liste:** Das Addon steht unter Utily mit seinen Addon-Markierungen. Es ist keine System-Mod: Der Spieler kann es ausschalten und entfernen wie jede andere Mod.
- **Utilys Einstellungsseite:** Der Abschnitt „Addons" führt alle installierten Addons. Ein Klick öffnet das Addon in der Mod-Liste.
- **HUD-Seite:** Die HUD-Elemente des Addons tragen unter „Externe Elemente" seine Addon-Markierungen statt der einfachen Markierung **Extern**.
- **Seite Mod-Einstellungen:** Der Eintrag des Addons trägt seine Addon-Markierungen.

Menüseiten von Addons stehen in der Seitenleiste wie Seiten anderer Mods, ohne Markierung.

## Addons im Code lesen

```java
for (UtilyAddon addon : api.addons()) {
    LOGGER.info("{} {} ({})", addon.name(), addon.version(), addon.type());
}

boolean isAddon = UtilyAddon.isAddon("mymod");
Optional<UtilyAddon> mine = UtilyAddon.of("mymod");
```

| Mitglied | Bedeutung |
| --- | --- |
| `modId()`, `name()`, `version()`, `description()` | Aus der `fabric.mod.json` des Addons. |
| `type()` | `UtilyAddon.Type.INTERNAL` (offiziell) oder `UtilyAddon.Type.EXTERNAL`. |
| `UtilyAddon.all()` | Alle installierten Addons, nach Name sortiert. Wie `api.addons()`. |
| `UtilyAddon.of(modId)` | Das Addon mit dieser Mod-ID, falls die Mod eines ist. |
| `UtilyAddon.isAddon(modId)` | Ob die Mod ein Addon ist. |

## Verwandte Angabe: API-Mods

`"custom": { "utily": { "api": true } }` kennzeichnet eine Mod als API, auf der andere Mods aufbauen. Utilys Mod-Liste zeigt dann die Markierung **API**. Mod-IDs, die auf `-api` oder `_api` enden, bekommen die Markierung auch ohne diese Angabe. Das ist unabhängig von der Addon-Angabe.
