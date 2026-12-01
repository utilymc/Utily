# HUD-Elemente

Ein HUD-Element ist etwas, das Utily im Spiel auf das HUD zeichnet. Utily kümmert sich um Position, Größe, Sichtbarkeit und Aussehen. Der Spieler ändert sie im HUD-Editor und auf der HUD-Seite von Utilys Menü, und Utily speichert sie (siehe [Speicher & Sync](storage.md)).

## Einfacher Text

Für Text reicht ein Supplier:

```java
// eine Zeile in einem Ore-Panel; ein leerer Text blendet es aus
api.hud().text("mymod:speed", "Speed", () -> "Speed: " + speed());

// mehrere Zeilen in einem Panel; eine leere Liste blendet es aus
api.hud().lines("mymod:stats", "Stats", () -> List.of("Kills: " + kills(), "Deaths: " + deaths()));
```

Der Titel steht auf der HUD-Seite und im Editor. Er darf ein Übersetzungsschlüssel sein. Solange der Text leer ist, zeigt der Editor stattdessen den Titel. Beide Aufrufe geben das angemeldete `HudElement` zurück.

## Eigene Elemente

Für alles andere implementierst du `HudElement` und meldest es mit `api.hud().register(element)` an:

```java
public final class CompassHud implements HudElement {
    @Override public String id() { return "mymod:compass"; }
    @Override public String title() { return "Compass"; }
    @Override public int width() { return 60; }
    @Override public int height() { return 14; }

    @Override
    public void render(HudCanvas c) {
        c.panel(0, 0, width(), height());
        c.text(direction(), 4, 3);
    }
}
```

Zeichne mit der oberen linken Ecke bei (0, 0). Utily verschiebt und skaliert die Zeichnung dorthin, wo der Spieler das Element hingesetzt hat. `width()` und `height()` sind die Größe vor der Skalierung durch den Spieler.

### Methoden von HudElement

| Methode | Standard | Bedeutung |
| --- | --- | --- |
| `String id()` | Pflicht | Eindeutige ID mit deiner Mod-ID als Namensraum: `mymod:compass`. |
| `String title()` | Pflicht | Name auf der HUD-Seite und im Editor. |
| `int width()`, `int height()` | Pflicht | Größe in GUI-Pixeln vor der Skalierung. |
| `void render(HudCanvas canvas)` | Pflicht | Zeichnet das Element. |
| `boolean hasContent()` | `true` | `false` blendet das Element vorerst aus. Der Editor zeigt es trotzdem. |
| `HudAnchor defaultAnchor()` | `TOP_LEFT` | Wo das Element sitzt, bevor der Spieler es verschiebt. |
| `int defaultX()`, `int defaultY()` | `4`, `4` | Abstand vom verankerten Rand, nach innen gemessen. Auf einer zentrierten Achse ohne Wirkung. |
| `boolean enabledByDefault()` | `true` | Ob das Element sichtbar ist, bevor der Spieler entscheidet. |
| `void settings(HudSettings settings)` | nichts | Legt die eigenen Einstellungen des Elements fest, siehe unten. |
| `String owner()` | Namensraum von `id()` | Mod, zu der das Element gehört. |
| `HudVisibility visibility()` | `null` (globale Wahl des Spielers) | Ob es bei offenem Chat, Inventar oder anderem Menü sichtbar ist. Seit Revision 9. |
| `Look look()` | alles | Welche Aussehen-Einstellungen der Spieler bekommt; `Look.withDefaults(style)` gibt deinem Element Standardfarben. |
| `HudMenu menu()` | `null` | Macht es zum Inventar-Element, siehe unten. Seit Revision 9. |
| `String command()` | `null` | Mit `menu()`: Ein Klick führt diesen Befehl aus, siehe unten. Seit Revision 9. |

### Wo Elemente sitzen können

`HudAnchor` hat neun Werte: `TOP_LEFT`, `TOP_CENTER`, `TOP_RIGHT`, `CENTER_LEFT`, `CENTER`, `CENTER_RIGHT`, `BOTTOM_LEFT`, `BOTTOM_CENTER` und `BOTTOM_RIGHT`. Der Anker hält das Element an seinem Platz, wenn sich die Fenstergröße ändert.

Utily hält jedes Element innerhalb des Bildschirms. Elemente werden außerdem aus dem Bereich unten in der Mitte geschoben, in dem die Schnellzugriffsleiste liegt.

Die Position des Spielers ist der Anker plus ein Versatz in GUI-Pixeln. Im HUD-Editor rastet der Versatz an einem Raster von 2, 4, 8, 16 oder 32 Pixeln ein, gezählt vom verankerten Rand oder der Mitte. Elemente richten sich außerdem an Kanten und Mitten anderer Elemente aus. Beides nutzt `width()` und `height()`, gib also die Größe zurück, die du wirklich zeichnest.

### Wenn das Zeichnen fehlschlägt

Wirft `render` eine Exception, schreibt Utily sie ins Log und schaltet das Element aus. Der Spieler kann es auf der HUD-Seite wieder einschalten.

## HudCanvas

`HudCanvas` zeichnet im Ore-UI-Stil. Alle Koordinaten beziehen sich auf das Element.

| Methode | Bedeutung |
| --- | --- |
| `panel(x, y, w, h)` | Halbtransparentes Ore-Panel. Folgt der Hintergrund-Einstellung und Deckkraft des Spielers. |
| `text(s, x, y)` | Text in der Textfarbe des Spielers (oder Utilys Weiß). |
| `text(s, x, y, argb)` | Text in einer festen Farbe. |
| `textBold(s, x, y, argb)` | Fetter Text. |
| `textWidth(s)` | Breite eines Textes in Pixeln. |
| `fill(x0, y0, x1, y1, argb)` | Gefülltes Rechteck. |
| `tag(s, x, y, color)` | Ore-Tag. Gibt seine Breite zurück. Farben: `Ore.TAG_*`. |
| `progress(x, y, w, h, fraction)` | Fortschrittsbalken, `fraction` von 0 bis 1. |
| `icon(icon, x, y, argb)` | Eines von Utilys 8×8-Icons (`Icons`). |
| `gfx()` | Die rohe Zeichenfläche für alles andere. |
| `editing()` | `true` im HUD-Editor und in der Vorschau auf Utilys HUD-Seite. Zeig dann Beispielinhalt, wenn du keinen hast. |
| `partialTick()` | Teil-Tick des Frames. |
| `options()` | Die Werte des Spielers für die eigenen Einstellungen des Elements. |
| `style()` | Das Aussehen, das der Spieler gewählt hat: `background()`, `backgroundOpacity()`, `textColor()` (0 = Utilys Farbe). |
| `textColor()` | Die Farbe, die `text(s, x, y)` nutzt. |

## Aussehen nach Wahl des Spielers

Jedes Element bekommt auf Utilys HUD-Seite drei Einstellungen zum Aussehen: Hintergrund an oder aus, Deckkraft des Hintergrunds und Textfarbe. Sie wirken über `panel(...)` und `text(s, x, y)`. Zeichnest du mit festen Farben oder direkt mit `gfx()`, lies `c.style()` selbst aus.

## Element-Einstellungen

Ein Element kann eigene Einstellungen anbieten. Lege sie in `settings(...)` fest. Utily ruft die Methode einmal auf, wenn das Element angemeldet wird.

```java
@Override
public void settings(HudSettings s) {
    s.toggle("seconds", "Show seconds", "Adds seconds to the time", true)
     .slider("decimals", "Decimals", 0, 3, 1, 1)
     .choice("unit", "Unit", List.of("m/s", "km/h"), "m/s")
     .color("color", "Time color", 0xFFFFD75E)
     .text("prefix", "Prefix", "Time: ");
}
```

Utily zeigt sie im Bereich des Elements auf der HUD-Seite unter „Element-Einstellungen", mit einem Knopf zum Zurücksetzen. Beschriftungen, Beschreibungen und Auswahlwerte dürfen Übersetzungsschlüssel sein.

| Builder-Methode | Gespeicherter Wert | Lesen mit |
| --- | --- | --- |
| `toggle(key, label, description, default)` | boolean | `bool(key)` |
| `toggle(key, label, default)` | boolean | `bool(key)` |
| `slider(key, label, min, max, step, default)` | Zahl (`step` 1 für ganze Zahlen) | `number(key)`, `integer(key)` |
| `choice(key, label, options, default)` | der gewählte String | `string(key)` |
| `color(key, label, defaultArgb)` | Farbe als `0xAARRGGBB` | `color(key)` |
| `text(key, label, default)` | String | `string(key)` |

Ein zweimal festgelegter Schlüssel ersetzt den ersten.

### Werte lesen

In `render` nimmst du das Canvas:

```java
@Override
public void render(HudCanvas c) {
    String pattern = c.options().bool("seconds") ? "HH:mm:ss" : "HH:mm";
    c.panel(0, 0, width(), height());
    c.text(c.options().string("prefix") + LocalTime.now().format(DateTimeFormatter.ofPattern(pattern)), 4, 3, c.options().color("color"));
}
```

Überall sonst, zum Beispiel in `width()` oder `hasContent()`, nimmst du die Registry:

```java
HudOptions o = UtilyApi.get().hud().options("mymod:clock");
int decimals = o.integer("decimals");
```

Werte, die der Spieler nicht geändert hat, liefern den festgelegten Standard. Das Lesen ist günstig genug für jeden Frame.

## Sichtbar bei offenen Menüs

Ohne offenes Menü ist ein Element immer sichtbar. Mit einem Menü entscheidet der Spieler je Element, ob es bei offenem Chat, über Inventaren und Containern und in anderen Menüs (Pause, Optionen …) erscheint. `visibility()` gibt deine Vorgabe: `HudVisibility.GLOBAL` (globale Wahl des Spielers), `PLAYING_ONLY`, `WITH_INVENTORY` oder `new HudVisibility(chat, inventory, other)` mit `null` für „global“. Über Inventaren wird ein Element über dem Menü gezeichnet und bleibt scharf; bei Chat und anderen Menüs in der HUD-Ebene unter dem Menü.

## Farben und Fett

Der Spieler kann jedem Element Hauptfarbe, Zweitfarbe, Akzent und Fett geben. Jede Farbe ist eine Theme-Rolle (`main`, `second`, `accent`, `muted`, `good`, `warn`, `bad`, `info`), ein HUD-Farb-Tag des Themes (`gold`) oder eine feste Farbe (`#FF8800`). `HudKit.main()`, `second()`, `accent()` und `color(name)` liefern sie; Text, den du über `HudKit` zeichnest, ist fett, wenn der Spieler das will. Eigene Vorgaben gibst du mit `Look.ALL.withDefaults(new HudCanvas.Style(true, 1f, 0).withColors("gold", null, "accent", false))`. Text mit Auszeichnung: siehe [HUD-Design](hud-design.md).

## Inventar-Elemente und Befehlsknöpfe

Ein Element, dessen `menu()` ein `HudMenu` liefert, ist ein **Inventar-Element**: Es erscheint nur, während ein Menü mit Slots offen ist, direkt daneben, und sonst nirgends (nicht im normalen HUD, nicht im HUD-Editor).

| HudMenu | Menüs |
| --- | --- |
| `HudMenu.own()` | Das eigene Inventar des Spielers. |
| `HudMenu.containers()` | Kisten, Öfen, Server-Menüs … |
| `HudMenu.all()` | Beides. |
| `HudMenu.titled("Shop")` | Container, deren Titel den Text enthält (Groß-/Kleinschreibung egal). |

Ohne eigene Position sitzt es auf der Seite, die `defaultAnchor()` nennt: links oder rechts vom Menü für die linke und rechte Spalte, darüber oder darunter für die mittlere; mehrere Elemente auf einer Seite stapeln sich. Der Spieler verschiebt es im Inventar (Stift unten links: ziehen, Rechtsklick setzt zurück) und kann die Menüs je Element ändern.

Mit `command()` wird das Element zum **Knopf**: Ein Klick sendet diesen Befehl, sonst nichts. Schreibe ihn ohne „/“; er wird zu einer Zeile mit höchstens 256 Zeichen, höchstens ein Befehl pro Sekunde läuft, und der Tooltip zeigt ihn vorher. Platzhalter werden beim Ausführen eingesetzt: `{hand.id}`, `{hand.item}`, `{hand.name}`, `{hand.count}`, ebenso `{offhand.…}`, `{player}`, `{x}`, `{y}`, `{z}`, `{world}`, `{server}`. Der Spieler kann stattdessen einen eigenen Befehl eintragen.

```java
@Override public HudMenu menu() { return HudMenu.own(); }
@Override public String command() { return "sell {hand.id}"; }
```

## Wie dein Element erscheint

Utilys HUD-Seite zeigt zuerst Utilys eigene Elemente. Elemente anderer Mods stehen unter „Externe Elemente" mit der Markierung **Extern**. Ist deine Mod ein Utily-Addon, tragen sie stattdessen die Addon-Markierungen (**Extern** **Addon** oder **Offiziell** **Addon**), siehe [Addons](addons.md).

Jede Zeile zeigt unter dem Titel eine kleine Vorschau des Elements. Sie wird mit `editing()` true in 1x gezeichnet und verkleinert, wenn sie höher als etwa zwei Textzeilen ist. Das Element sollte in dieser Größe gut aussehen, auch ohne echten Inhalt.

Ein Klick auf ein Element öffnet rechts seinen Bereich: Vorschau, Sichtbar, Größe, Position (Anker und Versatz), Aussehen, Element-Einstellungen und Infos.

## Der HUD-Editor

| Aktion | Wirkung |
| --- | --- |
| Ziehen | Verschiebt das Element. Es richtet sich an anderen Elementen und der Bildschirmmitte aus (Hilfslinien), sonst rastet es am Raster ein. |
| Alt beim Ziehen | Frei platzieren, ohne Raster und ohne Ausrichten. |
| Klick | Wählt das Element aus. |
| Pfeiltasten | Verschieben das ausgewählte Element um 1 Pixel. |
| Umschalt + Pfeiltasten | Verschieben das ausgewählte Element zur nächsten Rasterlinie. |
| Mausrad | Ändert die Größe. |
| Rechtsklick | Zeigt oder versteckt das Element. |
| R | Setzt das Element unter der Maus zurück, sonst das ausgewählte. |
| G | Schaltet das Einrasten am Raster ein oder aus. |

Rastergröße und Einrasten lassen sich auch in der Übersicht der HUD-Seite einstellen.

## HudRegistry

| Methode | Bedeutung |
| --- | --- |
| `register(element)` | Meldet ein Element an. Ersetzt eines mit derselben ID. |
| `unregister(id)` | Entfernt ein Element. |
| `text(id, title, line)` | Meldet ein einzeiliges Text-Element an. |
| `lines(id, title, lines)` | Meldet ein mehrzeiliges Text-Element an. |
| `all()` | Alle angemeldeten Elemente. |
| `options(id)` | Die Werte des Spielers für die eigenen Einstellungen eines Elements. |
| `isEnabled(id)`, `setEnabled(id, on)` | Ob der Spieler das Element eingeschaltet hat. |
| `openEditor()` | Öffnet den HUD-Editor. |
