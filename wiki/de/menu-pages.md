# Menüseiten

Deine Mod kann Seiten zu Utilys Menü hinzufügen. Sie stehen in der Seitenleiste unter „Von anderen Mods" und sehen aus wie Utilys eigene Seiten.

## Eine erste Seite

```java
public final class MyPage implements UtilyPage {
    @Override public String id() { return "mymod:settings"; }
    @Override public String title() { return "My mod"; }
    @Override public Icons icon() { return Icons.GEAR; }

    @Override
    public void build(PageBuilder page) {
        page.section("Zoom", "How the zoom key behaves", s -> {
            s.toggle("Smooth zoom", "Animate between levels", () -> Config.smooth, v -> Config.smooth = v);
            s.slider("Zoom level", 1, 10, 0.5, () -> Config.level, v -> Config.level = v);
            s.button("Reset", Button.Variant.DESTRUCTIVE, Config::reset);
        });
    }
}
```

Melde sie in deinem Plugin an:

```java
api.ui().registerPage(new MyPage());
```

`build` läuft jedes Mal, wenn die Seite geöffnet wird. Lies deine Werte in den Suppliern (`() -> Config.smooth`), dann zeigt die Seite immer den aktuellen Stand. Utily speichert deine Werte nicht; speichere sie selbst im Setter.

Beginnt die Seiten-ID mit deiner Mod-ID (`mymod:...`), führt Utilys Seite „Mod-Einstellungen" deine Mod mit der Markierung **Utily-Seite** und öffnet diese Seite. Siehe [Mod-Einstellungen](mod-settings.md).

### Methoden von UtilyPage

| Methode | Standard | Bedeutung |
| --- | --- | --- |
| `String id()` | Pflicht | ID mit Namensraum: `mymod:settings`. |
| `String title()` | Pflicht | Beschriftung in der Seitenleiste. |
| `Icons icon()` | `Icons.PUZZLE` | Icon in der Seitenleiste. |
| `int order()` | `500` | Position in der Seitenleiste. Kleinere Zahlen kommen zuerst. Utilys eigene Seiten nutzen 0 bis 100, seine Einstellungen 990 und die Seite „Über Utily" 1000. |
| `void build(PageBuilder page)` | Pflicht | Baut die Seite. |
| `String group()` | `null` | Seiten derselben Gruppe stehen zusammen. `null` heißt der Namensraum der ID, also bilden alle Seiten einer Mod eine Gruppe. Seit Revision 3. |
| `boolean visible()` | `true` | `false` blendet die Seite in der Seitenleiste aus, zum Beispiel solange keine Welt offen ist. Wird jedes Bild abgefragt. Seit Revision 3. |
| `String badge()` | `null` | Kurzer Text am Eintrag in der Seitenleiste, zum Beispiel eine Anzahl. Seit Revision 3. |
| `String tooltip()` | `null` | Text beim Darüberfahren über den Eintrag. Seit Revision 3. |
| `void onOpen()`, `void onClose()` | nichts | Die Seite wurde gewählt, oder eine andere wurde gewählt bzw. das Menü geschlossen. Seit Revision 3. |

### Mehrere Seiten

Eine Mod kann beliebig viele Seiten registrieren. Unter „Aus anderen Mods" stehen die Seiten einer Gruppe zusammen:

- Eine Gruppe mit einer Seite ist ein einfacher Eintrag, wie bisher.
- Eine Gruppe mit mehreren Seiten ist ein Eintrag mit dem Namen der Gruppe. Ein Klick klappt ihn auf oder zu und zeigt die erste Seite; die Seiten stehen darunter.

Der Name der Gruppe ist der Name der Mod, wenn die Gruppen-ID eine Mod-ID ist. Einen anderen Namen und ein Icon setzt `api.ui().group("mymod", "Meine Mod", Icons.GEAR)`. Der Knopf einer Gruppe in der Seitenleiste klappt ihre Seiten nur auf und zu; ein Untermenü öffnet er nie. Seit Revision 5 zeigt `api.ui().groupPage("mymod", "mymod:overview")` beim Klick auf den Knopf zusätzlich eine Seite der Gruppe im Inhaltsbereich (eine Seite, die einen eigenen Bildschirm öffnet, wird abgelehnt). Fertige Seitenteile und ein kürzerer Weg, Seiten anzulegen, stehen unter [Seitenvorlagen](templates.md).

## PageBuilder

| Methode | Bedeutung |
| --- | --- |
| `section(title, description, content)` | Ein Kasten mit Titel, optionaler Beschreibung und Zeilen. |
| `section(title, content)` | Dasselbe ohne Beschreibung. |
| `widget(w)` | Ein beliebiges Widget direkt auf dem Seitenhintergrund. |
| `columns(leftWeight, rightWeight, left, right)` | Zwei Spalten, die sich die Breite nach Gewicht teilen. Auf schmalen Bildschirmen stehen sie untereinander. |
| `wide(maxWidth)` | Lässt eine Seite ohne Seitenleiste breiter werden als die übliche Spalte. |
| `side()` | Die Seitenleiste rechts, siehe unten. |
| `split(pageWeight, sideWeight)` | Wie sich Seite und Seitenleiste die Breite teilen, zum Beispiel `split(1.6f, 1.4f)`. Standard ist 1,7 : 1,3. |
| `openSubPage(subPage)`, `closeSubPage()` | Unterseiten, siehe unten. |
| `rebuild()` | Baut die Seite neu, zum Beispiel wenn sich ihre Daten geändert haben. |
| `screen()` | Der Bildschirm, der die Seite zeigt, zum Beispiel zum Öffnen eines Dialogs. |

### Zeilen in einem Abschnitt

Der `content` eines Abschnitts bekommt einen `SectionBuilder`:

| Methode | Widget |
| --- | --- |
| `toggle(label, description, get, set)` | Schalter |
| `checkbox(label, get, set)` | Kontrollkästchen |
| `slider(label, min, max, step, get, set)` | Schieberegler. `.format(v -> ...)` ändert den angezeigten Wert. |
| `dropdown(label, description, options, get, set)` | Auswahlliste. `get` und `set` arbeiten mit dem Index. |
| `textField(label, description, get, set)` | Textfeld. `.filter(...)`, `.placeholder(...)`, `.maxLength(n)`, `.onSubmit(...)` |
| `button(label, variant, action)` | Knopf. Varianten: `HERO`, `PRIMARY`, `SECONDARY`, `DESTRUCTIVE`, `NEUTRAL`. `.icon(Icons.X)` fügt ein Icon hinzu. |
| `buttons(b1, b2, ...)` | Knöpfe nebeneinander mit gleicher Breite. |
| `text(s)`, `muted(s)` | Eine Textzeile, normal oder grau. |
| `divider()` | Eine dünne Linie. |
| `custom(height, painter)` | Eine freie Zeichenfläche. Der Painter bekommt `(gfx, x, y, width, height, mouseX, mouseY)`. |
| `widget(w)` | Jedes andere Widget. |

Jedes Widget lässt sich abhängig von einer Bedingung zeigen oder aktivieren:

```java
s.slider("Zoom speed", 1, 5, 1, () -> Config.speed, v -> Config.speed = v)
 .visibleWhen(() -> Config.smooth);
s.button("Apply", Button.Variant.PRIMARY, Config::apply)
 .enabledWhen(Config::changed);
```

Tags (kleine farbige Markierungen) kommen aus `Misc.tags(...)`:

```java
s.widget(Misc.tags(() -> List.of(new Misc.TagSpec("Beta", Ore.TAG_NOTICE))));
```

## Seitenleiste

Die Seitenleiste ist der Bereich rechts. Eine Seite, die sie nie nutzt, bleibt einspaltig. Sobald die Seite eine Ansicht hineinlegt, teilt das Menü sich in Seite und Seitenleiste.

```java
SidePanel side = page.side();
side.root("Overview", Icons.INFO, b -> b.section("Nothing selected", null, s -> {}));

// in einer Liste: das angeklickte Element zeigen und das bisherige ersetzen
s.button(item.name(), Button.Variant.SECONDARY,
        () -> side.show("mymod:item/" + item.id(), item.name(), Icons.INFO, b -> details(b, item)));
```

| Methode | Bedeutung |
| --- | --- |
| `root(title, icon, content)` | Grundansicht, wenn nichts anderes offen ist. Bei jedem Bauen aufrufen. |
| `show(key, title, icon, content)` | Ersetzt den ganzen Verlauf durch eine Ansicht. Für die Auswahl eines anderen Eintrags in einer Liste. |
| `open(key, title, icon, content)` | Öffnet eine Ansicht über der aktuellen. Der Zurück-Pfeil der Leiste führt zurück. |
| `back()`, `clear()` | Eine Ansicht zurück oder zurück zur Grundansicht. |
| `currentKey()` | Schlüssel der sichtbaren Ansicht, zum Beispiel um die gewählte Zeile zu markieren. |
| `refresh()` | Baut die aktuelle Ansicht neu. |

Der Schlüssel kennzeichnet eine Ansicht. Wird ein Schlüssel geöffnet, der schon offen ist, kommt er nicht doppelt in den Verlauf.

## Unterseiten

Eine Unterseite ist eine Seite unterhalb einer anderen. Solange sie offen ist, zeigt die Seitenleiste links oben „Zurück" und darunter die Einträge der Unterseite.

```java
page.openSubPage(SubPage.of("mymod:item/42", "Item 42", Icons.INFO)
        .header(b -> b.section("Item 42", "Shown above every entry", s -> {}))
        .item("Overview", Icons.INFO, b -> b.section("Overview", s -> s.text("...")))
        .item("History", Icons.REFRESH, b -> b.section("History", s -> s.text("...")))
        .action("Settings", Icons.GEAR, b -> b.openSubPage(settingsPage())));
```

| Methode | Bedeutung |
| --- | --- |
| `SubPage.of(key, title, icon)` | Erstellt eine Unterseite. |
| `header(content)` | Wird über dem Inhalt jedes Eintrags gebaut. |
| `content(content)` | Der Inhalt, wenn die Unterseite keine Einträge hat. |
| `item(title, icon, content)` | Ein Eintrag in der Seitenleiste mit eigenem Inhalt. |
| `action(title, icon, action)` | Ein Eintrag, der stattdessen eine Aktion ausführt, zum Beispiel eine tiefere Unterseite öffnet. |
| `select(index)` | Der Eintrag, der zuerst gezeigt wird. Ohne Angabe zeigt Utily den Eintrag, der für diesen Schlüssel zuletzt offen war. |

`page.closeSubPage()` führt zurück zu der Seite, von der die Unterseite geöffnet wurde. Der Spieler kann auch „Zurück" oder Escape nutzen.

## Eigene Bildschirme

`SimpleScreen` ist ein fertiger Ore-Bildschirm mit Kopfzeile und scrollender Seite:

```java
api.ui().openScreen(new SimpleScreen("My mod", null, page -> {
    page.section("Hello", s -> s.text("A screen of my own"));
}).maxWidth(400));
```

Das zweite Argument ist der Bildschirm, zu dem es zurückgeht. Mit `null` führt Schließen zurück ins Spiel.

## Weitere Aufrufe

| Aufruf | Bedeutung |
| --- | --- |
| `api.ui().openPage(pageId)` | Öffnet Utilys Menü auf einer Seite. |
| `api.ui().unregisterPage(pageId)` | Entfernt eine Seite aus der Seitenleiste. |
| `api.ui().pages()` | Alle Seiten im Menü. |
| `api.openMenu()` | Öffnet Utilys Menü. |
| `api.toast(title, text)` | Zeigt eine Benachrichtigung im Ore-Stil oben rechts, in Menüs und auf dem HUD. |

## Icons

`Icons` hat diese Werte: `CHECK`, `BACK`, `FORWARD`, `CLOSE`, `DOWN`, `UP`, `SEARCH`, `TOGGLE_ON`, `TOGGLE_OFF`, `HUD`, `EYE`, `MOUSE`, `PUZZLE`, `INFO`, `GEAR`, `LOCK`, `UNLOCK`, `REFRESH`, `DOWNLOAD`, `PLUS`, `TRASH`, `PAUSE`, `PLAY`, `DRAG`, `WARNING`, `KEYBOARD`, `IMAGE`, `LINK`.

## Tag-Farben

`Ore.TAG_NEUTRAL`, `Ore.TAG_PRIMARY` (grün), `Ore.TAG_INFO` (blau), `Ore.TAG_NOTICE` (gelb), `Ore.TAG_WARNING` (rot), `Ore.TAG_REALMS` (lila).
