# FAQ

## Braucht meine Mod Utily zum Laufen?

Nein, solange du Utily-Klassen nur aus deiner `utily`-Einstiegsklasse heraus nutzt. Trage Utily in der `fabric.mod.json` unter `suggests` ein. Siehe [Erste Schritte](getting-started.md).

## Wann wird mein Plugin aufgerufen?

Einmal, auf dem Client, nachdem das Spiel fertig geladen hat. Übersetzungen sind dann verfügbar.

## Wo werden die HUD-Einstellungen des Spielers gespeichert?

In Utilys Einstellungs-Datenbank (`config/utily/utily.db` oder im Sync-Profil des Spielers), ein Eintrag je Element-ID; ohne SQLite in `config/utily.json` unter `hud`. Dort stehen Position, Größe, Sichtbarkeit, Aussehen und die Werte deiner Element-Einstellungen. Du musst selbst nichts speichern. Siehe [Speicher & Sync](storage.md).

## Warum wird mein HUD-Element nicht angezeigt?

Prüfe diese Punkte:

- Der Spieler hat es vielleicht ausgeschaltet. `enabledByDefault()` bestimmt den ersten Zustand.
- `hasContent()` gibt `false` zurück, oder ein `text(...)`-Supplier liefert einen leeren Text.
- `render` hat eine Exception geworfen. Utily schaltet das Element dann aus und schreibt den Fehler ins Log.
- HUD-Elemente werden nur gezeichnet, solange eine Welt offen ist.
- Ein Menü ist offen, und der Spieler (oder dein `visibility()`) blendet das Element dort aus.
- Es ist ein Inventar-Element (`menu()`): Die erscheinen nur neben einem offenen Menü mit Slots.

## Warum steht mein Element unter „Externe Elemente"?

Jedes Element, dessen ID nicht mit `utily:` beginnt, gehört zu einer anderen Mod. Utily führt diese getrennt von seinen eigenen Elementen. Ist deine Mod ein Addon, tragen ihre Elemente dort die Addon-Markierungen.

## Wie wird meine Mod ein offizielles Addon?

Offizielle Addons sind Utilys eigene optionale Teile. Ihre Mod-ID beginnt mit `utily-`. Andere Mods werden immer als externe Addons gezeigt, auch mit `"addon": "internal"`. Siehe [Addons](addons.md).

## Kann ich Übersetzungsschlüssel nutzen?

Ja, für den Titel von `text(...)`- und `lines(...)`-Elementen und für Beschriftungen, Beschreibungen und Auswahlwerte in `HudSettings`. Titel deiner eigenen `HudElement`- und `UtilyPage`-Klassen werden so gezeigt, wie du sie zurückgibst; übersetze sie selbst.

## Welche Minecraft-Versionen werden unterstützt?

Utily läuft auf Minecraft 1.21.11, 26.1.2, 26.2 und 26.3, mit Fabric Loader 0.17.0 oder neuer. Die API ist auf allen gleich. Baue gegen das Utily-Jar der Version, die du unterstützt.

## Kann meine Mod Items lesen oder verschieben?

Lesen: ja, über die [Inventar-API](inventory-api.md) (das eigene Inventar des Spielers, das offene Menü, Container, die er geöffnet hat). Verschieben: nein. Nichts in Utilys API klickt Slots an oder verschiebt Items.

## Lässt sich meine Mod ohne Neustart ein- und ausschalten?

Oft ja. Siehe [Live-Engine](live-engine.md): was einen Neustart braucht und wie du das vermeidest.

## Darf ich eine Mod veröffentlichen oder verkaufen, die Utilys API nutzt?

Ja. Utily steht unter PolyForm Strict 1.0.0 mit einer zusätzlichen Erlaubnis für Mods, die seine API nutzen: Du darfst sie veröffentlichen, kostenlos oder kommerziell (Kosmetik zum Kaufen, eigene Werbung). Die Bedingungen: Deine Mod enthält Utily nicht und keinen Teil davon (das Jar, gegen das du kompilierst, gehört nicht in das, was du veröffentlichst), sie nutzt Utily nur über `dev.utily.api` und verändert es nicht, nichts, was sie verkauft oder bewirbt, läuft über Utily oder sperrt eine Utily-Funktion, sie schränkt Utily und seine Funktionen nicht ein, und sie gibt sich nicht als Teil von Utily aus. Der ganze Text steht oben in [LICENSE.md](https://github.com/utilymc/Utily/blob/main/LICENSE.md).
