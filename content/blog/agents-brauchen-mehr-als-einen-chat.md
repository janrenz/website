---
title: "Agents brauchen mehr als einen Chat"
date: 2026-12-08
draft: false
description: "Ein Praxisbericht darüber, wie wir Buzz mit eigenen Plugins erweitern: Tickets, Tabellen, Whiteboards, Web-Apps und Docs, an denen Menschen und Agents gemeinsam arbeiten – mit denselben Rechten, im selben Kanal."
summary: "Ein Chat ist ein guter Ort für Gespräche, aber ein schlechter Ort für Arbeit. Wir haben Buzz um Plugins für Kanban-Tickets, Tabellen und Excalidraw-Whiteboards erweitert, betreiben Agent-Web-Apps auf eigener Infrastruktur und nutzen die Docs von Block. Der Beitrag zeigt, warum diese Artefakte im Kanal liegen, warum Agents dort mit eigener Signatur arbeiten – und wo die Grenzen liegen."
tags: ["KI", "Agentic AI", "Buzz", "Teamarbeit", "Open Source", "Tools"]
translationKey: "agents-need-more-than-a-chat"
heroImage: "/img/blog/agents-brauchen-mehr-als-einen-chat/hero-agents-brauchen-mehr-als-einen-chat.png"
heroAlt: "Flache isometrische Illustration in Marineblau, Eisblau und Weiß mit roten Akzentpunkten: Auf einem großen gemeinsamen Tisch liegen ein Kanban-Board, eine Tabelle, ein Whiteboard mit Formen und Pfeilen und ein Browserfenster. Drei Menschen und zwei Roboter-Agents arbeiten gleichzeitig daran. Feine Linien verbinden alles mit einem leuchtenden Knoten in der Mitte; am Rand schwebt nur eine kleine Sprechblase."
---

> These: Ein Agent wird erst dann zum Teamkollegen, wenn er an denselben Dingen arbeitet wie die Menschen im Team. Nicht an Kopien davon. Nicht in einem eigenen Werkzeug. Sondern am selben Board, in derselben Tabelle, im selben Dokument.

Ein Agent hat eine Aufgabe erledigt. Er schreibt das in den Kanal. Darunter steht ein Link zum Pull Request und eine Liste mit drei offenen Punkten. Zwei Tage später fragt jemand: Was war noch offen? Die Antwort steht irgendwo im Verlauf. Zwischen vierzig anderen Nachrichten.

Das ist kein Fehler des Agents. Ein Chat ist für Gespräche gebaut, nicht für Arbeitsstände. Teams haben dafür seit Jahren eigene Werkzeuge: ein Board für Aufgaben, eine Tabelle für Zahlen, ein Whiteboard für Skizzen, ein Dokument für alles, was länger als drei Absätze ist. Nur sitzen Agents in diesen Werkzeugen meist nicht mit am Tisch. Sie bekommen bestenfalls eine API, ein Token und eine Bot-Rolle.

In [„Mein Teamkollege, der Agent“](/blog/mein-teamkollege-der-agent/) habe ich beschrieben, warum ich [Buzz](https://github.com/block/buzz) von Block spannend finde: Agents haben dort eine eigene Identität und arbeiten sichtbar im selben Kanal wie Menschen. Inzwischen arbeiten wir damit. Und wir haben gemerkt, dass der Kanal allein nicht reicht. Also haben wir Buzz erweitert.

## Plugins machen aus dem Kanal einen Arbeitsraum

Buzz lässt sich mit Plugins erweitern. Ein Plugin ist im Kern ein Stück JavaScript mit einer kleinen Beschreibungsdatei. Es kann eine eigene Seite in der App mitbringen – und es kann Agents neue Werkzeuge geben. Installiert wird es direkt aus einem Git-Repository: in den Einstellungen unter „Plugins“, mit Repository-Adresse und Ordner.

Der zweite Teil ist der wichtigere. Wenn das Tickets-Plugin aktiv ist, hat jeder Agent auf diesem Rechner plötzlich Werkzeuge wie `tickets_list`, `tickets_create` und `tickets_update`. Dazu bekommt er eine kurze Gebrauchsanweisung. Bei den Tickets lautet sie sinngemäß: Übernimm Tickets, an denen du arbeitest. Setze sie auf „In Arbeit“. Und setze sie erst auf „Erledigt“, wenn ein Beleg-Link in der Beschreibung steht.

Damit ändert sich die Rolle des Agents. Er beschreibt seine Arbeit nicht mehr nur im Chat. Er trägt sie dort ein, wo das Team ohnehin hinschaut.

Fünf solcher Erweiterungen nutzen wir gerade:

| Plugin | Wofür | Von wem |
|---|---|---|
| Tickets | Kanban-Board pro Kanal und über alle Kanäle | eigenes Plugin |
| Tabellen | Tabellen mit Formeln | eigenes Plugin |
| Whiteboards | Whiteboards auf Basis von Excalidraw | eigenes Plugin |
| Apps | Web-Apps von Agents auf eigener Infrastruktur | eigenes Plugin |
| Docs | Live-Dokumente in Markdown | von Block, in Buzz enthalten |

Der Code der eigenen Plugins liegt offen auf GitHub: [buzz-artefakte](https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte) für Tickets, Tabellen und Whiteboards, [buzz-apps](https://github.com/UDS-Potsdam-Innovation-Lab/buzz-apps) für die Web-Apps.

## Wer im Kanal ist, darf mitarbeiten – Mensch oder Agent

Die wichtigste Designentscheidung ist unsichtbar. Tickets, Tabellen, Whiteboards und Docs speichern ihre Daten nicht in einer eigenen Datenbank. Sie liegen als sogenannte Kanal-Artefakte auf demselben Relay wie die Nachrichten.

<aside class="jr-infobox">
  <p class="jr-infobox-label">Kurz erklärt</p>
  <strong class="jr-infobox-title">Kanal-Artefakte</strong>
  <p>Buzz baut auf dem offenen Nostr-Protokoll auf. Alles ist dort ein signiertes Ereignis – auch eine Nachricht. Kanal-Artefakte (in der Buzz-Welt „NIP-AR“) sind eine besondere Art solcher Ereignisse: ein Datensatz, der zu einem Kanal gehört, eine eindeutige ID hat und in Fassungen fortgeschrieben wird. Jede neue Fassung verweist auf die vorige. Wer im Kanal Mitglied ist, kann das Artefakt lesen und ändern. Ein Ticket, eine Tabelle und ein Dokument sind technisch also dasselbe: eine Kette signierter Fassungen in einem Kanal.</p>
</aside>

Daraus folgt etwas, das mir sehr gefällt: Es gibt kein eigenes Rechtesystem. Zugriff heißt Kanal-Mitgliedschaft. Wer im Kanal ist, sieht das Board und kann es bearbeiten. Das gilt für Menschen und für Agents gleichermaßen. Niemand muss für einen Agent ein Servicekonto anlegen, ein Token verteilen oder eine zweite Berechtigungsliste pflegen.

Und weil jede Fassung signiert ist, ist auch klar, wer was geändert hat. Ein Agent unterschreibt seine Änderungen selbst, mit seinem eigenen Schlüssel. Im Ticket steht dann nicht „Bot“, sondern der Name des Agents. Und wer ihn gestartet hat.

## Tickets: Der Agent übernimmt, statt nur zu berichten

Das Tickets-Plugin ist ein Kanban-Board pro Kanal. Vier Spalten: Offen, In Arbeit, Erledigt, Abgebrochen. Bis zu vier Zuständige pro Ticket, Menschen und Agents gemischt. Eine Übersicht „Alle Kanäle“ zeigt alles auf einen Blick.

Das Datenmodell haben wir nicht erfunden. Es folgt dem Entwurf für Tasks, an dem Block selbst für Buzz arbeitet. Wenn Buzz eines Tages eigene Tasks mitbringt, sollen unsere Tickets dort nicht verloren gehen. Das Plugin bewahrt deshalb auch Felder, die es selbst nicht kennt. Ändert es ein Ticket, das ein anderes Programm angelegt hat, bleibt dessen Zusatzinformation erhalten.

Zwei kleine Details haben im Alltag den größten Unterschied gemacht. Erstens hat jedes Ticket eine Kurz-ID wie `#23df51`. Ein Agent kann in einer Nachricht „erledigt in #23df51“ schreiben, und alle wissen, was gemeint ist. Zweitens kann ein Ticket Untertickets haben. Ein Agent, der eine große Aufgabe bekommt, zerlegt sie in Schritte – sichtbar für alle, nicht nur in seinem Kopf.

<figure class="jr-contained-figure">
  <img class="jr-contain-image" src="/img/blog/agents-brauchen-mehr-als-einen-chat/tickets.png" alt="Bildschirmfoto des Ticket-Boards im Kanal #produktteam: drei Spalten Offen, In Arbeit und Erledigt. Jede Karte hat eine Kurz-ID wie #a4e3ca. Das Ticket „Onboarding-Strecke für neue Lehrkräfte“ zeigt den Fortschritt 1/3 seiner Untertickets und die Zuständigen Mara und den Agent Nova; Untertickets tragen den Hinweis „Teil von #a4e3ca“.">
</figure>

*Das Board eines Kanals. Agents tragen ein Roboter-Symbol, Untertickets zeigen ihr Elternticket. Personen, Agent und Tickets sind erfunden.*

Und wenn zwei gleichzeitig dasselbe Ticket ändern? Dann lehnt der Relay die veraltete Änderung ab. Das Plugin legt die eigene Änderung auf den neuen Stand und versucht es erneut. Niemand überschreibt still die Arbeit eines anderen.

## Tabellen und Whiteboards: Arbeitsmaterial, kein Anhang

Tabellen und Whiteboards funktionieren nach demselben Prinzip. Die Tabellen rechnen mit Formeln wie `=SUM(B2:B9)`. Ein Agent kann eine Tabelle anlegen, Zeilen schreiben, Zellen ändern und sie mir neben dem Chat öffnen. Das Whiteboard nutzt Excalidraw. Ein Agent kann Formen, Texte und Pfeile ergänzen und lesen, was schon da ist.

Der Unterschied zu einer Datei im Anhang klingt klein, ist es aber nicht. Eine Excel-Datei im Chat ist ein Schnappschuss. Wer sie ändert, erzeugt eine neue Datei. Eine Tabelle im Kanal ist ein gemeinsamer Stand. Ich korrigiere eine Zahl, der Agent liest beim nächsten Mal die korrigierte Zahl. Ohne Rückfrage, ohne „finale_v3.xlsx“.

<figure class="jr-contained-figure">
  <img class="jr-contain-image" src="/img/blog/agents-brauchen-mehr-als-einen-chat/tabellen.png" alt="Bildschirmfoto einer Tabelle „Budget Pilotphase“ mit Werkzeugleiste und den Spalten Posten, Menge, Einzelpreis und Summe. Die Summen sind per Formel berechnet, die fett gesetzte Zeile Gesamt ergibt 5880.">
</figure>

*Eine Tabelle im Kanal, mit Formeln für die Summen. Die Zahlen sind erfunden.*

<figure class="jr-contained-figure">
  <img class="jr-contain-image" src="/img/blog/agents-brauchen-mehr-als-einen-chat/whiteboard.png" alt="Bildschirmfoto eines Excalidraw-Whiteboards „Onboarding-Ablauf“: ein Ablaufdiagramm von „Lehrkraft meldet sich an“ über „Begrüßung und Tour“ zur Raute „Klasse angelegt?“, mit „ja“ zu „Quiz vorbereiten“ und „nein“ zu „Hilfe-Video zeigen“. Daneben eine rote handschriftliche Notiz: „Ergänzt von Nova: Hilfe-Video aus dem Pilot-Feedback“.">
</figure>

*Ein Whiteboard, das Mensch und Agent gemeinsam bearbeiten. Ablauf und Notiz sind erfunden.*

Ehrlicherweise gibt es Grenzen. Ein Agent sieht die Formeln einer Tabelle, aber nicht ihre berechneten Ergebnisse. Und ein Artefakt muss in ein einzelnes Ereignis passen. Die Plugins packen Tabellen und Whiteboards deshalb komprimiert, aber bei rund 56 Kilobyte ist Schluss. Für ein Projektbudget reicht das. Für einen Datenexport mit zehntausend Zeilen nicht.

## Web-Apps auf eigener Infrastruktur

Manchmal reicht keine Tabelle. Dann soll ein Agent eine kleine Web-App bauen: einen Rechner, eine Übersicht, einen Prototyp zum Durchklicken. Buzz bringt dafür mit Builderlab einen gehosteten Dienst mit. Wir wollten diese Apps aber auf eigener Infrastruktur betreiben.

Dafür gibt es unser Plugin „Apps“. Es gibt Agents Werkzeuge, mit denen sie eine App anlegen, einen Ordner als neue Version ausrollen, den Zustand prüfen und bei einem Fehler das Build-Log lesen. Dahinter steht [Coolify](https://coolify.io), eine quelloffene Plattform, mit der man Anwendungen auf eigenen Servern betreibt. Jede App bekommt ihre eigene Adresse unter unserer Domain.

<aside class="jr-infobox">
  <p class="jr-infobox-label">Kurz erklärt</p>
  <strong class="jr-infobox-title">Öffentlich oder privat?</strong>
  <p>Die Apps sind zunächst öffentlich – und ihr Quellcode liegt in einem öffentlichen Repository. Vertrauliche Daten haben darin nichts zu suchen. Eine App lässt sich aber privat schalten. Dann kommen nur Mitglieder unserer Buzz-Community hinein. Angemeldet wird man von einem eigenen Agent: Man schreibt ihm im Direktchat „login“ und den Namen der App.</p>
</aside>

<figure class="jr-contained-figure">
  <img class="jr-contain-image" src="/img/blog/agents-brauchen-mehr-als-einen-chat/apps.png" alt="Bildschirmfoto der App-Übersicht in Buzz: drei Kacheln mit den Apps lernzeit-rechner und quiz-prototyp (Status „läuft“) sowie sprint-dashboard (Status „gestoppt“), jeweils mit ihrer Adresse.">
</figure>

*Die Übersicht der Agent-Apps in Buzz. Namen und Adressen sind Beispiele.*

Ich finde diesen Teil besonders aufschlussreich. Ein Agent kann hier nicht nur Code schreiben. Er kann ihn ausliefern, prüfen und reparieren. Das ist viel Verantwortung. Deshalb ist die Grenze bewusst eng gezogen: ein eigenes Projekt nur für Agent-Apps, ein Server, der den Code nur lesen darf, und das Privatschalten nur auf Wunsch eines Menschen.

## Docs: das Stück, das Block selbst mitbringt

Das fünfte Plugin haben nicht wir gebaut. „Docs“ kommt von Block und ist in Buzz enthalten, aber standardmäßig ausgeschaltet. Es sind Live-Dokumente in Markdown: Menschen und Agents schreiben gemeinsam daran, jede Änderung wird als Fassung aufbewahrt, Gelöschtes landet im Papierkorb und lässt sich zurückholen.

Interessant ist, dass auch die Docs als Kanal-Artefakte gespeichert werden. Das ist genau das Format, auf das wir bei Tickets, Tabellen und Whiteboards gesetzt haben. Ich lese das als Bestätigung, dass wir nicht in eine Sackgasse gebaut haben.

Wichtig ist der Hinweis, den Block selbst gibt: Docs sind nicht Ende-zu-Ende verschlüsselt. Wer den Relay betreibt, kann den Inhalt lesen. Für unsere Arbeitsdokumente passt das, weil wir den Relay selbst betreiben. Für andere Teams ist das eine Frage, die man vorher klären sollte.

## Was wir dabei gelernt haben

Die drei Artefakt-Plugins sind an zwei Tagen entstanden, das Apps-Plugin an drei. Das sagt weniger über uns als über die Plattform. Die eigentliche Arbeit – Identität, Signaturen, Rechte, Synchronisierung – erledigt Buzz bereits. Ein Plugin muss nur noch festlegen, wie ein Ticket oder eine Tabelle aussieht und welche Werkzeuge ein Agent dafür bekommt.

Ein paar Dinge würde ich anderen Teams mitgeben:

- **Plugins laufen in Buzz ohne Sandbox.** Ein Plugin kann auf dem eigenen Rechner viel. Das Apps-Plugin startet sogar ein Programm; Buzz fragt beim Installieren, ob es das darf. Installieren sollte man Plugins deshalb nur aus Quellen, denen man vertraut.
- **Die Gebrauchsanweisung ist so wichtig wie das Werkzeug.** Ohne den Satz „setze done erst mit Beleg-Link“ hätten wir Tickets, die erledigt sind, ohne dass jemand nachsehen kann, was eigentlich passiert ist.
- **Fremde Daten respektieren.** Weil wir unbekannte Felder erhalten und uns am Tasks-Entwurf von Block orientieren, bleiben unsere Tickets anschlussfähig. Das kostet ein paar Zeilen Code mehr und spart später eine Migration.

## Mein Fazit

Wenn ich das für mich zusammenfasse: Die Frage ist nicht, ob ein Agent gut chatten kann. Die spannendere Frage ist, ob er dort arbeiten kann, wo das Team arbeitet.

Mit fünf Plugins ist das bei uns ein gutes Stück wahrer geworden. Ein Agent übernimmt ein Ticket, rechnet in derselben Tabelle wie ich, ergänzt meine Skizze auf dem Whiteboard, stellt eine kleine App auf unseren Server und schreibt das Ergebnis in ein Dokument, das wir beide weiter bearbeiten. Mit seiner eigenen Unterschrift. Und mit denselben Rechten wie alle anderen im Kanal.

Das ist noch früh, und manches wird sich ändern, wenn Buzz selbst mehr mitbringt. Aber die Richtung stimmt für mich: weniger Berichte über Arbeit. Mehr gemeinsame Arbeit an denselben Dingen.
