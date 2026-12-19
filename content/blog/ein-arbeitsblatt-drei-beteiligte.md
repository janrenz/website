---
title: "Ein Arbeitsblatt, drei Beteiligte"
date: 2026-12-19
draft: false
description: "Eine Demo im KI-CollabHub: Eine Lehrkraft bittet ihren Agenten um ein Arbeitsblatt, lädt einen Kollegen ein, kommentiert statt neu zu prompten und druckt am Ende zwei PDFs mit KI-Kennzeichnung. Mit Video und einem Blick darauf, was dabei im Hintergrund passiert."
summary: "Wie entsteht ein Arbeitsblatt, wenn Mensch und Agent im selben Dokument arbeiten statt im Chatfenster? Ich zeige es an einem nachgestellten Durchlauf: Agent baut den Entwurf, ein Kollege schreibt mit, ein Kommentar ersetzt den nächsten Prompt, und auf dem gedruckten Blatt steht, was die KI beigetragen hat."
tags: ["KI", "Agentic AI", "MCP", "Schule", "Lehrkräfte", "Teamarbeit"]
translationKey: "one-worksheet-three-contributors"
heroImage: "/img/blog/arbeitsblatt-demo/papier-hell.webp"
heroImageDark: "/img/blog/arbeitsblatt-demo/papier-dunkel.webp"
heroImageHover: "/img/blog/arbeitsblatt-demo/papier-hell-hover.webp"
heroImageDarkHover: "/img/blog/arbeitsblatt-demo/papier-dunkel-hover.webp"
heroAlt: "Diorama aus gefaltetem Papier in Marineblau, Eisblau, Signalrot und Cremeweiß: An einem niedrigen Tisch legt ein Papierroboter einen Streifen auf ein großes Arbeitsblatt aus Papierblöcken. Eine Lehrkraft aus Papier zeigt auf das Blatt, ein zweiter Lehrer kommt von rechts dazu. Über ihnen schwebt eine leere Sprechblase, daneben steht ein kleiner Papierdrucker mit einem ausgedruckten Blatt."
---

> These: Ein gutes Arbeitsblatt mit KI entsteht nicht im Chat, sondern im Dokument. Dort kann die Lehrkraft zusehen, eingreifen, eine Kollegin dazuholen – und der Agent arbeitet mit, statt Text zum Kopieren zu liefern.

So entstehen heute viele Arbeitsblätter mit KI: Die Lehrkraft fragt im Chat. Die Antwort kopiert sie nach Word. Dort formatiert sie, löscht, ergänzt. Dann geht die Datei per Mail an die Kollegin aus der Parallelklasse. Die schickt eine zweite Fassung zurück. Wer welche Zeile geschrieben hat, weiß am Ende niemand mehr. Und ob die KI beteiligt war, steht nirgends.

In [„Die Arbeit gehört nicht ins Chatfenster“](/blog/arbeit-gehoert-nicht-ins-chatfenster/) habe ich den KI-CollabHub vorgestellt und angekündigt: Als Nächstes kommen Lerneinheiten. Die sind jetzt da. Statt sie zu beschreiben, zeige ich einen ganzen Durchlauf – vom ersten Satz an den Agenten bis zum gedruckten Blatt.

## Die Demo: vom Auftrag bis zum PDF

{{< video src="/video/arbeitsblatt-demo.mp4" poster="/images/video-posters/arbeitsblatt-demo/poster.webp" label="Demo: Ein Arbeitsblatt entsteht im KI-CollabHub mit Lehrkraft, Kollege und Agent" note="Video ohne Ton, 2:21 Minuten. Links der Chat mit dem Agenten, darunter alles, was im Hintergrund passiert." >}}

Die Personen sind erfunden: Jana Beispiel unterrichtet Mathematik in einer 6. Klasse. Ihr Agent arbeitet in ihrem Auftrag. Tim Muster ist ihr Kollege. Das Thema: Brüche vergleichen, 20 Minuten.

<aside class="jr-infobox">
  <p class="jr-infobox-label">Transparenz</p>
  <strong class="jr-infobox-title">So ist die Demo entstanden</strong>
  <p>Der Durchlauf ist nachgestellt. Er lief auf einer lokalen Installation des KI-CollabHub mit erfundenen Personen und Inhalten. Die Schritte des Agenten hat ein Skript ausgelöst – über genau die MCP-Schnittstelle, die auch Claude, Nod oder ein Agent in Buzz nutzen. Die Browserfenster von Jana und Tim sind echte Aufnahmen in Echtzeit. Der Chat links ist für das Video nachgebaut. Eingefügt habe ich nur die zwei Pausen mit Erklärungen.</p>
</aside>

## Der Agent schreibt nicht in den Chat, sondern ins Arbeitsblatt

Jana schreibt ihrem Agenten einen Satz, so wie sie ihn einer Kollegin sagen würde. Der Agent antwortet im Chat nur kurz und schickt einen Link. Die eigentliche Arbeit macht er woanders: im Dokument, das Jana gleichzeitig offen hat.

<figure class="jr-contained-figure">
  <img class="jr-contain-image" src="/img/blog/arbeitsblatt-demo/ueberblick.webp" alt="Standbild aus dem Video. Links oben der Chat: Jana Beispiel bittet um ein Arbeitsblatt „Brüche vergleichen“, der Buzz-Agent antwortet mit einem Link. Links unten eine dunkle Spalte „Im Hintergrund“ mit Werkzeugaufrufen wie create, einheit_edit set_meta und mehrmals add_block. Rechts Janas Browserfenster mit der Lerneinheit, in der gerade neue Blöcke erscheinen.">
</figure>

Die dunkle Spalte im Video zeigt, was dabei passiert. Der Agent legt die Lerneinheit an. Dann füllt er den Kopf: Fach, Klassenstufe, Lernziele. Danach setzt er Block für Block: Einstieg, Erklärung, Merksatz, einen Hinweis nur für Lehrkräfte und vier Übungen. Das sind zwölf Werkzeugaufrufe in rund 30 Sekunden. Jana sieht jeden neuen Block erscheinen.

Nach jedem Schritt prüft der KI-CollabHub die Einheit gegen sein Lehrmodell. Am Anfang meldet er noch „Fach fehlt“ und „Noch kein Lernziel“. Der Agent sieht diese Hinweise in der Antwort und arbeitet sie ab. Am Ende steht da: keine offenen Punkte.

Jeder Block trägt sichtbar das Etikett „KI-Entwurf“. Das ist mir wichtig. Ein Entwurf ist ein Angebot, keine fertige Unterrichtsstunde.

## Einen Kollegen dazuholen ist ein Klick, kein Mailanhang

Jana teilt das Arbeitsblatt mit Tim. Er öffnet es in seinem eigenen Browser. Oben sehen beide, wer gerade im Dokument ist.

<figure class="jr-contained-figure">
  <img class="jr-contain-image" src="/img/blog/arbeitsblatt-demo/zwei.webp" alt="Standbild aus dem Video mit zwei Browserfenstern nebeneinander: links Janas Bildschirm, rechts Tims Bildschirm, beide zeigen dieselbe Lerneinheit „Brüche vergleichen“. Oben in beiden Fenstern stehen die Avatare JB und TM. Tim schreibt gerade den Einstieg um, darunter die Unterzeile „Tim schreibt den Einstieg um: Schokolade statt Pizza. Jana sieht es sofort.“">
</figure>

Tim findet das Pizza-Beispiel im Einstieg abgegriffen und schreibt es um: Schokoladentafel statt Pizza. Jana sieht die Änderung sofort. Der Block heißt danach nicht mehr „KI-Entwurf“, sondern „KI, überarbeitet“. Ein Mensch hat den Entwurf angefasst, und das bleibt erkennbar.

Es gibt keine zweite Fassung, keinen Anhang und keine Frage, welcher Stand gilt. Es gibt ein Dokument.

## Ein Kommentar ist der bessere Prompt

Jana fällt auf: Für schwächere Lernende fehlt ein leichter Einstieg in die Übungen. Sie könnte dem Agenten im Chat einen neuen Prompt schreiben. Sie macht etwas anderes. Sie hinterlässt einen Kommentar im Dokument – so wie sie es bei einer Kollegin tun würde.

<figure class="jr-contained-figure">
  <img class="jr-contain-image" src="/img/blog/arbeitsblatt-demo/kommentar.webp" alt="Bildschirmfoto der Lerneinheit mit geöffneter Kommentarspalte. Unten Janas Kommentar „Bitte noch eine leichtere Aufgabe für schwächere Lernende, ganz am Anfang der Übung.“, darüber die Antwort des Buzz-Agenten: „Erledigt: Aufgabe 1 ist jetzt eine leichtere Einstiegsaufgabe (Niveau Basis) mit Hilfe zum Aufklappen.“ Links in der Gliederung stehen jetzt fünf Aufgaben.">
</figure>

Im Chat schreibt sie nur: „Hab dir einen Kommentar dagelassen.“ Der Agent liest die Einheit. Dabei bekommt er die offenen Kommentare mit und sieht, dass Jana und Tim gerade im Dokument sind. Er ergänzt eine leichtere Aufgabe mit einer Hilfe zum Aufklappen und schiebt sie an den Anfang der Übung. Dann antwortet er im Kommentar. Tims Schokoladen-Einstieg lässt er stehen.

Warum ich das besser finde als einen neuen Prompt? Der Kommentar hängt an der Stelle, um die es geht. Tim sieht ihn auch. Und später ist nachvollziehbar, warum Aufgabe 1 so aussieht, wie sie aussieht.

## Das Blatt ist sofort ausprobiert

Mit einem Klick wechselt Jana in die Ansicht „Lernende“. Dort sieht sie das Blatt so, wie ein Kind aus der 6b es sehen würde – und kann die Aufgaben lösen.

<figure class="jr-contained-figure">
  <img class="jr-contain-image" src="/img/blog/arbeitsblatt-demo/lernende.webp" alt="Bildschirmfoto der Ansicht „Lernende“. Aufgabe 2 fragt „Welcher Bruch ist größer?“ mit den Antworten 2/5 und 2/7. Gewählt ist 2/7, daneben in Rot „Mehr Teile heißt: kleinere Stücke.“ und „Noch nicht richtig.“ Darunter Aufgabe 3, ein Lückentext mit „Setze < oder > ein.“">
</figure>

Wer bei „2/5 oder 2/7?“ die 2/7 wählt, bekommt nicht nur ein „falsch“. Die Rückmeldung benennt den Denkfehler: Mehr Teile heißt kleinere Stücke. Der Agent hat diese typische Fehlvorstellung beim Anlegen der Aufgabe gleich mit hinterlegt. In der Ansicht „Lehrkraft“ sieht Jana dann alle Lösungen und den didaktischen Hinweis.

## Auf dem Papier steht, was die KI gemacht hat

Am Ende braucht Jana Papier. Ein Klick auf „PDF“ erzeugt das Arbeitsblatt für die Klasse, ein zweiter die Lehrkraftfassung mit Hinweis und Lösungen. Gesetzt wird beides vom selben Druckdienst, den auch Pansophia nutzt.

<figure class="jr-contained-figure">
  <img class="jr-contain-image" src="/img/blog/arbeitsblatt-demo/lehrkraftfassung.webp" alt="Erste Seite der Lehrkraftfassung als PDF: Kopfzeile „Mathematik · Klasse 6 · 20 Minuten · Lehrkraftfassung“, Titel „Brüche vergleichen“, Untertitel „Wer bekommt mehr?“, ein Kasten mit Lernzielen, der Einstieg mit der Schokoladentafel, Erklärung, Merksatz, ein violetter Kasten „Für die Lehrkraft · Didaktik“ und die ersten Aufgaben mit gestufter Hilfe.">
</figure>

Am Ende jedes Blatts steht eine KI-Kennzeichnung. In der Demo lautet sie: „9 von 9 Blöcken wurden mit KI erzeugt, davon 1 von Menschen überarbeitet.“ Niemand muss daran denken, sie einzufügen. Sie ergibt sich aus der Arbeit im Dokument.

Dazu kommt das Protokoll. Dort steht jede Änderung: wer, was, in welchem Dokument. Beim Agenten steht dabei, für wen er gearbeitet hat. Und ein eigenes Symbol zeigt, wenn ein Agent gearbeitet hat, während ein Mensch im Dokument war.

## Warum ich das entspannter finde

Drei Dinge machen für mich den Unterschied:

- **Kein Kopieren aus dem Chat.** Der Agent schreibt direkt in das Arbeitsblatt, das die Lehrkraft offen hat. Formatieren, zusammenführen, nachbessern entfällt.
- **Menschen bleiben am Steuer.** Einladen, umschreiben, kommentieren: Das fühlt sich an wie die Arbeit mit einer Kollegin, nicht wie die Bedienung eines Automaten. Der Agent hat dabei nie mehr Rechte als die Person, für die er arbeitet.
- **Alles ist gekennzeichnet.** KI-Entwurf, überarbeitet, Protokoll mit „für wen“ – bis aufs gedruckte Blatt. Das schafft Vertrauen bei Kolleginnen, Eltern und Schulleitung.

Ehrlich gesagt gehört auch dazu: Die Demo zeigt den glatten Weg. Der Agent kann sich irren, und eine Lehrkraft muss jeden Entwurf lesen, bevor er in die Klasse geht. Das ändert kein Werkzeug. Aber ein Werkzeug kann es leichter machen, genau hinzuschauen. Und Lerneinheiten sind im KI-CollabHub noch neu. Einiges wird sich in den nächsten Wochen noch ändern.

## Mein Fazit

Wenn ich das für mich zusammenfasse: Die Frage lautet nicht, ob eine KI ein Arbeitsblatt schreiben kann. Das kann sie längst. Die spannendere Frage lautet, wie Lehrkräfte dabei die Kontrolle behalten, ohne mehr Arbeit zu haben.

Meine Antwort nach dieser Demo: indem Mensch und Agent am selben Ort arbeiten. Der Agent liefert den Entwurf. Die Lehrkraft entscheidet – und holt sich dazu, wen sie braucht.
