# Mod-Einstellungen

Utilys Seite „Mod-Einstellungen" führt jede installierte Mod, deren Einstellungen Utily zeigen oder öffnen kann. Ein Klick auf eine Mod öffnet ihre Einstellungen. Dieselben Einstellungen öffnen sich auch aus dem Bereich der Mod in Utilys Mod-Liste.

## Woher Utily die Einstellungen nimmt

Utily prüft diese Quellen in dieser Reihenfolge und nimmt die erste, die funktioniert:

1. **Eine Utily-Seite der Mod.** Die Mod hat eine Menüseite angemeldet, deren ID mit ihrer Mod-ID beginnt (`mymod:...`). Die Liste zeigt die Markierung **Utily-Seite** und öffnet diese Seite.
2. **NeoForge- oder Forge-Configs** (auf Fabric über Forge Config API Port). Utily liest Werte, Kommentare, Wertebereiche und Übersetzungsschlüssel aus der Config-Spezifikation und zeigt sie in seinem eigenen Aufbau. Die Liste zeigt die Markierung **In Utily**.
3. **Ein Mod-Menu-Bildschirm aus YACL, Cloth Config oder LibGui.** Utily liest die Optionen aus dem Bildschirm und zeigt sie in seinem eigenen Aufbau.
4. **Jeder andere Mod-Menu-Bildschirm.** Utily öffnet den eigenen Bildschirm der Mod.

## Utilys eigener Aufbau

Wenn Utily Einstellungen in seinem eigenen Aufbau zeigt (Quellen 2 und 3):

- Die Einstellungen öffnen sich als Unterseite. Die Seitenleiste links zeigt „Zurück", die Mod und ihre Kategorien.
- Kategorien und Gruppen der Mod werden zu Einträgen in der Seitenleiste. Innerhalb einer Kategorie werden die Optionen nach Art in Kästen sortiert: Schalter, Auswahl, Werte, Text und Listen, Weitere.
- Eine lange Liste ohne Gruppen wird nach Art aufgeteilt.
- Jede Änderung wird sofort gespeichert. Getippte Werte werden kurz nach dem Tippen gespeichert und beim Verlassen der Seite.
- Optionen mit Standardwert bekommen einen Knopf zum Zurücksetzen.
- Wirkt eine Änderung erst nach einem Neustart, zeigt Utily einen Hinweis mit Neustart-Knopf.
- Rechts stehen die Details der Mod und ein Knopf „Original-Menü", der den eigenen Bildschirm der Mod öffnet.

## Empfehlungen für Mod-Entwickler

- Hat deine Mod schon einen YACL- oder Cloth-Config-Bildschirm in Mod Menu, musst du nichts tun. Gib Optionen und Kategorien klare Namen und Beschreibungen. Utily übernimmt sie so, wie sie sind.
- Willst du das Aussehen ganz selbst bestimmen, melde eine [Menüseite](menu-pages.md) an, deren ID mit deiner Mod-ID beginnt. Utily führt deine Mod dann mit der Markierung **Utily-Seite** und öffnet deine Seite.
- Ist deine Mod ein Utily-Addon, zeigt die Liste zusätzlich ihre Addon-Markierungen. Siehe [Addons](addons.md).
