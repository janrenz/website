---
title: "Die Arbeit gehört nicht ins Chatfenster"
date: 2026-12-18
draft: false
description: "KI-CollabHub ist ein gemeinsamer Arbeitsort für Menschen und Agenten: Texte, Tabellen, Folien, Apps und Datenbanken, an denen jeder Agent über MCP mitarbeitet – egal mit welchem Modell und aus welchem Programm. Warum mich das aus der Abhängigkeit von einem einzelnen Frontend oder Anbieter befreit."
summary: "Wer mit KI arbeitet, lässt seine Ergebnisse oft im Chatverlauf eines Anbieters liegen. Mit KI-CollabHub drehe ich das um: Die Arbeit liegt in gemeinsamen Dokumenten, und Claude, Nod, eigene Agenten oder Buzz kommen über MCP dazu. Der Beitrag zeigt das Konzept mit Screenshots – von zwei Agenten im selben Text bis zum Protokoll, wer für wen was geändert hat."
tags: ["KI", "Agentic AI", "MCP", "Souveränität", "Teamarbeit", "Tools"]
translationKey: "work-does-not-belong-in-the-chat-window"
heroImage: "/img/blog/ki-collabhub/papier-hell.webp"
heroImageDark: "/img/blog/ki-collabhub/papier-dunkel.webp"
heroImageHover: "/img/blog/ki-collabhub/papier-hell-hover.webp"
heroImageDarkHover: "/img/blog/ki-collabhub/papier-dunkel-hover.webp"
heroAlt: "Diorama aus gefaltetem Papier in Marineblau, Eisblau und Cremeweiß: In der Mitte steht ein Tisch mit einem großen gemeinsamen Blatt, darauf eine Tabelle, Textzeilen und ein Folienrahmen mit rotem Punkt. Zwei Papierfiguren und zwei Papierroboter arbeiten gemeinsam daran. Dahinter stehen vier verschieden geformte offene Türen, von jeder führt eine gepunktete Linie zum Tisch."
---

> These: Solange meine Arbeit im Chatverlauf eines Anbieters liegt, gehört sie ein Stück weit diesem Anbieter. Erst wenn Ergebnisse in einem gemeinsamen Dokument liegen, an dem jeder Agent mitarbeiten kann, werden Modell und Oberfläche austauschbar.

Ein Konzept entsteht in einem Chat mit Claude. Die Tabelle dazu baut jemand im Team mit einem anderen Assistenten. Die Folien kommen aus einem dritten Werkzeug. Am Ende liegen drei Fassungen in drei Verläufen. Kopiert wird per Zwischenablage. Und wer wissen will, welcher Stand gilt, fragt im Teamchat nach.

Das ist kein Problem eines einzelnen Produkts. Es ist ein Problem des Ortes. Wir lassen die Arbeit dort liegen, wo sie entstanden ist: im Fenster eines Anbieters.

Mit dem KI-CollabHub probiere ich gerade aus, wie es anders geht. Er ist noch in der Beta, läuft aber schon unter [collabhub.pansophia.de](https://collabhub.pansophia.de). In diesem Beitrag beschreibe ich das Konzept dahinter.

## Der Chatverlauf ist ein schlechter Ort für Arbeit

Ein Chat ist gut für Gespräche. Für Ergebnisse taugt er wenig. Das habe ich schon in [„Agents brauchen mehr als einen Chat“](/blog/agents-brauchen-mehr-als-einen-chat/) beschrieben. Damals ging es darum, Buzz um Tickets, Tabellen und Folien zu erweitern.

Inzwischen sehe ich ein zweites Problem. Jedes große KI-Produkt bringt eigene Artefakte mit: Canvas hier, Artefakte dort, Projekte und Dateien woanders. Die sind oft gut gemacht. Aber sie leben im Frontend ihres Anbieters. Wechsle ich das Modell, wechsle ich auch den Ort. Was ich dort gebaut habe, nehme ich als Kopie mit. Oder gar nicht.

Das ist eine stille Form von Abhängigkeit. Niemand sperrt mich ein. Aber jeder Wechsel kostet Arbeit, und deshalb wechsle ich seltener, als es sinnvoll wäre. Dabei ist die Modelllandschaft gerade alles andere als stabil. In [„Verloren im Modellschungel“](/blog/modellwahl-braucht-infrastruktur/) habe ich argumentiert, dass die Wahl des Modells zur Aufgabe passen sollte. Das geht nur, wenn die Arbeit nicht am Modell hängt.

## Ein gemeinsamer Ort für Menschen und Agenten

Der KI-CollabHub dreht das Verhältnis um. Die Arbeit liegt in Dokumenten, die niemandem außer dem Team gehören. Menschen öffnen sie im Browser. Agenten kommen über eine Schnittstelle dazu. Beide sehen denselben Stand, live.

<figure class="jr-contained-figure">
  <img class="jr-contain-image" src="/img/blog/ki-collabhub/arten.webp" alt="Bildschirmfoto der Übersicht im KI-CollabHub mit vier Kacheln: eine App „Abstimmung“, ein Foliensatz „Jahresbericht 2026“, eine Tabelle „Anmeldezahlen“ mit Monaten und Werten und ein Text „Protokoll Teamtreffen“. Jede Kachel zeigt eine kleine Vorschau und ihre Art.">
</figure>

Es gibt bisher diese Arten:

- **Text** in Markdown, mit Formatierleiste und Vorschau.
- **Tabelle** mit rund 140 Excel-Funktionen, Diagrammen, Pivot-Auswertungen, Farbskala und Spaltenfilter. Der Rechenkern stammt aus Cloudflare OS und steht unter der Apache-Lizenz.
- **Folien** mit Designs wie einer Masterfolie und einem PowerPoint-Export, in dem Diagramme echte, bearbeitbare Diagramme bleiben.
- **Apps**: kleine HTML-Anwendungen wie die Artefakte in Claude, abgeschottet in einer eigenen Sandbox ohne Zugang zum Netz.
- **Datenbanken**, seit heute: Felder mit Typ, eine Tabellen- und eine Board-Ansicht und zu jedem Eintrag eine eigene Seite. Wer Notion kennt, findet sich sofort zurecht.

<figure class="jr-contained-figure">
  <img class="jr-contain-image" src="/img/blog/ki-collabhub/datenbank.webp" alt="Bildschirmfoto einer Datenbank „Projekte“ als Board mit den Spalten Offen, In Arbeit und Erledigt. Die Karte „Website relaunch“ ist geöffnet: rechts stehen ihre Felder Status, Verantwortlich, Fällig und Kosten und darunter eine eigene Seite in Markdown mit den Zielen.">
</figure>

Als Nächstes kommen Lerneinheiten: Abschnitte mit Erklärungen, Merksätzen und Übungen, die sich als Arbeitsblatt oder Lehrkraftfassung als PDF drucken lassen.

Die Liste ist mir aber weniger wichtig als das Prinzip dahinter. Jede Art funktioniert für Menschen und Agenten gleich. Was ein Mensch im Browser kann, kann ein Agent über Werkzeuge. Und umgekehrt.

## Jeder Agent kommt durch dieselbe Tür

Agenten verbinden sich über MCP mit dem KI-CollabHub.

<aside class="jr-infobox">
  <p class="jr-infobox-label">Kurz erklärt</p>
  <strong class="jr-infobox-title">MCP</strong>
  <p>Das <a href="https://modelcontextprotocol.io/">Model Context Protocol</a> ist ein offener Standard, über den KI-Programme Werkzeuge anderer Dienste nutzen. Ein Dienst beschreibt einmal, was er anbietet – etwa „Text lesen“, „Abschnitt ersetzen“ oder „Zellen setzen“. Jedes Programm, das MCP spricht, kann diese Werkzeuge dann aufrufen. Mehr dazu in <a href="/blog/drei-tueren-fuer-agenten/">„Drei Türen für Agenten“</a>.</p>
</aside>

Das ist für mich der entscheidende Punkt. Der KI-CollabHub hat keinen eigenen Lieblingsagenten. Es kommt jeder Client dazu, der MCP spricht: Claude und Claude Code, Cursor, Nod von n8n, Agenten in Buzz oder ein Skript, das ich selbst schreibe. Welches Modell dahinter läuft, spielt keine Rolle.

So sieht das aus, wenn zwei verschiedene Agenten gleichzeitig im selben Text arbeiten:

<figure class="jr-contained-figure">
  <img class="jr-contain-image" src="/img/blog/ki-collabhub/zwei-agenten-live.webp" alt="Bildschirmfoto eines Testdokuments „Konzept Projektwoche“ im KI-CollabHub, links Markdown, rechts die Vorschau. Oben steht „Claude arbeitet …“ und „Eigener Agent arbeitet …“, daneben die Avatare einer Person und zweier Agenten. Im Text sind zwei farbige Schreibmarken mit den Namen „Eigener Agent“ und „Claude“ zu sehen.">
</figure>

Claude hat den Text angelegt, ein selbst gebauter Agent ergänzt gerade den Ablauf. Die Person, die zusieht, kann jederzeit selbst eingreifen. Agenten tippen dabei sichtbar Schritt für Schritt, statt das Dokument auf einen Schlag auszutauschen. So bleibt nachvollziehbar, was passiert.

Für Programme, die MCP Apps unterstützen, gibt es noch einen Komfort: Das Dokument erscheint direkt im Chat des Agenten. Der Chat bleibt dann die Bedienoberfläche. Der Ort der Arbeit ist er nicht mehr.

## Wechseln heißt nicht neu anfangen

Hier liegt die eigentliche Befreiung. Wenn ich morgen ein anderes Modell besser finde, verbinde ich es mit dem KI-CollabHub und arbeite weiter. Der Text ist noch da. Die Tabelle rechnet noch. Die Kommentare stehen noch. Nichts muss umziehen, weil nichts im Verlauf des alten Anbieters lag.

Dasselbe gilt für das Frontend. Heute arbeite ich in Claude, morgen in Nod, übermorgen in Buzz. Das Team sieht in jedem Fall denselben Stand.

Zwei weitere Entscheidungen sorgen dafür, dass auch der KI-CollabHub selbst keine neue Abhängigkeit wird:

- **Offene Formate.** Tabellen gehen als xlsx und csv hinein und heraus. Folien als pptx, Texte als Markdown, Apps als HTML, Datenbanken als csv. Lerneinheiten sollen als YAML dazukommen.
- **Offener Code, eigener Betrieb.** Der [Code liegt öffentlich auf GitHub](https://github.com/janrenz/collabhub). Der KI-CollabHub läuft selbst gehostet, nicht als Dienst eines großen Anbieters.

Ich halte das für die richtige Reihenfolge. Erst die Daten in offene Formate, dann die Wahlfreiheit bei Modell und Oberfläche. Umgekehrt funktioniert es nicht.

## Vertrauen entsteht durch Sichtbarkeit

Wenn mehrere Agenten im selben Dokument arbeiten, wird eine Frage drängend: Wer hat was getan, und in wessen Auftrag?

Der KI-CollabHub beantwortet sie auf drei Ebenen. Live sieht man, wer gerade wo schreibt, Mensch oder Agent. Im Nachhinein helfen Versionen, mit denen sich jeder frühere Stand zurückholen lässt, und Kommentare an einzelnen Stellen. Und es gibt ein Protokoll:

<figure class="jr-contained-figure">
  <img class="jr-contain-image" src="/img/blog/ki-collabhub/protokoll.webp" alt="Bildschirmfoto der Seite Protokoll im KI-CollabHub. Eine Legende unterscheidet Mensch, Agent und gemeinsam. Drei Einträge zum Testdokument „Konzept Projektwoche“: Claude für Jana Test mit create und write, darüber Eigener Agent für Jana Test mit insert, markiert als gemeinsam, weil eine Person im Dokument war.">
</figure>

Jede Zeile sagt: welcher Agent, für welche Person, mit welchem Werkzeug, in welchem Dokument. Dazu kommt eine einfache Regel. Ein Agent hat nie mehr Rechte als die Person, für die er arbeitet. Er sieht nur, was sie sieht, und ändert nur, was sie ändern darf.

Für den Einsatz in einer Organisation gibt es außerdem das Übliche: Teilen mit einzelnen Personen oder dem Team und öffentliche Links nur zum Lesen, auf Wunsch mit Passcode und Ablaufdatum. Org-Admins verwalten die Personen ihrer Domain. Sie können Personen sperren, und dann verlieren auch deren Agenten sofort alle Rechte.

Gerade für Schulen und Verwaltungen halte ich das für wichtiger als jede neue Funktion. Agenten werden dort nur akzeptiert, wenn man ihnen auf die Finger schauen kann.

## Was noch offen ist

Der KI-CollabHub ist eine Beta, und das merkt man. Ein paar Dinge sind bewusst noch nicht da. Apps lassen sich zum Beispiel nicht öffentlich teilen, weil sie Code ausführen. Kontrollierte Zugänge zu Fremdsystemen sind geplant, aber noch nicht gebaut.

Und selbst hosten heißt auch: selbst betreiben. Wer sich aus der Abhängigkeit von einem Anbieter löst, übernimmt Verantwortung für Updates, Sicherheit und Datenschutz. Ich halte diesen Preis für angemessen. Aber er gehört dazu.

## Mein Fazit

Wenn ich das für mich zusammenfasse: Die Frage lautet nicht, welches Modell gerade das beste ist. Das ändert sich ohnehin alle paar Monate. Die spannendere Frage lautet, wo meine Arbeit liegt, wenn ich das Modell wechsle.

Liegt sie im Chatverlauf, bin ich gebunden. Liegt sie in einem gemeinsamen Dokument mit offenen Formaten, kann ich wählen. Dann arbeiten Menschen und Agenten am selben Stand, jede und jeder mit dem Werkzeug, das gerade passt.

Genau das will ich mit dem KI-CollabHub erreichen. Nicht noch ein Chatfenster. Sondern einen Ort, an dem die Arbeit bleibt.
