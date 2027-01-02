---
title: "Die Website, die an sich selbst arbeitet"
date: 2027-01-02
draft: false
description: "Wie eine Website-Fabrik aussehen kann: Agenten machen aus Webanalyse, Support und Rückmeldungen konkrete Vorschläge. Menschen legen Ziele und Regeln fest. Und die Mehrheit der Besucher sind inzwischen Bots."
summary: "Eine Website muss nicht bis zum nächsten Relaunch veralten. Agenten mit Zugriff auf Code und Inhalte können sie laufend verbessern, wenn Ziele, Regeln und Freigaben stimmen. Ein Bauplan, der auch die Besucher mitdenkt, die keine Menschen sind."
tags: ["KI", "Agentic AI", "MCP", "Web", "Nutzerzentrierung", "Redaktion"]
translationKey: "website-fabrik"
heroImage: "/img/blog/website-fabrik/papier-hell.webp"
heroImageDark: "/img/blog/website-fabrik/papier-dunkel.webp"
heroImageHover: "/img/blog/website-fabrik/papier-hell-hover.webp"
heroImageDarkHover: "/img/blog/website-fabrik/papier-dunkel-hover.webp"
heroAlt: "Diorama aus gefaltetem Papier: Ein großes Browserfenster mit einer Lücke im Layout steht in einer ringförmigen Bahn. Auf der Bahn trägt ein kleiner hellblauer Roboter einen Baustein. Vor ihm ist eine rote Schranke, an der ein Mensch steht."
---

> These: Eine Website ist kein Projekt, das alle paar Jahre mit einem Relaunch endet. Sie kann ein Kreislauf sein. Agenten bereiten Änderungen vor. Menschen legen die Ziele fest und die Regeln, nach denen geändert wird.

Ein Relaunch ist ein schöner Tag. Alles ist frisch, alle Texte stimmen, es gibt Kuchen. Am nächsten Morgen beginnt die Website zu veralten.

An Hinweisen fehlt es danach selten. Die Webanalyse zeigt, wo Menschen abspringen. Der Helpdesk beantwortet zum zwanzigsten Mal dieselbe Frage. Der Vertrieb weiß, was Interessierte nicht finden. Dazu kommen Anforderungen von Dritten. Nur liegt das alles an verschiedenen Orten, und für die Website hat gerade niemand Zeit.

Ich frage mich deshalb: Was wäre, wenn diese Hinweise von selbst zu Vorschlägen würden?

## Der Bauplan ist ein Kreislauf

Ich nenne das eine Website-Fabrik. Die Abläufe, die wir heute schon haben, sind dafür die Blaupause. Der Kreislauf hat vier Schritte:

1. **Signal.** Webanalyse, direkte Rückmeldungen, Erkenntnisse aus Helpdesk, Support und Vertrieb, Anforderungen von Dritten.
2. **Vorschlag.** Agenten werten die Signale aus und bereiten eine Änderung vor.
3. **Freigabe.** Inhalte kommen als Entwurf ins Redaktionssystem, Code als Pull Request.
4. **Wirkung.** Wir messen, ob es besser geworden ist. Das Ergebnis ist das nächste Signal.

Möglich wird das, weil Agenten beides erreichen: den Code und die Inhalte.

<aside class="jr-infobox">
  <p class="jr-infobox-label">Kurz erklärt</p>
  <strong class="jr-infobox-title">Wie kommt ein Agent an die Inhalte?</strong>
  <p>Über das <a href="https://modelcontextprotocol.io/">Model Context Protocol</a> (MCP), einen offenen Standard. Das Redaktionssystem beschreibt damit, was ein Agent tun darf, zum Beispiel „Seite lesen“ oder „Entwurf anlegen“. Was dort nicht angeboten wird, kann er auf diesem Weg auch nicht tun. „Veröffentlichen“ muss also nicht dazugehören.</p>
</aside>

Das klingt nach einem technischen Detail, ändert aber den Alltag. Nehmen wir eine Seite, auf der viele Menschen abbrechen. Ist der Text unverständlich? Oder ist der Knopf auf dem Handy nicht zu sehen? Bisher musste jemand das erst herausfinden, um zu wissen, ob die Redaktion oder die Entwicklung zuständig ist. In der Fabrik sieht sich ein Agent beides an und schlägt die passende Änderung vor.

## Freigegeben werden die Regeln, nicht jedes Komma

Wenn Vorschläge laufend entstehen, wird die Freigabe schnell zum Engpass. Wer jeden Tag dreißig Änderungen abnicken soll, liest irgendwann keine mehr.

Deshalb braucht nicht alles eine Freigabe. Ein toter Link, ein Tippfehler, ein Baustein aus der Komponentenbibliothek, der genau so verwendet wird wie vorgesehen: Das darf ohne Rückfrage live gehen. Die Prüfung hat dann vorher stattgefunden. Jemand hat den Baustein entworfen, die Regel aufgeschrieben und den automatischen Test dazu festgelegt.

Anders ist es, wenn die Organisation etwas aussagt. Eine Position, eine Zusage, ein Zitat: Das gibt immer ein Mensch frei. Hier geht es nicht um Aufwand, sondern um Verantwortung.

Menschen geben also nicht mehr jede Änderung frei. Sie geben die Regeln frei, nach denen geändert wird. Für die Gestaltung habe ich das in [„Vom Entwurf zum Harness“](/blog/vom-entwurf-zum-harness/) beschrieben, für Nachweise und Prüfungen in [„Compliance gehört in die Fabrik“](/blog/continuous-compliance/). Auf der Website kommt beides zusammen.

## Ohne Ziel optimiert die Fabrik ins Leere

Signale widersprechen sich. Ein ausgedachtes, aber nicht ganz unrealistisches Beispiel: Der Vertrieb wünscht sich im Kontaktformular acht Felder. Der Support berichtet, dass schon vier zu viele sind. Und die Webanalyse zeigt, dass die Hälfte abbricht.

Wer hat recht? Ein Agent kann das nicht entscheiden, solange niemand gesagt hat, wofür das Formular da ist. Im Idealfall gibt es dafür ein messbares Ziel. Ich würde es aus Sicht der Menschen formulieren, die auf die Seite kommen: Haben sie erledigt, wofür sie gekommen sind?

Dann lässt sich der Streit klären. Nicht danach, wer lauter ist, sondern danach, was hilft.

Und einiges steht gar nicht zur Wahl. Barrierefreiheit, Datenschutz, keine Tricks, die Menschen zu einem Klick drängen. Auch dann nicht, wenn ein Test zeigt, dass es mit Trick besser läuft.

## Fragen statt verfolgen

Manches verrät keine Zahl. Die Webanalyse zeigt, dass jemand geht. Sie zeigt nicht, warum. Vielleicht war die Antwort nach zehn Sekunden gefunden. Vielleicht war die Seite eine Zumutung.

Der naheliegende Reflex wäre, mehr aufzuzeichnen. Ich halte ihn für falsch. Wer wissen will, ob eine Seite geholfen hat, kann fragen: „Haben Sie gefunden, was Sie gesucht haben?“ Eine Frage, freiwillig, ohne Namen und ohne Profil.

Das ist sparsamer, und es ist ehrlicher. Warum ich Daten, die man gar nicht erst sammelt, für den besten Schutz halte, steht in [einem eigenen Beitrag](/blog/kleinere-angriffsflaeche/).

## Die Mehrheit der Besucher ist kein Mensch

Bisher ging es um Menschen. Die meisten Zugriffe kommen aber inzwischen von Maschinen. Im Netz von Cloudflare stammten 2026 [60 Prozent der Anfragen nach HTML-Seiten von Bots](https://blog.cloudflare.com/radar-2026-year-in-review/). Das ist ein einzelner Anbieter und nicht das ganze Internet. Auch die menschlichen Zugriffe sind dort weiter gewachsen. Die Richtung ist trotzdem klar.

Zwei Arten von Bots interessieren mich besonders. Die einen sind im Auftrag eines Menschen unterwegs und brauchen jetzt eine Antwort. Die anderen sammeln Material, mit dem neue Modelle trainiert werden.

Beide anzusprechen wie einen Menschen ergibt wenig Sinn. Ein großes Titelbild und ein einladender erster Satz helfen ihnen nicht. Sie wollen aktuelle Informationen. Oder sie wollen prüfen, ob noch stimmt, was ihr Modell zu wissen glaubt. Dafür brauchen sie klare Fakten, ein sichtbares Datum, eine eindeutige Quelle und eine saubere Struktur.

Eine zusätzliche Datei für Maschinen reicht dafür nicht. Ahrefs hat sich 137.000 Domains angesehen. Gut ein Viertel hat eine `llms.txt`, also eine Übersicht eigens für Sprachmodelle. [97 Prozent dieser Dateien](https://ahrefs.com/blog/llmstxt-study/) wurden im Mai 2026 kein einziges Mal abgerufen. Gepflegt werden muss die Seite selbst. Welche Zugänge Agenten darüber hinaus brauchen, habe ich in [„Drei Türen für Agenten“](/blog/drei-tueren-fuer-agenten/) beschrieben.

Für die Fabrik folgt daraus dreierlei.

**Gleiche Fakten, andere Form.** Maschinen dürfen eine knappere Darstellung bekommen, aber nie einen anderen Inhalt. Beides kommt aus derselben Quelle.

**Veraltetes wiegt schwerer.** Hinter dem Agenten sitzt ein Mensch. Steht auf der Seite die Frist vom letzten Jahr, bekommt er eine falsche Antwort. Und er sieht die Seite nicht einmal, auf der er es hätte merken können.

**Bots und Menschen getrennt zählen.** Sonst hält die Fabrik das Verhalten von Maschinen für das von Menschen und optimiert für die Falschen.

## Das Bild im Modell beginnt auf der eigenen Website

Bleibt die Frage, ob man Trainings-Crawler überhaupt hereinlassen soll. Wer vom Verkauf seiner Texte lebt, hat gute Gründe, Nein zu sagen. Für öffentliche Informationen über eine Organisation sehe ich es anders.

Ich habe ein Interesse daran, dass Modelle ein möglichst gutes Bild von meiner Organisation haben. Menschen fragen eine KI, was wir tun, wer zuständig ist und wie man uns erreicht. Die Antwort entsteht so oder so. Sperre ich die eigene Website, entsteht sie eben aus dem, was andere über uns schreiben.

Umso besser, wenn ich über die eigene Website aktiv dazu beitragen kann. Ganz steuern lässt sich das Bild nicht, denn Modelle lesen auch andere Quellen. Aber die verlässlichste Auskunft über uns sollte von uns kommen. Ein gutes Bild heißt für mich dabei ein richtiges Bild, kein geschöntes.

Die Website bekommt damit eine zweite Aufgabe. Sie informiert nicht nur die, die vorbeikommen. Sie prägt auch, was Menschen über uns erfahren, die nie vorbeikommen.

## Die Arbeit rückt näher an die Menschen

Was machen Redaktion und Entwicklung dann an einem normalen Tag?

Die Redaktion pflegt weniger Texte ein. Sie plant, welche Themen wichtig sind, und schreibt gemeinsam mit der KI. Die Entwicklung baut seltener die einzelne Seite. Sie kümmert sich um Komponenten, Leitplanken und Tests, auf die sich alle verlassen.

Und es entsteht Platz für etwas, das sonst gern ausfällt: User Research. Mit Menschen sprechen, die die Website nutzen. Und mit denen, die es aufgegeben haben. Das liefert Signale, die in keiner Auswertung stehen.

Von allein passiert das nicht. Gewonnene Zeit füllt sich schnell mit noch mehr Seiten. Eine Fabrik, die nur mehr Inhalte ausstößt, hätte ihren Zweck verfehlt. Manchmal ist der beste Vorschlag, eine Seite zu löschen.

## Mein Fazit

Wenn ich das für mich zusammenfasse: Die Website optimiert sich nicht wirklich selbst. Agenten sammeln Hinweise, bereiten Änderungen vor und messen nach. Was ein gutes Ergebnis ist, legen weiterhin Menschen fest.

Anfangen würde ich klein. Ein Signal, ein messbares Ziel, eine Sorte von Änderungen, die ohne Freigabe live gehen darf. Wenn das trägt, kommt das nächste dazu.

Der Relaunch-Kuchen fällt damit vielleicht aus. Dafür stimmt die Website auch am Tag danach noch.
