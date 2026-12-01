# Utily Sandbox

Diese Seite ist die Sandbox-Anleitung, die Utily im Menü zeigt und in den Sandbox-Ordner legt. Für Mods ist vor allem „Werte und Ereignisse anderer Mods“ wichtig (`UtilyApi.get().sandbox()`, Revision 6). Für alle gilt: Pakete lesen nur, was der Spieler sieht, und ein Server kann die Sandbox abschalten.

Baue eigene HUD-Elemente, Tracker und kleine Logik aus JSON-Dateien. Jeder Ordner im Sandbox-Ordner ist ein **Paket**. Utily lädt es, sobald die Sandbox eingeschaltet ist, und lädt es von selbst neu, wenn sich eine Datei ändert.

Pakete **lesen** nur, was du selbst siehst: deinen eigenen Spieler, die Welt an deinem Standort, das, was unter deinem Fadenkreuz ist, und die Texte, die dir der Server zeigt (Chat, Titel, Seitenleiste, Tabliste, Bossbars). Sie können nichts an den Server senden, keine Tasten für dich drücken, keine Dateien lesen oder schreiben und nicht ins Internet. Positionen anderer Spieler oder Verborgenes sind nicht lesbar, ein Paket kann also nicht durch Wände sehen.

## Ein Paket

```text
sandbox/
  mein-paket/
    pack.json         Name, Beschreibung, Version, Autor, Links
    variables.json    Werte, die sich das Paket merkt
    settings.json     Optionen, die du auf der Sandbox-Seite änderst
    counters.json     Mengen über die Zeit („Diamanten in der letzten Stunde“)
    logs.json         Tabellen, als CSV exportierbar
    hud/*.json        HUD-Elemente
    rules/*.json      was wann passiert
    buttons.json      Buttons auf der Sandbox-Seite
    page.json         Bausteine auf der Seite des Pakets
```

Nur `pack.json` ist Pflicht. Ordner, die mit `.` oder `_` beginnen, werden übersprungen. **Beispiel anlegen** auf der Sandbox-Seite zeigt jede Art von Datei.

**Hilfe im Editor:** Öffne den Sandbox-Ordner in VS Code. Utily legt dort JSON-Schemas in `.schema/` und eine `.vscode/settings.json` ab, damit VS Code Felder vorschlägt und Fehler markiert.

## pack.json

```json
{
  "sandbox": 1,
  "name": "Mein Paket",
  "description": "Was es macht",
  "version": "1.0",
  "author": "Du",
  "links": { "netzwerk": ["play.example.net", "*.example.net"] }
}
```

`links` benennt Gruppen von Servern für den Bereich `linked:`.

## Variablen und Speicherbereiche

```json
{
  "kills": { "default": 0, "scope": "server" },
  "shown": true
}
```

Ein einfacher Wert bedeutet Bereich `server`. Der Typ des Startwerts (Zahl, Text, true/false) bleibt der Typ der Variable. Formeln lesen sie als `vars.kills`.

| Bereich | Gespeichert |
|---|---|
| `global` | ein Wert überall |
| `server` | pro Serveradresse; alle Einzelspielerwelten teilen sich einen |
| `world` | pro Einzelspielerwelt; auf Servern pro Adresse |
| `session` | bis du die Welt verlässt; nicht gespeichert |
| `linked:<name>` | geteilt von den Servern, die unter diesem Namen in `links` stehen |

Mit `+account` wird ein Wert zusätzlich pro Minecraft-Konto gespeichert, z. B. `server+account`.

### Ebenen: welche Spiel-Instanzen einen Wert teilen

`level` legt fest, ob andere Spiel-Instanzen auf diesem Rechner denselben Wert sehen. Das gilt für Variablen, Zähler und Logs und kommt zum Speicherbereich dazu:

```json
{ "diamonds": { "default": 0, "scope": "global", "level": "sync" } }
```

| Ebene | Geteilt mit |
|---|---|
| `single` | nur dieser Spiel-Instanz (Standard) |
| `sync` | den Instanzen im selben Sync-Profil (**Einstellungen → Speicher & Sync**), auch während beide laufen |
| `global` | allen Spiel-Instanzen auf diesem Rechner |

Mit `sync` und ohne Profil bleibt der Wert in dieser Instanz, bis sie einem beitritt. Mehrere Instanzen dürfen gleichzeitig in denselben Zähler zählen; die Summen stimmen. Ändern zwei Instanzen eine Variable gleichzeitig, gilt die letzte Änderung. `session`-Werte werden nie gespeichert und haben deshalb keine Ebene. Einstellungen nutzen `sync`, wenn sie nichts anderes angeben.

## Einstellungen

```json
[
  { "id": "warnAt", "type": "slider", "name": "Warnen unter", "min": 1, "max": 20, "step": 1, "default": 6 },
  { "id": "sound", "type": "toggle", "name": "Ton abspielen", "default": true },
  { "id": "mode", "type": "choice", "name": "Modus", "options": ["kurz", "lang"] }
]
```

Typen: `toggle`, `slider`, `number`, `text`, `choice`. Sie erscheinen unter **Details** auf der Sandbox-Seite; Formeln lesen sie als `settings.warnAt`. `"level": "single"` behält eine Einstellung nur in dieser Spiel-Instanz (siehe Ebenen oben).

## HUD-Elemente

```json
{
  "name": "Info",
  "anchor": "top_left", "x": 4, "y": 40,
  "visible": "vars.shown",
  "lines": [
    "XYZ {player.blockX} {player.blockY} {player.blockZ}",
    { "text": "Leben {player.health|0}", "color": "player.health < 6 ? 'bad' : 'text'" },
    { "text": "Biom {world.biome}", "visible": "settings.showBiome" }
  ]
}
```

Zeilen sind Text mit Formeln in geschweiften Klammern. Nach einem `|` steht, wie ein Wert angezeigt wird: `0`, `0.0`, `0.00` (Nachkommastellen; `0,00` mit Komma), `time` (Sekunden als 1:05), `upper`, `lower`. Eine Zeile mit `visible` erscheint nur, solange diese Formel wahr ist. Mit `"label": "Geld"` lautet die Zeile „Geld: Wert“: die Beschriftung in der Textfarbe, der Wert in der Akzentfarbe des Themas. Ohne Farbangabe nehmen Zeilen die Textfarbe des Themas oder die, die der Spieler auf der HUD-Seite gewählt hat; `color` nimmt eine Themenrolle (`text`, `muted`, `accent`, `good`, `warn`, `bad`, `info`) oder `#RRGGBB`. `{{` und `}}` schreiben eine Klammer. Verschieben, ausblenden und gestalten geht auf der HUD-Seite wie bei jedem anderen Element.

Zeilen und Beschriftungen dürfen Auszeichnung wie bei MiniMessage nutzen: `"<second>Geld:</second> <b><gold>{vars.money}</gold></b>"`. Stile: `<b>`, `<i>`, `<u>`, `<s>`. Farben: `<main>`, `<second>`, `<accent>`, `<muted>`, `<good>`, `<warn>`, `<bad>`, `<info>`, feste wie `<#FF8800>` und die eigenen Farb-Tags des Themes wie `<gold>` (Themes legen sie im Theme-Editor unter „HUD-Farb-Tags“ an; fehlt dem aktiven Theme ein Tag, gilt die Hauptfarbe). `</gold>` schließt einen Tag, `</>` den letzten, `<reset>` alle. In JSON schreibt `\\<` (im Text `\<`) ein `<`, das kein Tag ist; so etwas wie `< 5` oder `<3` bleibt ohnehin Text. Werte aus Formeln werden genau so gezeigt, wie sie sind, sie können keine Tags einfügen. `color` nimmt auch den Namen eines Theme-Tags.

`"colors": { "main": "text", "second": "muted", "accent": "gold", "bold": false }` gibt dem Element eigene Vorgabe-Farben (jeweils eine Themenrolle, ein Theme-Tag oder `#RRGGBB`); der Spieler kann sie auf der HUD-Seite ändern.

Bei offenen Menüs gilt die Wahl des Spielers auf der HUD-Seite; `"show": { "chat": true, "inventory": true, "other": false }` setzt die eigene Vorgabe des Elements (über Inventaren wird es über dem Menü gezeichnet). Der Spieler kann es je Element trotzdem ändern.

### Bausteine

Statt `lines` (oder danach) kann ein Element aus `"blocks"` bestehen:

```json
{
  "name": "Spitzhacke",
  "blocks": [
    { "row": [
      { "item": "{player.hand.id}" },
      { "column": [
        { "text": "<b>{player.hand.name}</b>" },
        { "bar": "durability('hand')", "color": "durability('hand') < 0.1 ? 'bad' : 'good'", "width": 70 }
      ] }
    ], "visible": "player.hand.maxDamage > 0" },
    { "divider": true },
    { "grid": "#c:ores", "source": "inventory", "max": 9, "columns": 9 }
  ]
}
```

Bausteine: `text` (Formeln und Auszeichnung, optional `color`), `item` (eine Item-ID, `size`), `icon` (mit `kind`: `item`, `block`, `effect`, `entity` oder `custom` für ein Server-Item über seinen Index-Schlüssel), `bar` (eine Formel mit 0–1, `color`, `label`, `width`, `height`), `grid` (Items aus `source`: `inventory`, `hotbar`, `armor`, `offhand`, `hand`, `container`, `last`, `all`; `max`, `columns`, `size`, `counts`), `row` und `column` (Listen von Bausteinen, `gap`, Spalten auch `align`), `divider` und `space`. Jeder Baustein kann `visible` haben. Ein Raster ohne passende Items nimmt keinen Platz ein.

Item-Abfragen (in `grid` und den Funktionen unten): `diamond` oder `minecraft:diamond` (ID), `#c:ores` (Item-Tag), `key:minecraft:paper#3f2a91c0` (Item eines Servers, Schlüssel von der Index-Seite), `name:münze` oder `name:/Münze \\d+/` (Name), `ench:fortune`, `*` (alles); mehrere mit `|`.

Funktionen: `inv('#c:ores')` (wie viele der Spieler dabei hat), `has('diamond_pickaxe')`, `container('emerald')` (im offenen Menü), `durability('hand')` (0–1; auch `offhand`, `head`, `chest`, `legs`, `feet`). Werte: `player.armor.head.id` (und `.name`, `.damage`, `.maxDamage`, ebenso `chest`, `legs`, `feet`), `inventory.free`, `container.open`, `container.title`, `container.type`, `container.last.title`, `container.last.id`. `inv('#c:ores', 'last')` zählt im zuletzt geöffneten Container (Quellen wie bei Rastern). Packs lesen nur: Nichts kann Items anklicken oder verschieben.


### Inventar-Elemente und Befehlsknöpfe

Mit `"menu"` erscheint ein Element nur, während ein Menü mit Slots offen ist, direkt daneben: `"own"` (das eigene Inventar), `"containers"` (Kisten, Öfen, Server-Menüs …), `"all"` oder `{ "scope": "containers", "title": "Shop" }` für Menüs, deren Titel einen Text enthält. `anchor` wählt die Seite (links oder rechts vom Menü, darüber oder darunter bei der mittleren Spalte), `x` und `y` den Abstand. Der Spieler verschiebt es im Inventar (Stift unten links) und kann die Menüs ändern.

`"command"` macht daraus einen Knopf: Ein Klick führt den Befehl aus, sonst nichts (keine Slot-Klicks, keine Chat-Nachrichten). Ohne `/` schreiben, Formeln in geschweiften Klammern gehen: `"command": "sell {player.hand.id}"`. Vor dem ersten Ausführen fragt Utily mit dem vollständigen Befehl nach (gemerkt je Pack und Befehl; ein geänderter Befehl fragt erneut). Der Tooltip zeigt ihn immer, höchstens ein Befehl pro Sekunde läuft, und schaltet ein Server die Sandbox ab, sind die Knöpfe weg. Der Spieler darf einen eigenen Befehl eintragen; der läuft dann ohne Nachfrage.

```json
{
  "name": "Kontostand",
  "menu": "own", "anchor": "top_left",
  "command": "balance",
  "blocks": [ { "row": [ { "item": "minecraft:gold_nugget" }, { "text": "<gold>Kontostand</gold>" } ] } ]
}
```

## Formeln

- Zahlen `3.5`, Texte `'so'` oder `"so"`, `true`, `false`
- `+ - * / %` (`+` verbindet Texte), `== != < <= > >=`, `&& || !`, `a ? b : c`
- Werte: `player.health`, `world.biome`, `vars.x`, `settings.y`, `event.text` …

Die Liste **Werte** auf der Sandbox-Seite zeigt jeden Wert mit seinem aktuellen Stand.

Funktionen:

| Funktion | Ergebnis |
|---|---|
| `min(a, b, …)`, `max(…)`, `abs(x)`, `round(x, stellen)`, `floor(x)`, `ceil(x)`, `clamp(x, min, max)` | Zahlen |
| `str(x)`, `num(x)`, `len(t)`, `lower(t)`, `upper(t)`, `replace(t, von, zu)` | Umwandlungen |
| `contains(t, teil)`, `startsWith(t, p)`, `endsWith(t, p)` | true/false |
| `time(sekunden)` | „1:05“ |
| `clock()` | die Uhrzeit, „14:30“ |
| `inv('diamond')`, `inv('diamond', 'last')` | wie viele du dabeihast (oder: in einer Quelle, siehe Raster) |
| `effect('speed')`, `effectTime('speed')` | Effektstufe, Sekunden übrig |
| `match(text, 'muster')` | erste Gruppe (oder der ganze Treffer), sonst leer |
| `matches(text, 'muster')` | true/false |
| `sidebar('Coins: (\d+)')` | aus der ersten passenden Zeile der Seitenleiste |
| `tab('muster')` | aus der Tabliste (Kopf, Spieler, Fuß) |
| `bossbar('muster')`, `bossbarProgress('muster')` | Name der Bossbar, Fortschritt 0–1 (-1 wenn keine) |
| `count('name')`, `count('name', '1h')` | Summe eines Zählers (alles Gespeicherte oder die letzte Stunde) |
| `rate('name', '10m')` | pro Stunde, aus den letzten 10 Minuten |
| `logSize('name')` | Zeilen in einem Log |

Muster sind reguläre Ausdrücke (Java). In JSON wird ein Backslash doppelt geschrieben: `"sidebar('Coins: (\\d+)')"`.

## Regeln

```json
{
  "when": { "every": "1s" },
  "if": "player.health < settings.warnAt && !vars.warned",
  "cooldown": "10s",
  "do": [
    { "set": "warned", "to": "true" },
    { "toast": "Wenig Leben", "text": "Noch {player.health|0}", "kind": "warning" }
  ]
}
```

Eine Datei enthält eine Regel oder eine Liste. `if` und `cooldown` sind optional.

**when:**

| | Läuft | event.* |
|---|---|---|
| `"every": "500ms"` | regelmäßig (mindestens ein Tick) | |
| `"key": "G"` | Taste gedrückt, kein Bildschirm offen (`"f6"`, `"mouse4"`); steht auf der Seite Tasten unter Utily Sandbox mit dem `"name"` der Regel, dort lässt sich eine andere Taste wählen | `key` |
| `"change": "kills"` | eine Variable hat sich geändert | `var`, `value`, `old` |
| `"load": true` | das Paket wurde geladen | |
| `"join": true`, `"leave": true` | du hast eine Welt oder einen Server betreten oder verlassen | |
| `"chat": "muster"` | eine Chatzeile passt | `text`, `sender`, `kind` (player/system), `match`, `g1`…`g9` |
| `"actionbar"`, `"title"`, `"subtitle"`, `"bossbar"` | dieser Text passt | `text`, `match`, `g1`…`g9` |
| `"item": "muster"` | ein Item in einem offenen Menü (Job-Menü eines Servers, Shop) ist neu oder anders: beim Öffnen, beim Umblättern | `text` (Name und Beschreibung, je eine Zeile), `name`, `lore`, `item`, `count`, `slot`, `menu` (sein Titel), `match`, `g1`…`g9` |
| `"break": ["diamond_ore"]` | du hast einen Block abgebaut | `block`, `name`, `x`, `y`, `z` |
| `"place": "*"` | du hast einen Block gesetzt | `block`, `name`, `x`, `y`, `z` |
| `"pickup": ["diamond", "#c:ores"]` | du hast Items vom Boden aufgehoben | `item`, `key`, `name`, `count`, `delta` |
| `"drop": "*"` | du hast Items weggeworfen (Q oder aus einem Menü) | `item`, `key`, `name`, `count`, `delta` |
| `"craft": "*"` | du hast Items aus einem Ergebnis-Slot genommen (Werkbank, Ofen, Schmiedetisch, Steinsäge …) | `item`, `key`, `name`, `count` |
| `"container": ["diamond"]` | du hast Items aus einem Container genommen oder eingelagert (Kiste, Ofen, Server-Menü …; gezählt beim Schließen) | `item`, `key`, `name`, `count`, `delta`, `action` (taken/put), `taken`, `put`, `container`, `x`, `y`, `z` |
| `"inventory": "*"`, `"reason": "use"` | jede Änderung deiner Items (mit `reason`: nur diese) | `item`, `key`, `name`, `count`, `delta` (+ bekommen, − verloren), `reason` |
| `"durability": { "slot": "hand", "below": 0.1 }` | die Haltbarkeit eines Slots fällt unter den Anteil (einmal je Item) | `slot`, `item`, `name`, `durability`, `damage`, `maxDamage`, `left` |
| `"addon": "mymod:boss_killed"` | ein anderer Mod hat dieses Ereignis gemeldet | was der Mod mitgibt |

`true` oder `"*"` steht für jeden Text bzw. jede ID. In `item`-Mustern hört `.` am Zeilenende auf; `[\s\S]*?` geht in die nächsten Zeilen, in JSON z. B. `"^(.+)\\n[\\s\\S]*?Level (\\d+)"`. `menu.title` ist der Titel des offenen Menüs, für `"if": "menu.title == 'Berufe'"`.

**Item-Auslöser** (`pickup`, `drop`, `craft`, `container`, `inventory`) nehmen Item-Abfragen wie Raster (`"diamond"`, `"#c:ores"`, `"name:münze"` …, eine Liste oder `"*"`). Die Gründe in `event.reason`: `pickup`, `drop`, `craft` (aus einem Ergebnis-Slot; was dafür verbraucht wurde, ist `craft` mit negativem `delta`), `container`, `break` (Werkzeug oder Rüstung kaputt), `use` (gegessen, gesetzt, geworfen, verschossen …), `other` (Befehle, Handel, Kreativ-Inventar …). Änderungen in einem offenen Menü zählen beim Schließen; Items umräumen ist keine Änderung. `pickup` mit `count('diamonds', '1h')` ergibt Diamanten pro Stunde.

**do:**

| Aktion | Macht |
|---|---|
| `{ "set": "x", "to": "formel" }` | setzt eine Variable |
| `{ "add": "x", "value": "formel" }` | zählt dazu (Standard 1) |
| `{ "toggle": "x" }`, `{ "reset": "x" }` | dreht true/false um, zurück auf den Startwert |
| `{ "toast": "Titel", "text": "…", "kind": "success" }` | eine Benachrichtigung (info, success, warning, error) |
| `{ "sound": "block.note_block.bell", "volume": 1, "pitch": 1 }` | ein Ton, den nur du hörst |
| `{ "actionbar": "Text" }` | Text über deiner Hotbar |
| `{ "count": "name", "value": "event.count" }` | zählt einen Zähler hoch (Standard 1) |
| `{ "log": "name" }` | schreibt eine Zeile in ein Log |
| `{ "clear": "name" }` | leert einen Zähler oder ein Log |
| `{ "if": "formel", "do": […], "else": […] }` | nur manche Aktionen |

## Buttons

`buttons.json` legt Buttons unter dem Paket auf der Sandbox-Seite an:

```json
[
  { "id": "pause", "label": "{vars.paused ? 'Fortsetzen' : 'Pausieren'}", "do": { "toggle": "paused" } },
  { "id": "reset", "label": "Zurücksetzen", "style": "danger", "confirm": "Geld und Zeit auf 0 setzen?",
    "do": [ { "set": "money", "to": "0" }, { "set": "seconds", "to": "0" } ] }
]
```

`label` kann sich mit den Werten ändern, `confirm` fragt vorher nach, `style` ist `primary`, `secondary` oder `danger`, `description` erscheint, wenn die Maus darüber ist. Die Aktionen sind dieselben wie in Regeln; `event.button` ist die id des Buttons.

## Zähler

```json
{ "diamonds": { "scope": "server", "keep": "24h" } }
```

`{ "count": "diamonds", "value": "event.count" }` zählt, `count('diamonds', '1h')` und `rate('diamonds', '10m')` lesen. Behalten werden kann von 1 Minute bis 90 Tage. `level` wie bei Variablen.

## Logs

```json
{
  "trades": {
    "scope": "server", "max": 500,
    "columns": { "Item": "event.name", "Anzahl": "event.count" }
  }
}
```

Jedes `{ "log": "trades" }` schreibt eine Zeile mit der Uhrzeit. **Details → anzeigen** auf der Sandbox-Seite zeigt die Tabelle; **Als CSV exportieren** speichert sie in `config/utily/sandbox-export/`. Behalten werden nur die neuesten `max` Zeilen; `level` wie bei Variablen. Eine Spalte `{ "item": "event.item" }` ist ein Item: Die Tabelle zeigt Bild und Namen, die CSV die ID.

## Die Seite des Pakets

`page.json` zeigt Bausteine auf der Seite des Pakets im Utily-Menü (Sandbox → das Paket → Details), dieselben Bausteine wie in HUD-Elementen:

```json
{
  "title": "Letzte Kiste",
  "blocks": [
    { "text": "<b>{container.last.title}</b>", "visible": "container.last.id != ''" },
    { "grid": "*", "source": "last", "columns": 9, "max": 54 },
    { "divider": true },
    { "grid": "#c:ores", "source": "inventory", "columns": 9 }
  ]
}
```

Die Raster-Quelle `last` ist der Container, den du in dieser Welt zuletzt geöffnet hast (so, wie er beim Schließen war); `inv('diamond', 'last')` zählt darin. Utily merkt sich Container außerdem je Server und Position (Einstellungen → Inventar, standardmäßig an, nur auf diesem Rechner).

## Teilen

- **Als ZIP exportieren** unter einem Paket schreibt es nach `config/utily/sandbox-export/` (nur die Dateien des Pakets, keine gespeicherten Werte).
- Um ein Paket hinzuzufügen, das du bekommen hast: Lege die `.zip` in den Sandbox-Ordner und drücke **ZIP-Dateien importieren**. Übernommen werden nur `.json`-, `.md`- und `.txt`-Dateien und nichts außerhalb des neuen Paketordners; importierte ZIPs wandern nach `.imported/`.
- **Ressourcenpakete** können ebenfalls Pakete mitbringen: `assets/<namespace>/utily_sandbox/<paket>/pack.json` usw. Sie erscheinen, wenn das Ressourcenpaket aktiv ist, und starten **aus**; einschalten kannst du sie auf der Sandbox-Seite.

## Werte und Ereignisse anderer Mods

Mods können über die Utily-API Werte (`addon.<modid>.<name>`, stehen unter **Werte**) und Ereignisse (`"when": { "addon": "modid:name" }`) beisteuern:

```java
var sandbox = UtilyApi.get().sandbox();
sandbox.value("mymod:coins", "Coins auf deinem Konto", () -> myCoins);
sandbox.post("mymod:boss_killed", Map.of("boss", "Wither", "seconds", 93));
```

Für sie gilt dieselbe Regel: nur, was der Spieler ohnehin sehen kann.

## Für Server

Ein Server kann die Sandbox für seine Spieler abschalten, solange sie verbunden sind:

- `off` (oder `off:Grund`) auf dem Plugin-Kanal `utily:sandbox` senden (ein String im üblichen UTF-Format von Minecraft); `on` erlaubt sie wieder, oder
- den unsichtbaren Text `utilyoff` mit einem Paragrafenzeichen (U+00A7) vor jedem Buchstaben (in Plugin-Einstellungen meist `&u&t&i&l&y&o&f&f`) in den Text der Serverliste (MOTD), eine Servernachricht oder die Tabliste setzen.

Dann liest kein Paket mehr etwas, und keine Regel und kein HUD-Element läuft, bis der Spieler die Verbindung trennt. Die Sandbox-Seite zeigt das an.

## Wenn etwas nicht stimmt

- Probleme beim Laden stehen unter dem Paket auf der Sandbox-Seite (Datei und Grund).
- Eine Regel, die fehlschlägt oder in einem Tick zu viel rechnet, pausiert ihr Paket; **Weiter ausführen** startet es, wenn du es behoben hast.
- Eine HUD-Zeile, die nicht berechnet werden kann, zeigt stattdessen den Fehler.
- Gespeicherte Werte liegen in `config/utily/sandbox-data/<paket>.db` (Werte mit `"level": "sync"` oder `"global"` im gemeinsamen Ordner von Utily; ohne SQLite in `<paket>.json`); **Daten zurücksetzen** leert sie.
