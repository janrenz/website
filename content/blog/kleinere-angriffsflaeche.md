---
title: "Was ein Anbieter nicht hat, kann ihm niemand stehlen"
date: 2027-01-01
draft: false
description: "Sicherheitslücken werden immer schneller ausgenutzt, auch bei Lern-Apps. Wie Plattformen, Pseudonyme und vorgelagerte Anmeldung die Angriffsfläche verkleinern, wo ihre Grenzen liegen und was Anbieter jetzt brauchen."
summary: "Zwischen dem Bekanntwerden einer Sicherheitslücke und ihrer Ausnutzung lagen zuletzt im Mittel nur noch acht Tage. Kleine Anbieter von Lern-Apps können dieses Rennen kaum allein gewinnen. Der Beitrag zeigt, was Plattformen wie AIS und Datensparsamkeit mit VIDIS dagegen ausrichten und warum beides allein nicht reicht."
tags: ["Datenschutz", "IT-Sicherheit", "VIDIS", "AIS", "EdTech", "Bildung"]
translationKey: "kleinere-angriffsflaeche"
heroImage: "/img/blog/kleinere-angriffsflaeche/papier-hell.webp"
heroImageDark: "/img/blog/kleinere-angriffsflaeche/papier-dunkel.webp"
heroImageHover: "/img/blog/kleinere-angriffsflaeche/papier-hell-hover.webp"
heroImageDarkHover: "/img/blog/kleinere-angriffsflaeche/papier-dunkel-hover.webp"
heroAlt: "Diorama aus gefaltetem Papier: Ein roter Origami-Fuchs beugt sich über eine offene, dunkelblaue Schatztruhe. Darin liegen nur zwei unbeschriebene, hellblaue Karten. Rechts steht ein Schulkind mit Rucksack und hält ein rotes Papierherz in der Hand."
---

> These: Wir werden nicht jeden Angriff auf Lern-Apps verhindern. Aber wir können dafür sorgen, dass es dort immer weniger zu holen gibt. Dafür brauchen wir gemeinsame Plattformen, weniger Daten bei den Anbietern und echte Unterstützung für die, die Lern-Apps bauen.

Stellen wir uns einen kleinen Anbieter vor. Fünf Leute, eine gute Mathe-App, ein paar Hundert Schulen. Am Freitagnachmittag wird eine Lücke in einer Softwarebibliothek bekannt, die in der App steckt. Die Person, die sich darum kümmern müsste, ist bis übernächsten Montag im Urlaub.

Früher ging das meistens gut. Heute ist es ein Problem.

## Die Zeit zum Reagieren schrumpft

Laut BSI-Lagebericht 2026 vergingen im zweiten Quartal 2026 im Mittel [acht Tage](https://blog.isec7.com/de/bsi-lagebericht-2026-acht-tage-patch-management) zwischen dem Bekanntwerden einer Schwachstelle und ihrer ersten bekannten Ausnutzung. Im Berichtszeitraum bis Juni 2025 waren es noch 53 Tage. Gleichzeitig werden jeden Tag rund 160 neue Schwachstellen bekannt, 35 Prozent mehr als zuvor.

Die Sicherheitsfirma Mandiant misst anders und kommt in ihren [M-Trends 2026](https://cloud.google.com/blog/topics/threat-intelligence/m-trends-2026) zu einem noch unbequemeren Wert: minus sieben Tage. Im Mittel beginnt die Ausnutzung also, bevor es überhaupt ein Update gibt.

Bildung ist davon nicht ausgenommen. Zwei Beispiele:

- **PowerSchool**, Schulverwaltungssoftware aus den USA: Ende 2024 wurden Daten von [62,4 Millionen Schülerinnen und Schülern und 9,5 Millionen Lehrkräften](https://therecord.media/powerschool-data-breach-texas-lawsuit-ken-paxton) gestohlen. Die Zahlen gehen auf Angaben der Angreifer zurück. Eine Mehr-Faktor-Anmeldung gab es vor dem Vorfall nicht.
- **Canvas**, eine weit verbreitete Lernplattform: Im Mai 2026 bestätigte der Hersteller Instructure [einen Datenabfluss](https://www.bitdefender.com/en-gb/blog/hotforsecurity/canvas-data-breach-2026). Betroffen waren Namen, E-Mail-Adressen, Schülernummern und Nachrichten. Die Angreifer sprechen von 275 Millionen Personen, bestätigt ist das nicht.

Das sind große Unternehmen. Unser Anbieter mit fünf Leuten hat es noch schwerer. Was also tun? Schneller patchen, natürlich. Aber das allein ist ein Rennen, das man irgendwann verliert. Ich sehe zwei weitere Hebel.

## Hebel eins: Nicht jeder muss alles selbst absichern

Der erste Hebel ist der Plattformgedanke, wie wir ihn mit [AIS](https://ais.schule/fuer-medienanbieter) verfolgen, dem Adaptiven Intelligenten System der Länder. Anbieter docken an. Sie bringen ein, was sie am besten können: ihre Fachdomäne, ihre Expertise, ihre Inhalte. Die technische Infrastruktur stellt die Plattform.

Wichtig ist mir dabei die Wahlfreiheit. Anbieter entscheiden selbst, wie stark sie diese Infrastruktur nutzen. Die einen erstellen ihre Inhalte direkt im AIS. Andere bleiben bei ihren Systemen und binden sie über Schnittstellen an.

Für die Sicherheit ist das ein echter Gewinn. Anmeldung, Betrieb, Überwachung und Updates müssen dann nicht hundertmal gelöst werden. Sie werden einmal gelöst, und zwar von Leuten, deren Aufgabe genau das ist. Davon haben gerade kleine EdTechs etwas.

## Hebel zwei: Daten, die nicht da sind, fließen nicht ab

Der zweite Hebel ist Datensparsamkeit: Ein Anbieter bekommt nur die Daten, die seine App wirklich braucht. Für mich ist das eine der wirksamsten Sicherheitsmaßnahmen überhaupt. Schauen wir noch einmal auf Canvas: Namen und E-Mail-Adressen. Braucht eine Mathe-App die?

Meistens nicht. Genau hier setzt [VIDIS](https://www.vidis.schule/faq/) an, der Vermittlungsdienst der Länder zwischen Schul-Login und Bildungsangebot. Der Anbieter bekommt im Normalfall nur ein Pseudonym, das er selbst nicht auflösen kann. Die App erkennt Lernende wieder und merkt sich ihren Stand. Wer sie sind, weiß sie nicht.

Für mich ist VIDIS deshalb viel mehr als ein bequemer Login. Es verkleinert bei jedem angeschlossenen Anbieter die Beute.

Den Gedanken kann man weiterspinnen. Zwei Arbeitspakete bei VIDIS gehen genau in diese Richtung. An beiden wird bereits gearbeitet, zumindest in Teilen.

### Der Name erscheint nur im Browser

Eine Lehrkraft kann mit „Nutzer 7f3a“ nichts anfangen. Sie muss sehen, dass Mira bei den Brüchen hängt. Das ist einer der Gründe, doch wieder Klarnamen zu übertragen.

Die Idee der **browserbasierten Depseudonymisierung**: Der Anbieter liefert seine Seite mit Pseudonymen aus. Erst der Browser der Lehrkraft fragt die passenden Namen ab und setzt sie ein. Auf dem Bildschirm steht „Mira“. Auf dem Server des Anbieters steht weiter nur das Pseudonym.

Ganz ohne Haken ist das nicht. Auch der Code im Browser kommt vom Anbieter. Wird er manipuliert, könnte er Namen mitlesen. Die Anzeige muss deshalb gut abgeschottet sein. Aber ein Datenbankdiebstahl beim Anbieter verriete keine Namen mehr.

### Die Nachricht kommt an, die Adresse bleibt geheim

Das zweite Arbeitspaket ist die **datenschutzwahrende Kommunikation**. Viele Apps wollen Bescheid geben: neue Aufgabe, Feedback ist da. Dafür sammeln sie heute E-Mail-Adressen.

Nötig ist das nicht. Der Anbieter könnte seine Benachrichtigung an ein Pseudonym schicken. Das Identitätssystem des Landes kennt die Person dahinter und stellt zu, per E-Mail oder Messenger. Der Anbieter erfährt die Adresse nie. Sie kann ihm also auch niemand stehlen.

<aside class="jr-infobox">
  <p class="jr-infobox-label">Kurz erklärt</p>
  <strong class="jr-infobox-title">Anonym oder pseudonym?</strong>
  <p><strong>Anonym</strong> heißt: Niemand kann die Daten mit vertretbarem Aufwand noch einer Person zuordnen.</p>
  <p><strong>Pseudonym</strong> heißt: Der Name ist durch ein Kennzeichen ersetzt. Irgendwo gibt es aber eine Stelle, die beides wieder zusammenführen kann. Bei VIDIS liegt diese Möglichkeit nicht beim Anbieter.</p>
</aside>

## Eine zentrale Plattform ist auch ein großes Ziel

Zurück zum ersten Hebel, denn dort ist eine Frage offen. Wohin geht die Reise, wenn wir den Plattformgedanken zu Ende denken?

Man könnte auch die Lerndaten zentral speichern, etwa in einem gemeinsamen Learning Record Store. Das ist ein Speicher, in dem verschiedene Apps festhalten, was jemand gelernt hat. Für kleine EdTechs wäre das eine große Hilfe. Sie müssten selbst kaum noch sensible Daten halten.

Aber die Angriffsfläche verschwindet damit nicht. Sie zieht um. Aus vielen kleinen Zielen wird ein großes, und an dem lohnt sich der Aufwand. PowerSchool und Canvas zeigen ja gerade, was passiert, wenn sehr viele Schulen am selben System hängen.

Das spricht nicht gegen Plattformen. Ein gut betreutes System ist mir lieber als hundert schlecht betreute. Es spricht aber dafür, auch die Plattform datensparsam zu bauen: Namen und Lerndaten getrennt halten, Länder voneinander trennen, kurze Löschfristen setzen. Wer zentralisiert, muss sich fragen, was ein Angreifer im schlimmsten Fall mit einem einzigen Einbruch bekommt.

## Exkurs: Brüssel diskutiert, was ein Pseudonym wert ist

Während wir Pseudonyme als Schutz ausbauen, wird in Brüssel über ihren rechtlichen Status verhandelt. Es geht um den Digitalen Omnibus, mit dem die EU ihre Digitalgesetze vereinfachen will.

Die Kommission wollte die Definition personenbezogener Daten ändern. Wer eine Person nicht selbst identifizieren kann, für den wären die Daten nicht mehr personenbezogen. Auf dem Chaos Communication Congress Ende Dezember hat Max Schrems [das scharf kritisiert](https://www.heise.de/news/40C3-Datenschutz-koennte-unter-den-Omnibus-geraten-11572135.html). Pseudonym sei schließlich vieles, von der Geräte-ID bis zur Sozialversicherungsnummer. Fiele das alles aus der DSGVO, wäre das für ihn eine „absolute Entkernung“.

Der Rat der EU-Staaten hat im Oktober eine [andere Lösung](https://www.consilium.europa.eu/en/press/press-releases/2026/10/21/digital-rulebook-council-agrees-position-to-simplify-data-protection-privacy-and-cyber-reporting-rules/) vorgeschlagen. Die Definition bleibt, dafür soll ein eigener Artikel Pseudonyme regeln. Auch danach wären die Daten für jemanden, der die Person nicht identifizieren kann, nicht personenbezogen. Schrems überzeugt auch das nicht. Das Parlament hat sich noch nicht festgelegt. Geltendes Recht ist also nichts davon.

Ich bin kein Jurist, aber was das für Lern-Apps bedeuten könnte, beschäftigt mich. Ein Anbieter mit Pseudonymen könnte dann sagen: Die DSGVO betrifft mich nicht mehr. Für ein einzelnes Pseudonym mag das harmlos klingen. Kritisch wird es, wenn Daten zusammengeführt werden. Uhrzeiten, Schule, Klassenstufe, Lernstand, Gerätekennung: Jedes Stück für sich verrät wenig. Zusammen können sie auf ein einzelnes Kind zeigen.

Meine Haltung dazu ist klar: Auch wenn die Regeln am Ende lockerer ausgelegt werden, darf der Schutz nicht lockerer werden. Die DSGVO ist kein Selbstzweck. Sie schützt Menschen und ihre Daten, also alle Informationen, die zu ihnen gehören oder sich auf sie zurückführen lassen. Bei Kindern gilt das erst recht.

Datensparsamkeit ist für mich deshalb kein Weg, die DSGVO loszuwerden. Sie ist ein Weg, ihren Zweck besser zu erfüllen. Ein Pseudonym ist ein zusätzlicher Schutz und kein Freifahrtschein. Wer mit pseudonymen Daten von Schülerinnen und Schülern arbeitet, sollte sie weiter wie personenbezogene Daten behandeln. Egal, wie Brüssel entscheidet.

Bei VIDIS erschweren wir das Zusammenführen schon heute: Jeder Anbieter bekommt für dasselbe Kind ein anderes Pseudonym.

## Wer nicht angemeldet ist, kommt gar nicht erst an die App

Ein zweiter Gedanke, über den wir mehr reden sollten, betrifft die Abschottung. Heute steht fast jede Lern-App offen im Internet. Jeder kann die Anmeldeseite aufrufen, Schnittstellen abklopfen und nach bekannten Lücken suchen. Auch automatisiert, rund um die Uhr.

Muss das so sein? Man könnte die Reihenfolge umdrehen. Eine vorgelagerte Stelle prüft zuerst: Hat diese Person eine gültige Sitzung beim Identitätssystem ihres Landes? Wenn ja, wird die Verbindung zur App geöffnet. Wenn nein, sieht sie von der App nichts.

Das Prinzip ist in der IT-Sicherheit gut bekannt. Das US-Institut NIST beschreibt es als [Zero Trust](https://csrc.nist.gov/pubs/sp/800/207/final): Geprüft wird, bevor eine Sitzung zu einer Ressource überhaupt entsteht. Für unsere Mathe-App hieße das: Die Lücke vom Freitag ist immer noch da. Aber nicht mehr das ganze Internet kann sie erreichen.

Perfekt ist auch das nicht. Ein gestohlenes Schulkonto kommt weiterhin durch. Die vorgelagerte Stelle muss selbst sehr gut gesichert und immer verfügbar sein. Und Angebote, die bewusst ohne Anmeldung funktionieren, brauchen einen anderen Weg. Trotzdem: Der Schutz ist relativ gut gekapselt, und der Anbieter müsste seine App dafür kaum umbauen. Das gewinnt Zeit, und Zeit ist gerade das knappste Gut.

## Mein Fazit

Wenn ich das für mich zusammenfasse: Es gibt nicht die eine Lösung. Eine Plattform nimmt Anbietern Last ab, wird aber selbst zum Ziel. Pseudonyme machen die Beute kleiner, verhindern aber keinen Einbruch. Eine vorgelagerte Anmeldung hält viele fern, aber nicht alle. Gerade deshalb sollten wir alle drei parallel weiterentwickeln. Jede Maßnahme fängt etwas auf, das die andere durchlässt.

Und wir dürfen die Anbieter damit nicht allein lassen. Sie brauchen Unterstützung an drei Stellen:

- **Privacy und Security by Design**, also Datenschutz und Sicherheit ab der ersten Skizze und nicht kurz vor der Prüfung.
- **Technische Schutzmaßnahmen**, die man übernehmen kann: Vorlagen, fertige Bausteine und jemand, den man fragen darf.
- **Continuous Compliance**, damit nicht alle zwei Jahre geprüft wird, sondern bei jeder Änderung. Darüber habe ich in [„Compliance gehört in die Fabrik, nicht ans Werkstor“](/blog/continuous-compliance/) geschrieben.

Am Ende geht es um Mira. Ein Passwort kann sie ändern. Ihren Namen und ihre Lerngeschichte nicht. Am besten sind sie dort geschützt, wo sie gar nicht erst liegen.
