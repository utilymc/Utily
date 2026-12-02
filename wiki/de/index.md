# Utily-API

Utily ist eine clientseitige Fabric-Mod für Minecraft 1.21.11 und 26.1 bis 26.3. Sie bringt ein eigenes Menü im Ore-UI-Stil mit, ein HUD mit Drag-and-drop-Editor, einen Mod-Manager und eine Einstellungsansicht für andere Mods. Andere Mods können über die Utily-API darauf aufbauen.

Diese Dokumentation ist für Mod-Entwickler. Sie beschreibt API-Revision 10 (Utily 1.0.0).

## Was die API kann

| Bereich | Was du bekommst | Seite |
| --- | --- | --- |
| HUD | HUD-Elemente hinzufügen. Utily platziert, skaliert und speichert sie und zeigt sie im HUD-Editor und auf der HUD-Seite. | [HUD-Elemente](hud.md) |
| HUD-Einstellungen | Deinem Element eigene Einstellungen geben (Schalter, Schieberegler, Auswahl, Farben, Text). Utily zeigt und speichert sie. | [HUD-Elemente](hud.md) |
| Menüseiten | Seiten in Utilys Menü hinzufügen, mit Abschnitten, Einstellungszeilen, Seitenleiste rechts und Unterseiten. | [Menüseiten](menu-pages.md) |
| Seitenvorlagen | Seiten aus fertigen Optionen und Vorlagen bauen (Einstellungen, Liste, Info, Übersicht), jeden Teil ändern oder mit eigenem Code mischen. | [Seitenvorlagen](templates.md) |
| Mod-Einstellungen | Die Einstellungen deiner Mod auf Utilys Seite „Mod-Einstellungen" zeigen. | [Mod-Einstellungen](mod-settings.md) |
| Addons | Deine Mod als Teil von Utily zeigen. Sie steht unter Utily, und was sie hinzufügt, trägt eine Addon-Markierung. | [Addons](addons.md) |
| Benachrichtigungen | Eine Meldung im Ore-Stil zeigen oder Karten im Benachrichtigungs-Feed von Utily im HUD. | [Registrierungen](registries.md) |
| HUD-Design | HUD-Elemente aus Flächen, Karten, Text, Items, Fortschrittsbalken und Markierungen bauen, die dem Theme des Spielers folgen. Jede HUD-Einstellung lesen und ändern, Ereignisse erhalten. | [HUD-Design](hud-design.md) |
| Items | Jedes Item im HUD und auf Seiten zeichnen, auch im Hauptmenü; Item-Raster und Item-Auswahl. | [Items](items.md) |
| Themes | Farben des Themes lesen, Themes und Theme-Tokens hinzufügen. Spieler wählen und bearbeiten Themes und ändern Texte. | [Themes](themes.md) |
| Utily Index | Jedes Item, jeder Block, Effekt und Mob des Spiels mit Bild, und die Minecraft-Versionen, in denen es jede Vanilla-ID gibt. | [Utily Index](index-api.md) |
| Registrierungen | Bildschirme, Dialoge, Container-Overlays, Tooltips, Tastenaktionen, Symbole, Markierungen in der Welt und Suchergebnisse. | [Registrierungen](registries.md) |
| Bildschirme | Bildschirme im Aufbau von Utilys Menü, aus dem Spiel geöffnet, mit „Hoch“ zurück ins Menü. | [Bildschirme und Navigation](screens.md) |
| Inventar | Inventar des Spielers und offenes Menü lesen, Item-Abfragen, Änderungen mit Grund, das Container-Gedächtnis. | [Inventar-API](inventory-api.md) |
| Sandbox | Den JSON-Paketen der Spieler Werte und Ereignisse deiner Mod geben. | [Utily Sandbox](sandbox.md) |

## Seiten

1. [Erste Schritte](getting-started.md): Abhängigkeit, Einstiegspunkt, erstes HUD-Element.
2. [HUD-Elemente](hud.md): `HudElement`, `HudCanvas`, `HudSettings`, `HudOptions`.
3. [Menüseiten](menu-pages.md): `UtilyPage`, `PageBuilder`, `SidePanel`, `SubPage`, `SimpleScreen`.
4. [Seitenvorlagen](templates.md): `Options`, `OptionList`, `SettingsTemplate`, `ListTemplate`, `InfoTemplate`, `DashboardTemplate`, `Pages`.
5. [Mod-Einstellungen](mod-settings.md): wie Utily die Einstellungen anderer Mods findet und zeigt.
6. [Addons](addons.md): `custom.utily.addon` in der `fabric.mod.json`, `UtilyAddon`.
7. [HUD-Design](hud-design.md): `HudKit`, `HudBox`, `HudBoxElement`, `HudCardStack`, HUD-Einstellungs-API und Ereignisse.
8. [Items](items.md): `ItemRegistry`, `ItemGrid`, `ItemPicker`, Item-Optionen.
9. [Themes](themes.md): `ThemeRegistry`, `Theme`, `ThemeToken`, Texte.
10. [Registrierungen](registries.md): Bildschirme, Dialoge, Overlays, Benachrichtigungen, Tooltips, Tasten, Symbole, Markierungen, Suche.
11. [Utily Index](index-api.md): `IndexRegistry`, Bilder, IDs aller Versionen.
12. [Bildschirme und Navigation](screens.md): `registerPages`, `SubPage.up`, Hoch statt Zurück.
13. [Inventar-API](inventory-api.md): `InventoryRegistry`, `InventoryView`, `Stack`, `ItemQuery`, `InventoryChange`, Container-Gedächtnis.
14. [Utily Sandbox](sandbox.md): Pakete aus JSON-Dateien und `SandboxRegistry` für Mods.
15. [Speicher & Sync](storage.md): wo Utily Daten speichert, Ebenen, Sync-Profile.
16. [Live-Engine](live-engine.md): Mods ohne Neustart schalten und dazunehmen, was einen Neustart braucht.
17. [API-Referenz](reference.md): alle öffentlichen Typen und Methoden an einem Ort.
18. [FAQ](faq.md)

## Pakete

| Paket | Inhalt |
| --- | --- |
| `dev.utily.api` | `UtilyApi`, `UtilyPlugin`, `UtilyAddon`, `Registration` |
| `dev.utily.api.hud` | `HudRegistry`, `HudElement`, `HudCanvas`, `HudSettings`, `HudOptions`, `HudAnchor`, `HudKit`, `HudBox`, `HudBoxElement`, `HudAnim`, `HudCardStack`, `HudElementSettings`, `HudEvent`, `HudVisibility`, `HudMenu`, `HudText` |
| `dev.utily.api.ui` | `UiRegistry`, `UtilyPage`, `Pages`, `PageBuilder`, `SidePanel`, `SubPage`, `SimpleScreen`, `Dialogs`, `ScreenContext`, `Icon`, `IconRegistry` |
| `dev.utily.api.item` | `ItemRegistry`, `ItemInfo` |
| `dev.utily.api.index` | `IndexRegistry` (`Kind`, `Entry`, `Progress`, `CustomItem`) |
| `dev.utily.api.inventory` | `InventoryRegistry`, `InventoryView`, `ContainerView`, `Stack`, `ItemQuery`, `InventoryChange` |
| `dev.utily.api.sandbox` | `SandboxRegistry` |
| `dev.utily.api.theme` | `ThemeRegistry`, `Theme`, `ThemeToken` |
| `dev.utily.api.notify` | `NotificationRegistry`, `Notification` |
| `dev.utily.api.tooltip` | `TooltipRegistry`, `TooltipLine` |
| `dev.utily.api.keys` | `KeyRegistry` |
| `dev.utily.api.overlay` | `ContainerOverlayRegistry` |
| `dev.utily.api.world` | `WorldMarkers` |
| `dev.utily.api.search` | `SearchRegistry` |
| `dev.utily.api.ui.template` | `Option`, `Options`, `OptionList`, `SettingsTemplate`, `ListTemplate`, `InfoTemplate`, `DashboardTemplate` |

Die Widgets, die `PageBuilder` nutzt, liegen in `dev.utily.ui.widget` (zum Beispiel `Button`, `Toggle`, `Slider`). Icons sind das Enum `dev.utily.ui.ore.Icons`, Farben sind Konstanten in `dev.utily.ui.ore.Ore`.

## Regeln, die überall gelten

- Utily läuft nur auf dem Client. Rufe die API auf dem Client-Thread auf.
- Nutze deine Mod-ID als Namensraum jeder ID: `mymod:speed`, `mymod:settings`. Utily erkennt daran, zu welcher Mod ein HUD-Element oder eine Seite gehört.
- Beschriftungen von HUD-Einstellungen und der Titel von `text(...)`- und `lines(...)`-Elementen dürfen Übersetzungsschlüssel sein. Utily übersetzt sie, wenn die Sprache den Schlüssel kennt.
- Utily bleibt für deine Mod optional, wenn du Utily-Klassen nur aus deiner `utily`-Einstiegsklasse heraus nutzt. Siehe [Erste Schritte](getting-started.md).
