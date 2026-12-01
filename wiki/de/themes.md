# Themes

Seit Revision 4 kommen alle Farben, Abstände, die Eckenform, der Textschatten und die Schrift von Utilys Oberfläche aus einem Theme. Der Spieler wählt ein Theme in Utilys Einstellungen (Einstellungen, Aussehen, Themes und Texte), kann dem HUD ein eigenes Theme geben, eigene Themes erstellen und jeden Text des Spiels ändern. Mods können Themes hinzufügen und die Werte des Themes lesen.

## Was ein Theme ist

Ein Theme ist eine Menge von Tokens. Jedes Token hat eine ID, eine Art und eine Gruppe:

| Art | Beispiel-Tokens |
| --- | --- |
| `COLOR` | `bg`, `panel`, `text`, `text.muted`, `focus`, `button.primary.normal.face`, `hud.panel`, `hud.accent` |
| `NUMBER` | `gap`, `pad` |
| `FLAG` | `rounded`, `text.shadow` |
| `CHOICE` | `font` (`utily` oder `vanilla`) |

Gruppen: `surface`, `text`, `controls`, `buttons`, `tags`, `hud`, `style`. `api.themes().tokens()` listet jedes Token mit seinem Standardwert.

Ein Theme speichert nur die Tokens, die es ändert; alle anderen kommen von seinem Basis-Theme (`base`) und zuletzt von Ore. Utily bringt Ore (`utily:ore`), Dark / OLED (`utily:dark`), Light (`utily:light`), Hoher Kontrast (`utily:contrast`) und Classic (`utily:classic`, Minecraft-Schrift mit Schatten) mit.

## Werte lesen

Zeichne mit dem Theme statt mit festen Farben. Widgets, `HudKit` und `HudBox` tun das bereits. Für eigenes Zeichnen:

```java
ThemeRegistry themes = UtilyApi.get().themes();
int panel = themes.color("panel");
int accent = themes.hudColor("hud.accent");   // das Theme des HUD, das vom Menü abweichen kann
boolean rounded = themes.flag("rounded");
```

`themes.onChange(theme -> ...)` meldet, wenn der Spieler das Theme wechselt oder seines ändert; der Aufruf gibt ein `Runnable` zurück, das den Listener entfernt. Lies Werte beim Zeichnen, statt sie zwischenzuspeichern, dann veraltet nichts.

## HUD-Farb-Tags

Seit Revision 9 kann ein Theme zusätzliche Farben für das HUD benennen, etwa `gold`, `silver` oder `rare` (Ore bringt einige mit). Spieler bearbeiten sie im Theme-Editor unter „HUD-Farb-Tags“. HUD-Elemente nutzen sie als Farben (`HudKit.color("gold")`) und in der Auszeichnung (`<gold>`), Sandbox-Pakete ebenso. `ThemeRegistry.hudTags()` liefert die Tags des HUD-Themes als Name → ARGB, `hudTag(name, fallback)` einen davon; in einem Theme sind es Farb-Tokens namens `hud.tag.<name>` (`ThemeRegistry.HUD_TAG`).

## Ein Theme hinzufügen

```java
Theme t = Theme.create("mymod:forest", "Wald")
        .author("Meine Mod")
        .description("Grün und ruhig.")
        .base(Theme.DEFAULT_ID)
        .color("bg", 0xFF0F1A12)
        .color("panel", 0xFF1B2B1F)
        .color("hud.accent", 0xFF7BD88F)
        .flag("rounded", true);
UtilyApi.get().themes().register(t);
```

Theme-IDs nutzen deine Mod-ID; `utily:` und `custom:` sind reserviert. `unregister(id)` entfernt das Theme wieder. `set(id)` und `setHud(id)` wechseln das Menü- oder HUD-Theme (nur tun, wenn der Spieler es will).

## Eigene Tokens

Eine Mod kann Tokens für ihre eigene Oberfläche hinzufügen, damit Spieler sie ebenfalls anpassen können: `registerToken(ThemeToken.color("mymod:card", "surface", 0xFF202020).withLabel("Meine Karte"))`. Das Token erscheint im Theme-Editor; gelesen wird es mit `themes.color("mymod:card")`.

## Import und Export

`toJson(theme)` und `fromJson(json)` wandeln ein Theme in dieses Format und zurück:

```json
{
  "utily_theme": 1,
  "id": "custom:forest",
  "name": "Wald",
  "author": "Alex",
  "base": "utily:dark",
  "values": {
    "bg": "#FF0F1A12",
    "rounded": true
  }
}
```

Die eigenen Themes des Spielers liegen als Dateien in `config/utily/themes/`. Farben sind `#AARRGGBB` oder `#RRGGBB`.

## Texte

Der Spieler kann jeden Text des Spiels ändern, auch die von Utily, Minecraft und anderen Mods, je Sprache. Die Änderungen liegen in `config/utily/texts.json` und gelten überall, wo das Spiel einen Übersetzungsschlüssel nachschlägt. Mods müssen nichts tun; nutze Übersetzungsschlüssel für deine Texte, dann können Spieler sie anpassen.
