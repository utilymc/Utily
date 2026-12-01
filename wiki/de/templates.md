# Seitenvorlagen und Optionen

Seit API-Revision 3. Eine Seite lässt sich aus fertigen Teilen bauen statt Zeile für Zeile. Jeder Teil lässt sich ändern, erweitern oder weglassen, und eine Seite kann fertige Teile mit eigenem `PageBuilder`-Code mischen. Eine Seite komplett selbst zu bauen bleibt möglich, siehe [Menüseiten](menu-pages.md).

| Teil | Was es ist |
| --- | --- |
| `Options` | Fertige Optionen: Grundarten und Vorlagen mit fertiger Beschriftung, Bereich und Format. |
| `OptionList` | Optionen in Kategorien. Hinzufügen, finden, ersetzen, verschieben und entfernen. |
| `SettingsTemplate` | Eine Einstellungsseite aus einer `OptionList`, mit Suche und Zurücksetzen pro Abschnitt. |
| `ListTemplate` | Eine Liste mit Icons, Markierungen, Schaltern, Suche und Details in der Seitenleiste. |
| `InfoTemplate` | Eine Info-Seite: Beschreibung, Version, Autoren, Links, Änderungen. |
| `DashboardTemplate` | Kacheln mit Live-Werten und eine Reihe Knöpfe. |
| `Pages` | Eine Seite in einem Ausdruck, mit allen Seitenoptionen. |

Alle liegen in `dev.utily.api.ui.template`, nur `Pages` in `dev.utily.api.ui`.

## Eine Einstellungsseite in wenigen Zeilen

```java
OptionList list = new OptionList();
list.category("general", "Allgemein", null)
        .add(Options.enabled(() -> cfg.enabled, v -> cfg.enabled = v))
        .add(Options.percent("opacity", "Deckkraft", () -> cfg.opacity, v -> cfg.opacity = v).defaultValue(0.8))
        .add(Options.anchor("position", "Position", () -> cfg.anchor, v -> cfg.anchor = v).defaultValue(0));
list.category("sound", "Ton", "Wann die Mod einen Ton abspielt")
        .add(Options.volume("volume", "Lautstärke", () -> cfg.volume, v -> cfg.volume = v));

Pages.page("mymod:settings", "Meine Mod")
        .icon(Icons.GEAR)
        .content(new SettingsTemplate(list).onSave(cfg::save))
        .register();
```

Jede Kategorie ist ein Abschnitt. `onSave` läuft nach jeder Änderung. Ab sieben Optionen erscheint oben ein Suchfeld. Abschnitte mit Optionen, die einen Standardwert haben, bekommen den Knopf „Abschnitt zurücksetzen".

## Optionen

### Grundarten

| Methode | Wert |
| --- | --- |
| `toggle(key, label, get, set)` | `Boolean` |
| `slider(key, label, min, max, step, get, set)` | `Double` |
| `choice(key, label, values, names, get, set)` | beliebiger Typ, einer aus `values` |
| `choice(key, label, values, get, set)` | ebenso, Namen aus `toString()` |
| `choice(key, label, enumClass, name, get, set)` | eine Enum-Konstante |
| `color(key, label, get, set)` | ARGB-`Integer`, Standard `0` heißt „die eigene Farbe der Mod" |
| `text(key, label, get, set)` | `String` |
| `number(key, label, min, max, get, set)` | `Integer`, in ein Feld getippt |
| `button(key, label, action)` | kein Wert |
| `note(key, text)` | kein Wert, eine Zeile grauer Text |
| `custom(key, widget)` | kein Wert, beliebiges Widget |

### Vorlagen

| Methode | Was gesetzt ist |
| --- | --- |
| `enabled(get, set)` | Key `enabled`, übersetzte Beschriftung „Aktiviert", Beschreibung, Standard `true`. |
| `percent(key, label, get, set)` | 0 bis 1 in Schritten von 0,05, als Prozent gezeigt. |
| `volume(key, label, get, set)` | Wie `percent`, Standard 100 %, über die Suchwörter „Ton" und „Lautstärke" auffindbar. |
| `seconds(key, label, min, max, get, set)` | Ganze Sekunden, gezeigt als „12 s". |
| `blocks(key, label, min, max, get, set)` | Ganze Blöcke, gezeigt als „32 Blöcke". |
| `anchor(key, label, get, set)` | Eine der neun Bildschirmpositionen als Index 0 bis 8, Namen übersetzt. |

### Eine Option ändern

Jeder Setter gibt dieselbe Option zurück. Eine fertige Option lässt sich also dort ändern, wo sie entsteht, oder später:

| Methode | Bedeutung |
| --- | --- |
| `label(text)`, `description(text)` | Was der Spieler liest. |
| `defaultValue(value)` | Der Wert, auf den „zurücksetzen" geht. Ohne ihn wird die Option nicht zurückgesetzt. |
| `visibleWhen(condition)` | Nur sichtbar, solange die Bedingung gilt. Wird jedes Bild abgefragt. |
| `enabledWhen(condition)` | Ausgegraut, solange die Bedingung nicht gilt. |
| `onChange(listener)` | Wird aufgerufen, nachdem der Spieler den Wert geändert hat. |
| `keywords(words...)` | Weitere Wörter, über die die Suche die Option findet. |

Je nach Art: `SliderOption.format(...)` und `range(...)`, `ChoiceOption.name(value, name)`, `without(value)` und `with(value, name)`, `TextOption.placeholder(...)`, `filter(...)` und `maxLength(...)`, `ButtonOption.variant(...)` und `icon(...)`.

Für eine Art, die Utily nicht hat: von `Option` ableiten und in `widget()` ein eigenes Widget zurückgeben, oder `Options.custom` nutzen.

## OptionList

| Methode | Bedeutung |
| --- | --- |
| `category(id, title, description)` | Die Kategorie mit dieser ID, am Ende angelegt, falls es keine gibt. |
| `category(id)` | Die Kategorie, falls vorhanden. |
| `Category.add(option)`, `add(index, option)`, `addAfter(key, option)` | Fügt eine Option hinzu. Eine Option mit demselben Key in der Kategorie wird ersetzt. |
| `find(key)`, `find(key, kind)` | Eine Option in irgendeiner Kategorie. |
| `replace(key, option)` | Setzt eine andere Option an ihre Stelle. |
| `move(key, categoryId)` | Verschiebt eine Option in eine andere Kategorie. |
| `remove(key)` | Entfernt eine Option. |
| `moveCategory(id, index)`, `removeCategory(id)` | Reihenfolge und Entfernen von Kategorien. |
| `all()` | Alle Optionen in Reihenfolge. |

So lassen sich Listen leicht teilen: Ein Teil einer Mod bereitet eine Liste vor, ein anderer ändert sie, bevor sie angezeigt wird.

```java
OptionList list = MySharedOptions.create();
list.find("opacity", Options.SliderOption.class).ifPresent(o -> o.label("Karten-Deckkraft").defaultValue(1.0));
list.remove("position");
list.category("general").ifPresent(c -> c.addAfter("enabled", Options.note("hint", () -> "Änderungen gelten sofort.")));
```

## SettingsTemplate

| Methode | Bedeutung |
| --- | --- |
| `SettingsTemplate(list)` | Die Vorlage für eine Optionsliste. |
| `onSave(runnable)` | Läuft nach jeder Änderung. |
| `search(boolean)` | Suchfeld oben. Standard an, gezeigt ab sieben Optionen. |
| `resetButtons(boolean)` | Knöpfe „Abschnitt zurücksetzen". Standard an. |
| `before(content)`, `after(content)` | Eigener `PageBuilder`-Inhalt darüber und darunter. |
| `options()` | Die Optionsliste. |
| `build(page)` | Baut in eine Seite. In deinem eigenen `build` nutzen, um zu mischen. |

## ListTemplate

```java
new ListTemplate<Waypoint>(() -> waypoints.all(), Waypoint::name)
        .section("Wegpunkte", "Für Details anklicken")
        .meta(w -> w.x() + ", " + w.z())
        .tags(w -> w.shared() ? List.of(new Misc.TagSpec("Geteilt", Ore.TAG_INFO)) : List.of())
        .toggle(Waypoint::shown, Waypoint::setShown)
        .details((w, side) -> side.section(w.name(), s -> s.text("Dimension: " + w.dimension())))
        .empty("Noch keine Wegpunkte.");
```

| Methode | Bedeutung |
| --- | --- |
| `ListTemplate(items, title)` | Die Einträge (bei jedem Aufbau der Seite gelesen) und ihr Titel. |
| `meta(fn)`, `description(fn)` | Kleiner Text nach dem Titel, eine Zeile darunter. |
| `icon(painter)` | Zeichnet das Icon, 28 mal 28. Ohne es erscheint eine Buchstaben-Kachel. |
| `tags(fn)` | Farbige Markierungen, Farben aus `Ore` (`TAG_PRIMARY`, `TAG_INFO`, `TAG_NOTICE`, `TAG_WARNING`). |
| `dim(fn)` | Zeilen blass gezeichnet. |
| `toggle(get, set)` | Ein Schalter in jeder Zeile. |
| `details(fn)` | Inhalt der Seitenleiste für den angeklickten Eintrag. |
| `onClick(fn)` | Läuft beim Klick auf einen Eintrag. |
| `key(fn)` | Erkennt einen Eintrag für die Seitenleiste. Standard: sein Titel. |
| `section(title, description)`, `empty(text)`, `search(boolean)` | Abschnittsüberschrift, Text für eine leere Liste, Suchfeld. |
| `before(content)`, `after(content)` | Eigener Inhalt darüber und darunter. |

## InfoTemplate

```java
InfoTemplate.forMod("mymod")
        .changelog(MyMod.changelogMarkdown())
        .link("Discord", "https://example.com/discord", Icons.LINK);
```

`forMod` nimmt Name, Version, Beschreibung, Autoren und die Links `homepage`, `sources` und `issues` aus der `fabric.mod.json` der Mod. `title`, `version`, `description`, `authors`, `link`, `clearLinks`, `changelog`, `before` und `after` ändern jeden Teil. Beschreibung und Änderungen sind Markdown.

## DashboardTemplate

```java
new DashboardTemplate("Lager", "Live-Zahlen dieser Welt")
        .tile("Kisten", () -> String.valueOf(store.chests()))
        .tile("Warteschlange", () -> String.valueOf(sync.pending()), () -> sync.pending() > 0 ? Ore.TAG_NOTICE : Ore.TAG_PRIMARY)
        .button("Lager öffnen", Button.Variant.PRIMARY, Icons.SEARCH, MyMod::openStorage);
```

Werte und Farben der Kacheln werden jedes Bild gelesen. `columns(n)` legt die Kacheln pro Reihe fest (Standard 3).

## Pages

`Pages.page(id, title)` gibt eine `Pages.Spec` zurück, eine `UtilyPage` mit Settern für jede Seitenoption:

| Methode | Bedeutung |
| --- | --- |
| `icon(icon)`, `order(n)`, `group(id)` | Icon, Position und Gruppe in der Seitenleiste. |
| `content(content)` | Was die Seite zeigt: eine Vorlage, eigener Code oder beides. |
| `then(content)` | Weiterer Inhalt nach dem vorhandenen. |
| `visibleWhen(condition)` | Nur in der Seitenleiste, solange die Bedingung gilt. |
| `badge(text)`, `tooltip(text)` | Kurzer Text am Eintrag, Text beim Darüberfahren. |
| `onOpen(runnable)`, `onClose(runnable)` | Die Seite wurde gewählt oder verlassen. |
| `register()` | Registriert die Seite. |

Eine Vorlage mit eigenen Abschnitten mischen:

```java
Pages.page("mymod:storage", "Lager")
        .group("mymod")
        .content(new DashboardTemplate("Lager", null).tile("Kisten", () -> "12"))
        .then(page -> page.section("Werkzeuge", s -> s.button("Index neu bauen", Button.Variant.SECONDARY, MyMod::reindex)))
        .register();
```

## Was fest ist

Nur was das Menü am Laufen hält:

- Seiten-IDs haben einen Namensraum (`mymod:settings`). IDs in Utilys Namensraum `utily` werden für andere Mods abgelehnt.
- Eine Seite, Option oder ein Vorlagenteil, der einen Fehler wirft, erscheint als kurzer Fehlerhinweis. Der Rest der Seite und das Menü laufen weiter, und der Fehler steht im Log.
- Seiten einer Mod, die der Spieler live ausgeschaltet hat, sind ausgeblendet, bis sie wieder an ist.
