# Speicher & Sync

Utily speichert seine Daten in SQLite-Datenbanken. Spieler mit mehreren Spiel-Instanzen (ein anderes Modpack, eine andere Minecraft-Version) können Einstellungen zwischen ihnen teilen. Diese Seite erklärt, wo was liegt und was das für deine Mod bedeutet.

## Wo Utily seine Daten speichert

| Datei | Inhalt |
| --- | --- |
| `config/utily/utily.db` | Die Einstellungen dieser Instanz (Ebene Single): ein Eintrag je Bereich und je HUD-Element. |
| `config/utily/sandbox-data/<paket>.db` | Werte von Sandbox-Paketen, die nur in dieser Instanz gelten. |
| `config/utily/containers.db` | Das Container-Gedächtnis (nur diese Instanz). |
| `<gemeinsamer Ordner>/global.db` | Einstellungen für alle Instanzen, Sync-Profile und die Liste der Instanzen. |
| `<gemeinsamer Ordner>/sync/<profil>.db` | Die Einstellungen eines Sync-Profils. |
| `<gemeinsamer Ordner>/cache/index.db`, `index/images/` | Die Bilder von Utily Index und die Items von Servern, geteilt von Instanzen mit gleichem Aussehen. |

Der gemeinsame Ordner gilt für den ganzen Rechner (`-Dutily.globalDir=<ordner>` setzt einen anderen). Einstellungen → Speicher & Sync zeigt beide Orte.

Lässt sich SQLite nicht laden, speichert Utily seine Einstellungen wie früher in `config/utily.json`, nur für diese Instanz; Sync und Global sind dann aus. Ein Cloud- oder Netzwerkordner ist für SQLite nicht sicher: Utily erkennt das und behält alles in der Instanz.

## Ebenen

Jeder Eintrag hat eine Ebene:

| Ebene | Geteilt von |
| --- | --- |
| Nur hier (Single) | Dieser Spiel-Instanz. |
| Im Profil (Sync) | Den Instanzen im selben Sync-Profil. |
| Überall (Global) | Allen Instanzen auf diesem Rechner. |

Gelesen wird zuerst aus Single, dann Sync, dann Global. Standardmäßig gelten Aussehen und Menü überall; HUD-Layout, Ansicht, Eingabe-Sperre, Tasten und die Inventar-Einstellungen im Profil; Mod-Profile, Teile und die Wahl des Mod Managers gehören zur Instanz. Der Spieler verschiebt jeden Bereich auf der Seite Speicher & Sync.

## Sync-Profile

- Eine Instanz ist in einem Profil oder in keinem. Der Spieler legt ein Profil an, tritt einem bei („seine Einstellungen übernehmen“ oder „meine mitnehmen“) oder verlässt es; beim Verlassen bleiben die Werte.
- Laufende Instanzen sehen einmal pro Sekunde nach Änderungen der anderen und übernehmen sie, auch wenn beide gerade laufen.
- Ein kopierter Spielordner wird erkannt und bekommt eine eigene ID.

## Schreiben

Utily schreibt nur, was sich geändert hat, sammelt Schreibvorgänge eine halbe Sekunde und schreibt sie zusammen im Hintergrund. Jede Datenbank hat eine Größengrenze und eine tägliche Sicherung. Eine Datenbank einer neueren Utily-Version wird nur lesend geöffnet, damit eine ältere Utily-Version sie nie kaputt macht.

## Was das für deine Mod bedeutet

- Position, Aussehen und Element-Einstellungen von HUD-Elementen speichert Utily im Bereich HUD-Layout (ein Eintrag je Element). Du musst sie nicht selbst speichern, und sie folgen dem Sync-Profil des Spielers.
- Sandbox-Pakete wählen je Variable, Zähler, Log und Einstellung mit `"level"`, ob ein Wert nur hier, im Profil oder überall gilt.
- Die Dateien deiner Mod fasst Utily nicht an; eine Speicher-API für andere Mods gibt es nicht.
