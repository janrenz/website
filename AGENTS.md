# AGENTS.md

Hinweise für KI-Agenten (z. B. Claude Code), die an diesem Repository arbeiten.

## Projekt

Persönlicher Blog von Jan Renz, gebaut mit [Hugo](https://gohugo.io/) und dem Theme
[Congo](https://github.com/jpanther/congo). Deployment erfolgt automatisch über
`.github/workflows/hugo.yml` nach GitHub Pages, sobald auf `master` gepusht wird.
Live-URL: https://janrenz.de

Blogbeiträge liegen unter `content/blog/`, jeweils als deutsche (`*.md`) und
englische (`*.en.md`) Version mit gemeinsamem `translationKey` im Frontmatter.

## Schreibstil

Beim Entwerfen oder Überarbeiten von Beiträgen unter `content/blog/` gilt Jans persönlicher
Schreibstil, dokumentiert im Skill `.claude/skills/janrenz-schreibstil/SKILL.md`: kurze,
klare Sätze statt Schachtelsätzen, Ich-Perspektive, Thesen-Überschriften, Belege statt vager
Behauptungen, Nutzende vor Kennzahlen.

## Social-Media-Veröffentlichung neuer Blogbeiträge

Wenn ein neuer Blogbeitrag unter `content/blog/` hinzugefügt (oder ein bestehender
Entwurf veröffentlicht) wird, soll der Agent passende Ankündigungstexte für
**LinkedIn** und **Bluesky** entwerfen. Es gibt in diesem Repo keine API-Anbindung
oder Secrets für Social-Media-Plattformen — der Agent postet nicht automatisch,
sondern erstellt die Texte als Vorschlag, den der Nutzer manuell (oder über ein
eigenes Tool) veröffentlicht.

**Bluesky-Account:** `janrenz.eurosky.social`

### Inhalt ableiten

Für den Ankündigungstext werden aus dem Frontmatter des Beitrags verwendet:
- `title` – Kernaussage/Aufhänger
- `summary` bzw. `description` – Kurzfassung des Inhalts
- `tags` – als Grundlage für Hashtags
- Permalink: `https://janrenz.de/blog/<slug>/` (deutsche Version) bzw.
  `https://janrenz.de/en/blog/<slug>/` (englische Version)

### LinkedIn

- Ton: sachlich-persönlich, wie in den Beiträgen selbst (kein Marketing-Sprech).
- Länge: ca. 3–6 Zeilen Fließtext, danach Leerzeile, dann der Link zum Beitrag.
- 1–3 thematisch passende Hashtags am Ende (z. B. aus den `tags` des Beitrags),
  keine Hashtag-Wüste.
- Eine kurze Frage oder These zum Einstieg funktioniert gut, um Diskussion
  anzuregen.
- Emojis sparsam bis gar nicht einsetzen.

### Bluesky (Account: janrenz.eurosky.social)

- Zeichenlimit beachten (300 Zeichen inkl. Link).
- Kompakter, direkter Ton als bei LinkedIn.
- Link zum Beitrag immer mit anhängen (zählt bei Bluesky als ca. 23 Zeichen,
  unabhängig von der tatsächlichen Länge).
- Höchstens 1–2 Hashtags, nur wenn sie wirklich präzise passen.
- Bei Bedarf als kurzer Thread (2–3 Posts), wenn eine Kernaussage mehr Kontext
  braucht als in einen Post passt.

### Ablauf für den Agenten

1. Neuen bzw. geänderten Blogbeitrag identifizieren (Frontmatter lesen).
2. Je einen Textvorschlag für LinkedIn und für Bluesky erstellen (deutsche
   Sprachversion des Beitrags als Basis, sofern vorhanden).
3. Beide Texte dem Nutzer im Chat zur Freigabe vorlegen, inklusive Link.
4. Nach Freigabe: Texte unverändert übernehmen bzw. auf Wunsch anpassen. Der
   Agent veröffentlicht nicht selbstständig, sondern übergibt die fertigen
   Texte zur manuellen Veröffentlichung.

## Bildstil: 3D-Papier (seit Dezember 2026)

Alle Titelbilder der Blogbeiträge sind **Dioramen aus gefaltetem Papier**
(Origami/Papercraft): klare Falzkanten, geschichtete Papierebenen, weiches
Studiolicht mit sanften Papierschatten, matte Papierstruktur, viel Weißraum,
**kein Text** im Bild. Farbwelt: Navy `#0b1f3a`, Signalrot `#d72638` als
Akzent, Eisblau und warmes Cremeweiß.

Jeder Beitrag hat **vier Bilder: hell, dunkel und je einen Hover-Zustand**
(Jans Vorgabe: neue Bilder immer mit Mouseover), als WebP
(1600 px, `cwebp -q 80`) neben den übrigen Bildern des Beitrags:

| Datei | Frontmatter |
|---|---|
| `papier-hell.webp` | `heroImage` |
| `papier-dunkel.webp` | `heroImageDark` |
| `papier-hell-hover.webp` | `heroImageHover` |
| `papier-dunkel-hover.webp` | `heroImageDarkHover` |

`layouts/partials/jr/hero-img.html` blendet die Dunkel-Variante im dunklen
Modus und den Hover-Zustand beim Darüberfahren ein; dazu neigt sich jede
Karte leicht in 3D. Der Hover-Zustand ist eine kleine Handlung im selben
Bild (Tür leuchtet auf, Schublade öffnet sich, Karten fliegen weiter), nie
ein anderes Motiv, sonst springt das Überblenden. Auf Geräten ohne Maus
(Handy, Tablet) löst `assets/js/scroll-hover.js` denselben Zustand beim
Scrollen aus, sobald ein Bild durch die Bildschirmmitte läuft; der Avatar
zwinkert dort ab und zu.

**Bewegung reduzieren** (`prefers-reduced-motion: reduce`) schaltet alles ab:
kein Schweben, Neigen, Zoomen, Überblenden, kein Hover-Bild, kein
Scroll-Auslöser, kein weiches Scrollen. Der Block steht am Ende von
`custom.css`; neue Animationen dort mit abdecken.

Erzeugt werden die Bilder mit dem Skill `gemini-image` (janrenz/skills),
Modell `gemini-3.1-flash-image`. Bewährte Prompts:

- **Hell** (neues Motiv beschreiben oder ein Bild als `--ref` umsetzen):
  „Handcrafted 3D folded-paper diorama (origami / papercraft): every object
  built from crisp folded and cut paper with visible creases, layered paper
  planes, soft studio lighting and gentle realistic paper shadows, shallow
  depth of field, tactile matte paper texture. Color world: deep navy blue
  (#0b1f3a), signal red (#d72638) accents, light ice blue and warm off-white
  paper. Clean, calm, editorial, lots of negative space, absolutely no text,
  no labels, no letters, no logos. 16:9. Background: light warm off-white
  paper.“ plus eine konkrete Bildidee zur These des Beitrags.
- **Dunkel** (`--ref` = helles Bild): „Same folded-paper diorama, identical
  composition, objects and camera angle, but as a night/dark-mode version:
  the background and base paper become deep midnight navy (#0b1020 to
  #0b1f3a), objects keep their paper colors slightly dimmed, light ice-blue
  paper edges catch a soft cool rim light, signal red accents glow subtly
  like small lamps. No text. 16:9.“
- **Hover** (`--ref` = jeweilige Variante): „Edit this folded-paper diorama:
  keep EVERYTHING identical (composition, camera, every object position,
  colors, lighting, background) and change only this one detail: …“

Ergebnis immer ansehen: Text im Bild (z. B. Farbcodes) → neu erzeugen.
Der `heroAlt` beschreibt das Bild als Papierdiorama.

**Seitenfarben passend dazu** (`assets/css/custom.css`): hell ein kühles
Weiß mit Eisblau-Schimmer, dunkel Nacht-Navy (`#0b1224`) mit Signalrot als
Akzent. Keine warmen Braun-/Orangetöne mehr (das frühere „Greek Noir“ ist
ersetzt).

**Avatar** (`static/img/avatar/papier-*.webp`, Startseite): derselbe Papier-Look,
hell/dunkel, schwebt leicht und zwinkert beim Darüberfahren. `jan_avatar.jpg`
(Kopfzeile, Autorbox) ist die helle Papier-Fassung.
