# Live-Engine

Utilys Mod Manager schaltet viele Mods im laufenden Spiel ein und aus und nimmt neue ohne Neustart dazu. Diese Seite erklärt, was live geht, was einen Neustart braucht und warum, damit deine Mod live-freundlich bleibt.

## Eine Mod ausschalten

- Jede Methode der Mod beginnt mit einer Sperre; ausgeschaltet gibt sie sofort den Standardwert ihres Typs zurück. Methoden, die die Mod mit Mixins in Spielklassen eingefügt hat, sind ebenfalls gesperrt, sodass sich das Spiel verhält wie ohne sie.
- Die Listener der Mod werden aus jedem Fabric-API-Ereignis genommen (ein Listener, der gefragt wird „darf das passieren?“, würde sonst false antworten und das Spiel blockieren); eingeschaltet kommen sie zurück.
- Alles andere, was die Mod aufruft, auch Registrierungen über die Utily API, trifft auf die Sperre.

## Eine Mod dazunehmen

Utily legt die Jar auf den Klassenpfad des Spiels, meldet sie bei Fabric Loader an und startet ihre Entrypoints. Seit 1.0.0 geht das auch für Mods mit Mixins:

- Eine zweite Mixin-Instanz, die nur die Mixin-Konfigurationen der neuen Mod kennt, macht aus jeder Zielklasse „Klasse plus Mixins“.
- Bereits geladene Klassen bekommen die Änderung über eine Neudefinition. Neue Methoden kommen in eine versteckte Seitenklasse neben der Spielklasse und werden von dort aufgerufen; neue Felder geladener Klassen liegen in einem Begleitspeicher je Objekt (statische in der Seitenklasse). MixinExtras und Lambdas funktionieren.
- Entweder werden alle geladenen Ziele geändert oder keines: Geht eines nicht, ändert sich nichts, und die Mod wartet auf einen Neustart.
- Noch nicht geladene Klassen bekommen die Mixins beim Laden.

## Was einen Neustart braucht

| Angezeigter Grund | Warum |
| --- | --- |
| Teil von Minecraft, Fabric oder Utily | System-Mods werden nie geschaltet. |
| Fügt Blöcke, Items oder Welten hinzu | Registries sind eingefroren, sobald das Spiel läuft. |
| Startet vor dem Spiel | `preLaunch`-Entrypoints sind schon gelaufen. |
| Ersetzt Spielcode ganz (`@Overwrite`) | Eine überschriebene Methode lässt sich im Lauf nicht zurückgeben. |
| Leitet Spielcode um (`@Redirect`) | Dasselbe für umgeleitete Aufrufe. |
| Nutzt einen Injector, den Utily nicht live abschalten kann | Manche Injectors anderer Bibliotheken. |
| Ändert Zugriffsregeln im Spiel | Access Widener wirken nur beim Start. |
| Fügt eigene Tasten hinzu | Fabric nimmt neue Tastenbelegungen nur an, bevor die Spieloptionen bestehen. |
| Ihre Mixins lassen sich im laufenden Spiel nicht einsetzen | Eine geladene Klasse würde ihre Form auf eine Weise ändern, die die JVM ablehnt: andere Oberklasse oder Interfaces, entfernte Felder oder Methoden, ein neuer Konstruktor, geänderte Modifier, eine neue abstrakte oder synchronisierte Methode oder eine Methode, die eine der Oberklasse überschreibt. |
| Braucht, bündelt oder verträgt sich nicht mit einer anderen Mod | Abhängigkeiten müssen zuerst laufen; unverträgliche Mods bleiben getrennt. |

Der Grund steht im Mod Manager neben der Mod.

## Deine Mod live-freundlich halten

- Höre über Fabric-API-Ereignisse auf das Spiel, damit Utily deine Listener heraus- und wieder hineinnehmen kann.
- Lass keine Threads oder Timer laufen, die du nie stoppst; Aufrufe in deine ausgeschaltete Mod fängt die Sperre ab, aber dein Thread lebt weiter.
- Nimm `@Inject`, `@ModifyArg` und ähnliche Injectors statt `@Overwrite` und `@Redirect`.
- Füge Spielklassen per Mixin keine Interfaces oder Konstruktoren hinzu, wenn deine Mod live dazukommen soll.
- Inhalte (Blöcke, Items, Dimensionen) brauchen immer einen Neustart.

Ist Hotwire installiert und als Mod Manager gewählt, bleibt Utilys Engine aus.
