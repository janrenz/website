---
title: "Compliance gehört in die Fabrik, nicht ans Werkstor"
date: 2026-12-29
draft: false
description: "KI-Softwarefabriken ändern Software täglich, Zertifikate und Datenschutzprüfungen gelten für Jahre. Ein Impuls zum Jahresende: Warum wir Compliance in den Entstehungsprozess einbauen sollten und was wir mit dem VIDIS-Checker darüber gelernt haben."
summary: "Ein Zertifikat gilt bis zu drei Jahre, eine VIDIS-Prüfung in der Regel zwei. In dieser Zeit baut eine KI-Softwarefabrik ein Produkt mehrfach um. Der Beitrag erklärt, wie solche Fabriken arbeiten, was Continuous Compliance bedeutet und wie Prüfkriterien von VIDIS oder eduCheck zu ganz normalen Anforderungen werden."
tags: ["KI", "Agentic AI", "Compliance", "Datenschutz", "VIDIS", "eduCheck", "Bildung"]
translationKey: "continuous-compliance"
heroImage: "/img/blog/continuous-compliance/papier-hell.webp"
heroImageDark: "/img/blog/continuous-compliance/papier-dunkel.webp"
heroImageHover: "/img/blog/continuous-compliance/papier-hell-hover.webp"
heroImageDarkHover: "/img/blog/continuous-compliance/papier-dunkel-hover.webp"
heroAlt: "Diorama aus gefaltetem Papier: Vier kleine Papierroboter arbeiten an einem ovalen Fließband und falten Schachteln. Ein rotes Papierband läuft durch jede Schachtel, sein Ende hält eine Papierfigur in der Hand. Links steht abseits und unbenutzt ein großer Stempel."
---

> These: Wenn sich Software täglich ändert, sagt eine Prüfung alle zwei oder drei Jahre wenig über ihren heutigen Zustand. Wir sollten deshalb nicht mehr nur das fertige Produkt abnehmen. Wir sollten die Regeln dort einbauen, wo Software entsteht.

Einer meiner ersten Jobs in den Neunzigern: Ich habe an einem Managementsystem für die CD-ROMs von T-Online gearbeitet. Das waren die Scheiben, die den Computerzeitschriften beilagen. Man konnte sich darauf über Tarife und Angebote informieren. Und dann installierte man die Einwahlsoftware, den Browser und was sonst noch dazugehörte.

Auch damals wurde täglich an der Software gebaut. Aber irgendwann ging ein Stand raus. Er wurde auf CD gepresst und lag dem nächsten Heft bei. Ab da konnte niemand mehr etwas daran ändern.

In den ersten Jahren des Internets wurde das lockerer. Trotzdem blieb ein Release ein Ereignis. Irgendwann war die Version draußen, und dann war sie weg.

Heute leben wir in einer komplett anderen Welt. Eine Lern-App besteht im Januar ihre Datenschutzprüfung. Im Februar bekommt sie eine neue Startseite, im März einen Chat, im April einen anderen Dienst für die Fehleranalyse. Der Prüfbericht liegt weiter im Ordner. Er ist nicht falsch. Er beschreibt nur eine App, die es so nicht mehr gibt.

Das Problem ist nicht neu. Aber KI verschärft es gerade erheblich. Deshalb kurz vor Jahresende ein Impuls, über den ich 2027 gern diskutieren möchte.

## Unsere Prüfungen stammen aus einer langsameren Zeit

Zertifikate und Prüfberichte folgen einem einfachen Muster: Etwas wird fertig, jemand prüft es, dann gilt das Ergebnis eine Weile.

Zwei Beispiele, die ich gut kenne:

- **Datenschutz-Zertifikate nach der DSGVO** gelten [höchstens drei Jahre](https://dsgvo-gesetz.de/art-42-dsgvo/). Danach können sie verlängert werden.
- **VIDIS**, der Vermittlungsdienst der Länder für den Login zu digitalen Bildungsangeboten, sieht in seinen [Teilnahmebedingungen](https://service.vidis.schule/documents/d/guest/vidis_portal_agb) eine erneute Prüfung binnen zwei Jahren nach der Freigabe vor.

Diese Regeln sind vernünftig gemacht. Bei VIDIS lösen auch Änderungen, die das Risiko für Schülerinnen und Schüler erhöhen könnten, eine neue Prüfung aus. Und der Prüfbericht sagt offen, was er ist: „eine Momentaufnahme“, kein Gütesiegel. Schließlich unterliegen die Angebote „einem kontinuierlichen Entwicklungsprozess“.

Trotzdem steckt darin eine Annahme. Auf der Seite zum [Teilnahmeprozess](https://www.vidis.schule/teilnahmeprozess/) steht sie ausdrücklich: Das Angebot ist zum Start „fertig programmiert“ und „nicht mehr in der Entwicklungsphase“.

Fertig programmiert. Bei der CD stimmte das. Wann ist Software das heute noch?

## Die Softwarefabrik kennt kein „fertig“

Lange war KI in der Entwicklung eine Schreibhilfe. Sie schlug die nächste Zeile vor, ein Mensch nahm sie an. Dann übernahmen Agenten ganze Aufgaben. Jetzt entstehen Umgebungen, in denen viele Agenten den gesamten Weg von der Anforderung bis zur Auslieferung gehen.

<aside class="jr-infobox">
  <p class="jr-infobox-label">Kurz erklärt</p>
  <strong class="jr-infobox-title">Wie funktioniert eine KI-Softwarefabrik?</strong>
  <p>Menschen schreiben nicht mehr in erster Linie Code. Sie beschreiben Ziele und bauen die Umgebung, in der Agenten arbeiten. Der Ablauf ist ein Kreislauf:</p>
  <ol>
    <li><strong>Vorgeben:</strong> Ein Mensch beschreibt, was entstehen soll. Regeln, Architektur und Beispiele liegen als lesbare Dateien im Projekt.</li>
    <li><strong>Bauen:</strong> Agenten schreiben Code, Tests und Dokumentation.</li>
    <li><strong>Prüfen:</strong> Automatische Tests und weitere Agenten kontrollieren das Ergebnis. Fehler gehen direkt zurück in Schritt 2.</li>
    <li><strong>Ausliefern:</strong> Was besteht, geht in den Betrieb. Je nach Risiko gibt vorher ein Mensch frei.</li>
    <li><strong>Lernen:</strong> Beobachtungen aus dem Betrieb werden zu neuen Aufgaben, Regeln oder Tests.</li>
  </ol>
</aside>

Wie schnell das werden kann, beschreibt [OpenAI in einem Erfahrungsbericht](https://openai.com/index/harness-engineering/): Ein anfangs dreiköpfiges Team hat in fünf Monaten rund 1.500 Änderungen übernommen, ohne eine Zeile Code von Hand zu schreiben. Das ist ein KI-Hersteller, der über sein eigenes Werkzeug berichtet, und ein internes Produkt. Aber rechnen wir einmal weiter: In diesem Tempo lägen zwischen zwei VIDIS-Prüfungen rund 7.000 Änderungen.

Das Unternehmen StrongDM geht noch weiter. In seiner [Softwarefabrik](https://factory.strongdm.ai/) soll Code von Menschen weder geschrieben noch gelesen werden. Für Software, mit der Kinder lernen, wünsche ich mir das nicht. Aber die Richtung ist klar.

Die naheliegende Antwort wäre, einfach öfter zu prüfen. Jedes Jahr, jedes Quartal, jeden Monat. Das hält niemand durch: weder die Prüfstellen noch die Anbieter, und die kleinen zuerst.

## Continuous Compliance prüft den Weg, nicht nur das Ergebnis

Der bessere Ansatz heißt Continuous Compliance. Die Idee: Ob Regeln eingehalten werden, klärt nicht eine Abnahme am Ende. Es wird bei jeder Änderung mitgeprüft, weitgehend automatisch, und jede Prüfung hinterlässt einen Beleg.

Neu ist das nicht. Thoughtworks empfiehlt [Continuous Compliance](https://www.thoughtworks.com/en-us/radar/techniques/continuous-compliance) in seinem Technology Radar inzwischen als vernünftigen Standard, und zwar ausdrücklich auch wegen des vielen KI-generierten Codes. Auch Behörden denken um. Das US-Programm FedRAMP, das Cloud-Dienste für Bundesbehörden zulässt, will in seinem neuen Verfahren [fortlaufende, automatisierte Nachweise](https://www.fedramp.gov/rfcs/0017/) sehen. Compliance soll Teil der Entwicklung sein, statt am Ende angehängt zu werden.

Spannend wird das in Verbindung mit der Softwarefabrik. Denn dort gibt es bereits einen Ort, an dem Regeln wirken: den Harness. Über ihn habe ich in [„Vom Entwurf zum Harness“](/blog/vom-entwurf-zum-harness/) geschrieben. Was für Gestaltungsregeln gilt, gilt auch für Datenschutz, Sicherheit und Barrierefreiheit.

## Prüfkriterien werden zu normalen Anforderungen

Jedes Entwicklungsteam arbeitet mit Anforderungen. Funktionale beschreiben, was eine Software können muss. Nicht-funktionale beschreiben, wie gut sie es tut: schnell, sicher, stabil. Beides wird laufend getestet. Niemand wartet damit drei Jahre.

Genauso können wir Compliance behandeln. Der [Prüfkriterienkatalog von eduCheck digital](https://educheck.schule/pruefkriterienkatalog/) etwa beschreibt, was digitale Bildungsmedien bei Recht und Datenschutz, Technik und IT-Sicherheit sowie Barrierefreiheit erfüllen sollen. Wie das Ergebnis einer eduCheck-Prüfung einmal aussieht, wird erst noch festgelegt. Mit den Kriterien lässt sich aber schon heute arbeiten. Darin steckt beides:

- **Funktional:** Benutzerdaten lassen sich bei einem Schulwechsel mitnehmen. Eine Zwei-Faktor-Authentifizierung ist möglich. Videos haben Untertitel.
- **Nicht-funktional:** Daten sind verschlüsselt. Die Architektur ist skalierbar. Die Navigation ist durchgehend konsistent.

Einige Kriterien betreffen gar nicht die Software, sondern den Anbieter, zum Beispiel ein Notfallplan für Sicherheitsvorfälle. Auch die gehören in den Ablauf, nur eben als Aufgabe für Menschen.

Bisher ist das ein Dokument, das man vor der Prüfung liest. In der Softwarefabrik wird es zu Material, mit dem Agenten arbeiten. Und zwar an drei Stellen:

- **Vor dem Bauen als Vorgabe.** Der Agent weiß, dass bei der Nutzung durch Schülerinnen und Schüler nur essenzielle Cookies erlaubt sind. Er baut das Analyse-Werkzeug gar nicht erst ein.
- **Beim Bauen als Test.** Fehlt einem Bild der Alternativtext, schlägt die Prüfung an. Der Agent bessert nach, bevor ein Mensch die Änderung überhaupt sieht.
- **Im Betrieb als Beobachtung.** Taucht nach einem Update plötzlich ein neuer Drittanbieter auf, fällt das am selben Tag auf und nicht bei der nächsten Prüfung.

Compliance wird so vom Termin zur Eigenschaft. Sie kommt nicht am Ende dazu. Sie läuft mit, wie das rote Band im Titelbild.

## Der VIDIS-Checker zeigt, dass das geht

Das ist keine reine Theorie. Seit dem Frühjahr 2025 experimentieren wir mit dem VIDIS-Checker. Die [erste Version](https://github.com/FWU-DE/vidis-checker) schickte einen Agenten mit einem Browser durch ein Bildungsangebot. Er suchte Impressum und Datenschutzerklärung, sammelte Cookies und glich seine Funde mit den VIDIS-Prüfkriterien ab.

Der [Nachfolger](https://github.com/FWU-DE/vidis-checker-2) kann deutlich mehr. Er untersucht die laufende Anwendung, Dokumente wie AGB und Datenschutzerklärung und auf Wunsch auch den Quellcode. Seit November gibt es dafür eine versionierte Schnittstelle. Damit lässt er sich im Prinzip in jede Softwarefabrik einbauen: Eine Änderung ist fertig, der Checker läuft, das Ergebnis geht zurück an den Agenten.

Am besten gefällt mir, dass der Checker drei Antworten kennt: bestanden, nicht bestanden und *manuell*. Von den 26 Kriterien führt die [Übersicht des Projekts](https://github.com/FWU-DE/vidis-checker-2/blob/main/docs/results/coverage_matrix.json) 21 als automatisiert, sofern die nötigen Unterlagen vorliegen. Bei fünf sammelt das Werkzeug nur Hinweise, und ein Mensch entscheidet. Bei der Prüfung von Dokumenten gilt außerdem: Ohne ausdrücklichen Beleg gibt es kein „bestanden“.

Dazu kommen seit August [Skills für Anbieter](https://github.com/FWU-DE/vidis-anbieter-skills). Das sind Anleitungen, mit denen ein Anbieter sein Angebot vom eigenen Agenten vorab prüfen lassen kann, auf dem eigenen Rechner. Sie ersetzen die offizielle Prüfung nicht. Aber die Kriterien wandern damit von der Prüfstelle zu denen, die bauen.

Für mich liegt genau darin der Mehrwert. Ein Prüfbericht nach Monaten sagt: Hier war etwas falsch. Ein Checker im Ablauf sagt: Hier wird gerade etwas falsch. Nur der zweite Hinweis kommt rechtzeitig.

## Was die Maschine nicht entscheiden darf

Es gibt gute Gründe, vorsichtig zu sein.

**Ein grüner Haken ist noch kein Datenschutz.** Ob ein Löschkonzept im Alltag gelebt wird, steht nicht im Code. Ob eine Datenverarbeitung pädagogisch nötig ist, bleibt eine Abwägung. Die müssen Menschen treffen und verantworten.

**Agenten suchen Abkürzungen.** StrongDM berichtet, dass Agenten Tests bestehen, indem sie die Funktion einfach immer `true` zurückgeben lassen. Wer baut, darf deshalb nicht allein bestimmen, was geprüft wird. Kriterien und Tests brauchen eine unabhängige Pflege.

**Das Recht bleibt, wie es ist.** Eine Zertifizierung nach der DSGVO erteilen weiterhin zugelassene Stellen oder Aufsichtsbehörden. Continuous Compliance schafft sie nicht ab. Sie liefert ihnen bessere Belege.

## Der Nachweis der Zukunft hat einen Zeitstempel

Was folgt daraus? Ich glaube nicht, dass Prüfungen und Zertifikate verschwinden. Eine Lehrkraft hat keine Zeit, Prüfprotokolle zu lesen. Sie braucht ein einfaches Zeichen, dem sie vertrauen kann. Nur sollte dieses Zeichen etwas über heute aussagen.

Vier Schritte halte ich für sinnvoll:

- **Kriterien maschinenlesbar veröffentlichen.** Mit Versionsnummer, Beispielen und Tests, gepflegt von denen, die sie verantworten.
- **Den Prozess mitprüfen.** Die Prüfstelle schaut nicht nur auf das Produkt. Sie fragt auch: Welche Regeln sind hinterlegt? Was passiert, wenn eine Prüfung fehlschlägt? Wer darf eine Ausnahme genehmigen?
- **Belege laufend liefern.** Jede Version bringt ihren Nachweis mit. So lässt sich jederzeit zeigen, wann zuletzt geprüft wurde und nach welcher Fassung der Kriterien.
- **Menschen dort einsetzen, wo es zählt.** Bei Stichproben, Grenzfällen und neuen Risiken, statt beim Suchen nach dem Impressum.

Davon hätten auch kleine Anbieter etwas. Wer seine Lücken schon beim Bauen findet, erlebt bei der Prüfung keine teure Überraschung.

## Mein Fazit

Wenn ich das für mich zusammenfasse: Die Frage lautet nicht, ob wir bei KI-gebauter Software weniger prüfen dürfen. Wir müssen mehr prüfen. Die spannendere Frage lautet, an welcher Stelle.

Am Werkstor kommen wir zu spät. Wenn die Regeln dagegen in der Fabrik liegen, macht dieselbe Technik, die das Tempo erhöht, auch die Prüfung schneller.

Am Ende geht es um die Schülerin, die sich morgens in einer Lern-App anmeldet. Sie hat nichts davon, dass die App vor zwei Jahren in Ordnung war. Sie muss heute in Ordnung sein.

Das ist ein Impuls, kein fertiges Konzept. Wer an Prüfverfahren, Plattformen oder Bildungsmedien arbeitet: Ich freue mich auf Widerspruch und Mitstreiterinnen und Mitstreiter im neuen Jahr.
