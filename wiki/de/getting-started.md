# Erste Schritte

Auf dieser Seite richtest du eine Mod ein, die die Utily-API nutzt, und fügst ein erstes HUD-Element hinzu.

## 1. Utily in den Build aufnehmen

Utily ist zurzeit in keinem Maven-Repository veröffentlicht. Kompiliere gegen das Utily-Jar für deine Minecraft-Version:

1. Lege das Jar in einen Ordner `libs` deines Projekts, zum Beispiel `libs/utily-fabric-26.3-1.0.0.jar`.
2. Trage es in der `build.gradle` als Mod-Abhängigkeit nur zum Kompilieren ein:

```groovy
dependencies {
    modCompileOnly files("libs/utily-fabric-26.3-1.0.0.jar")
}
```

Zum Testen im Entwicklungs-Client legst du das Jar zusätzlich in `run/mods` oder nutzt `modLocalRuntime files(...)` mit demselben Pfad.

Die API-Klassen liegen im Haupt-Jar von Utily (Pakete `dev.utily.api`, `dev.utily.api.hud` und `dev.utily.api.ui`).

## 2. Den Einstiegspunkt eintragen

Utily ruft jeden Einstiegspunkt namens `utily` auf, sobald das Spiel fertig geladen hat. Übersetzungen sind dann schon verfügbar. Trage ihn in deine `fabric.mod.json` ein:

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

Nimm `suggests`, wenn deine Mod auch ohne Utily funktioniert, und `depends`, wenn sie Utily braucht.

## 3. Die Plugin-Klasse schreiben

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

Das Element erscheint auf Utilys HUD-Seite unter „Externe Elemente" und im HUD-Editor. Der Spieler kann es verschieben, skalieren und ausschalten. Utily speichert das alles.

## Utily optional halten

Fabric lädt die Klassen eines `utily`-Einstiegspunkts erst, wenn Utily danach fragt, und das passiert nur, wenn Utily installiert ist. Halte jeden Bezug auf Utily-Klassen in deiner Plugin-Klasse (oder in Klassen, die nur sie benutzt). Dann lädt deine Mod auch ohne Utily.

Brauchst du die API zu einem anderen Zeitpunkt, prüfe vorher, ob Utily geladen ist:

```java
if (FabricLoader.getInstance().isModLoaded("utily")) {
    UtilyApi.get().toast("My mod", "Ready");
}
```

`UtilyApi.get()` funktioniert, sobald Utilys Client-Initialisierung gelaufen ist.

## API-Revision

`api.revision()` gibt die API-Revision zurück. Sie steigt, wenn Aufrufe dazukommen.

| Revision | Neu |
| --- | --- |
| 1 | HUD-Elemente, Menüseiten, Benachrichtigungen, Seitenleiste |
| 2 | Einstellungen und Aussehen von HUD-Elementen (`HudSettings`, `HudOptions`, `HudCanvas.Style`), Addons (`UtilyAddon`, `api.addons()`), Unterseiten (`SubPage`), `PageBuilder.split` |
| 3 | Seitengruppen und Seitenoptionen (`UtilyPage.group`, `visible`, `badge`, `tooltip`, `onOpen`, `onClose`, `UiRegistry.group`), `Pages`, Options- und Seitenvorlagen (`dev.utily.api.ui.template`) |
| 4 | Themes (`api.themes()`), HUD-Design (`HudKit`, `HudBox`, `HudBoxElement`, `HudCardStack`), HUD-Einstellungs-API und Ereignisse (`settings(id)`, `onChange`), Items (`api.items()`, `ItemGrid`, `ItemPicker`), Bildschirme und Dialoge (`registerPages`, `registerScreen`, `open`, `Dialogs`), Container-Overlays, Benachrichtigungen, Tooltips, Tastenaktionen, Symbole, Markierungen in der Welt, Suche, Optionsarten `secret`, `item`, `key`, `list` |
| 5 | Utily Index (`api.index()`), `Gfx.itemLive`, `effectLive`, `entityLive`, eine Seite im Inhaltsbereich einer Kategorie (`UiRegistry.groupPage`), Kategorien in der Seitenleiste (`SubPage.group`, `itemAlone`), `PageBuilder.fill` |
| 6 | Sandbox-Werte und -Ereignisse (`api.sandbox()`) |
| 7 | „Hoch“ für registrierte Bildschirme (`SubPage.up`) |
| 8 | Items von Servern in Utily Index (`IndexRegistry.Kind.CUSTOM`, `customItems()`) |
| 9 | HUD-Update: `HudElement.visibility`, `menu`, `command`; Element-Farben (`HudCanvas.Style`, `HudKit.main`, `second`, `color`, `rich`), Auszeichnung mit `HudText`, HUD-Farb-Tags im Theme; `HudBox.rich`, `bar`, `stack`, `grid`, `icon`, `when`; das Inventar (`api.inventory()`, Änderungen, Container-Gedächtnis), `ItemGrid.stacks`, `SectionBuilder.stacks` |
| 10 | Server-Items: nur Items mit eigenem Modell, je Server über Paketwechsel hinweg gemerkt; `CustomItem.model`, `customModelData`, `seenIn` |

Prüfe die Revision, bevor du neuere Aufrufe nutzt, wenn deine Mod auch mit älteren Utily-Versionen laufen soll:

```java
if (api.revision() >= 2) {
    // HudSettings, UtilyAddon, SubPage ...
}
```

## Wie es weitergeht

- [HUD-Elemente](hud.md): eigenes Zeichnen und Einstellungen für dein Element.
- [Menüseiten](menu-pages.md): eine eigene Seite in Utilys Menü.
- [Addons](addons.md): deine Mod als Utily-Addon führen.
