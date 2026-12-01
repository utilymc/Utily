# Bildschirme und Navigation

Für die meisten Mods reicht eine Seite in Utilys Menü ([Menüseiten](menu-pages.md)). Braucht deine Mod einen eigenen Bildschirm, etwa einen, der per Taste aus dem Spiel öffnet, registriere ihn bei Utily: Er sieht aus wie Utilys Menü, folgt dem Theme des Spielers und bekommt Utilys Navigation.

## Ein Bildschirm wie das Menü

`registerPages` registriert einen Bildschirm im Aufbau von Utilys Menü: eine Seitenleiste mit den Einträgen einer `SubPage`, ihr Inhalt in der Mitte, ein Seitenbereich (`page.side()`) und Unterseiten mit eigenem Zurück-Verlauf.

```java
UiRegistry ui = UtilyApi.get().ui();
ui.registerPages("mymod:storage", ctx -> SubPage.of("mymod:storage", "Lager", Icons.CHEST)
        .item("Suche", Icons.SEARCH, page -> suchSeite(page, ctx.string("query", "")))
        .item("Kisten", Icons.CHEST, this::kistenSeite)
        .up("mymod:overview"));
ui.open("mymod:storage", Map.of("query", "diamond"));
```

- `ScreenContext` enthält die Argumente aus `open` (`get`, `string`, `integer`, `flag`).
- `SubPage.group(title, icon)` beginnt eine einklappbare Kategorie in der Seitenleiste, `itemAlone(...)` setzt einen Eintrag außerhalb der Kategorien, `select(index)` öffnet zuerst einen anderen Eintrag.
- `registerScreen(id, factory)` registriert stattdessen einen beliebigen `UiScreen` (oder einen `SimpleScreen`).
- `open(id, args)` öffnet einen registrierten Bildschirm über dem gerade gezeigten Utily-Bildschirm; `screens()` listet die IDs, `unregisterScreen(id)` entfernt einen.

## Hoch statt Zurück

Der Eintrag oben in der Seitenleiste geht in Utilys Hierarchie eine Ebene **hoch** und zeigt wohin: seinen Namen und den Tooltip „Hoch zu …“. Er schließt das Menü nie. Esc bleibt Zurück.

| Geöffnet aus | „Hoch“ führt zu |
| --- | --- |
| Einem Utily-Bildschirm oder einer Seite | Wieder zu diesem Bildschirm. |
| Dem Spiel (Taste, Befehl) | Der Seite aus `SubPage.up(pageId)` (seit Revision 7). |
| Dem Spiel, ohne `up` | Der ersten Seite der Gruppe deiner Mod im Menü (Namensraum der Bildschirm-ID), sonst deiner Mod in der Mod-Liste, sonst dem Menü. |

Setze `up`, wenn dein Bildschirm zu einer eigenen Seite gehört:

```java
SubPage.of("mymod:storage", "Lager", Icons.CHEST)
        .item("Kisten", Icons.CHEST, this::kistenSeite)
        .up("mymod:overview");   // die Seiten-ID deiner UtilyPage
```

## Unterseiten innerhalb einer Seite

Innerhalb einer Seite öffnet `page.openSubPage(SubPage)` eine Unterseite im selben Aufbau mit Seitenleiste; deren oberster Eintrag führt hoch zur Seite. `page.side().open(...)` öffnet etwas im Seitenbereich mit eigenem Verlauf. Siehe [Menüseiten](menu-pages.md).

## Dialoge

`Dialogs` zeigt Bestätigungen, Texteingaben und Auswahlen in Utilys Look über jedem Bildschirm. Siehe [Registrierungen](registries.md).
