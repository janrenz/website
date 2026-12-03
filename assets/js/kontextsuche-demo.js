/* Prototyp „Kontextsuche für Bildungsmedien“ für den Beitrag
   „Sind Mediatheken ein Auslaufmodell?“.
   Läuft komplett im Browser, mit illustrativen Beispieldaten. Kein Backend, kein Tracking. */
(function () {
  "use strict";

  // Illustrative Beispieldaten. Titel, Quellen und Lizenzen sind erfunden,
  // aber so gewählt, wie sie in echten Sammlungen typischerweise vorkommen.
  var ITEMS = [
    { id: "res-101", title: "Wie Pflanzen aus Licht Zucker machen", type: "Video", min: 6, grade: [7, 9], subject: "Biologie",
      kw: ["fotosynthese", "licht", "zucker", "chlorophyll", "pflanzen"], phases: ["einstieg", "erarbeitung"],
      license: { label: "CC BY-SA 4.0", open: true, available: true }, source: "Schulfernsehen",
      a11y: { subtitles: true } },
    { id: "res-102", title: "Fotosynthese: Lichtreaktion und Calvin-Zyklus im Detail", type: "Video", min: 24, grade: [11, 13], subject: "Biologie",
      kw: ["fotosynthese", "lichtreaktion", "calvin", "chloroplast"], phases: ["erarbeitung"],
      license: { label: "Landeslizenz", open: false, available: true }, source: "Landesmediathek",
      a11y: { subtitles: true } },
    { id: "res-103", title: "Experiment: Wasserpest im Licht", type: "Experiment", min: 20, grade: [6, 9], subject: "Biologie",
      kw: ["fotosynthese", "experiment", "sauerstoff", "licht", "pflanzen", "wasserpest"], phases: ["einstieg"],
      license: { label: "CC BY 4.0", open: true, available: true }, source: "OER-Community",
      a11y: { easy: true } },
    { id: "res-104", title: "Simulation: Lichtstärke und Fotosyntheserate", type: "Simulation", min: 15, grade: [8, 11], subject: "Biologie",
      kw: ["fotosynthese", "licht", "simulation", "co2", "kohlenstoffdioxid"], phases: ["erarbeitung"],
      license: { label: "CC BY 4.0", open: true, available: true }, source: "Hochschul-OER",
      a11y: { easy: true } },
    { id: "res-105", title: "Arbeitsblatt: Aufbau eines Laubblatts", type: "Arbeitsblatt", min: 20, grade: [7, 8], subject: "Biologie",
      kw: ["blatt", "laubblatt", "pflanzen", "fotosynthese", "spaltöffnung"], phases: ["erarbeitung", "sicherung"],
      license: { label: "CC BY-SA 4.0", open: true, available: true }, source: "Landesbildungsserver",
      a11y: { text: true } },
    { id: "res-106", title: "Fotosynthese in einfacher Sprache: Lesetext mit Bildern", type: "Lesetext", min: 15, grade: [5, 8], subject: "Biologie",
      kw: ["fotosynthese", "pflanzen", "licht", "zucker"], phases: ["erarbeitung"],
      license: { label: "CC BY 4.0", open: true, available: true }, source: "OER-Community",
      a11y: { easy: true, text: true } },
    { id: "res-107", title: "Quiz: Grundbegriffe der Fotosynthese", type: "Interaktive Übung", min: 10, grade: [7, 9], subject: "Biologie",
      kw: ["fotosynthese", "quiz", "chlorophyll"], phases: ["sicherung"],
      license: { label: "Verlag, Landeslizenz", open: false, available: true }, source: "Bildungsverlag",
      a11y: { text: true } },
    { id: "res-108", title: "Lückentext: Die Fotosynthese-Gleichung", type: "Interaktive Übung", min: 10, grade: [8, 10], subject: "Biologie",
      kw: ["fotosynthese", "gleichung", "co2", "sauerstoff"], phases: ["sicherung"],
      license: { label: "CC BY-SA 4.0", open: true, available: true }, source: "OER-Community",
      a11y: { text: true } },
    { id: "res-109", title: "Was brauchen Pflanzen zum Wachsen?", type: "Interaktive Übung", min: 10, grade: [3, 4], subject: "Sachunterricht",
      kw: ["pflanzen", "licht", "wasser", "wachsen"], phases: ["sicherung"],
      license: { label: "CC BY 4.0", open: true, available: true }, source: "Landesbildungsserver",
      a11y: { easy: true, text: true } },
    { id: "res-110", title: "Grundlagen der Fotografie: Licht und Belichtung", type: "Video", min: 12, grade: [9, 12], subject: "Kunst",
      kw: ["fotografie", "licht", "belichtung", "kamera"], phases: ["erarbeitung"],
      license: { label: "CC BY 4.0", open: true, available: true }, source: "Schulfernsehen",
      a11y: { subtitles: true } },
    { id: "res-111", title: "Vorlesung: Photosystem II und Strukturbiologie", type: "Video", min: 85, grade: [13, 13], subject: "Biologie",
      kw: ["fotosynthese", "photosystem", "protein", "strukturbiologie"], phases: ["erarbeitung"],
      license: { label: "CC BY-NC 4.0", open: true, available: true }, source: "Hochschul-OER",
      a11y: { subtitles: false } },
    { id: "res-112", title: "Erklärvideo Fotosynthese mit Gebärdensprache", type: "Video", min: 7, grade: [6, 9], subject: "Biologie",
      kw: ["fotosynthese", "licht", "pflanzen", "chlorophyll"], phases: ["einstieg", "erarbeitung"],
      license: { label: "CC BY 4.0", open: true, available: true }, source: "Landesmediathek",
      a11y: { subtitles: true, dgs: true } },
    { id: "res-113", title: "Infografik: Der Kohlenstoffkreislauf", type: "Grafik", min: 5, grade: [8, 10], subject: "Biologie",
      kw: ["co2", "kohlenstoff", "kreislauf", "fotosynthese", "atmung"], phases: ["erarbeitung"],
      license: { label: "CC BY 4.0", open: true, available: true }, source: "Landesbildungsserver",
      a11y: { easy: true } },
    { id: "res-114", title: "Podcast: Warum sind Blätter grün?", type: "Audio", min: 9, grade: [7, 10], subject: "Biologie",
      kw: ["chlorophyll", "blatt", "licht", "fotosynthese", "farbe"], phases: ["einstieg"],
      license: { label: "CC BY 4.0", open: true, available: true }, source: "Schulfernsehen",
      a11y: { transcript: true } },
    { id: "res-115", title: "Unterrichtsentwurf: Fotosynthese in der Doppelstunde", type: "Unterrichtsentwurf", min: 90, grade: [8, 8], subject: "Biologie",
      kw: ["fotosynthese", "unterrichtsentwurf", "doppelstunde"], phases: ["einstieg", "erarbeitung", "sicherung"],
      license: { label: "Verlag, Einzelkauf", open: false, available: false }, source: "Bildungsverlag",
      a11y: { text: true } },
    { id: "res-116", title: "Pflanzen im Klassenzimmer: Keimversuch mit Kresse", type: "Experiment", min: 25, grade: [3, 6], subject: "Biologie",
      kw: ["pflanzen", "experiment", "keimung", "kresse", "licht"], phases: ["einstieg"],
      license: { label: "CC BY 4.0", open: true, available: true }, source: "OER-Community",
      a11y: { easy: true } }
  ];

  var PHASES = [
    { key: "einstieg", label: "Einstieg" },
    { key: "erarbeitung", label: "Erarbeitung" },
    { key: "sicherung", label: "Sicherung" }
  ];
  var SYNONYMS = { photosynthese: "fotosynthese", kohlendioxid: "co2", versuch: "experiment", blätter: "blatt" };
  var STOP = ["und", "der", "die", "das", "mit", "für", "ein", "eine", "zum", "zur", "von"];

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function tokens(q) {
    return q.toLowerCase().split(/[^a-zäöüß0-9]+/).filter(function (t) {
      return t.length > 2 && STOP.indexOf(t) < 0;
    }).map(function (t) { return SYNONYMS[t] || t; });
  }

  function topicScore(item, toks) {
    var n = 0;
    toks.forEach(function (t) {
      var hit = item.kw.some(function (k) { return k === t || (t.length >= 4 && (k.indexOf(t) === 0 || t.indexOf(k) === 0)); })
        || item.title.toLowerCase().indexOf(t) >= 0;
      if (hit) n += 1;
    });
    return n;
  }

  function gradeLabel(g) {
    return g[0] >= 13 ? "Hochschule" : g[0] === g[1] ? "Kl. " + g[0] : "Kl. " + g[0] + "–" + g[1];
  }

  // Bewertet ein Medium gegen den Kontext. Liefert Score, Gründe und Ausschlussgründe.
  function evaluate(item, ctx, toks) {
    var t = topicScore(item, toks);
    if (!t) return null;
    var r = { item: item, score: t * 3, why: [], blockers: [] };
    var isText = !!item.a11y.text;
    var isAV = item.type === "Video" || item.type === "Audio";

    if (item.subject !== "Biologie") r.blockers.push("anderes Fach (" + item.subject + ")");

    var g = ctx.grade, a = item.grade[0], b = item.grade[1];
    if (g >= a && g <= b) { r.score += 4; r.why.push("passt zu Klasse " + g); }
    else {
      var d = Math.min(Math.abs(g - a), Math.abs(g - b));
      if (d <= 1) { r.score += 1; r.why.push("knapp neben der Klassenstufe (" + gradeLabel(item.grade) + ")"); }
      else r.blockers.push(a >= 13 ? "Hochschulniveau" : "ausgelegt für " + gradeLabel(item.grade));
    }

    if (item.min > 30) r.blockers.push("zu lang für die Doppelstunde (" + item.min + " min)");

    if (!item.license.available) r.blockers.push("nicht in deinem Lizenzpaket (" + item.license.label + ")");
    else if (ctx.oer && !item.license.open) r.blockers.push("nicht offen lizenziert (" + item.license.label + ")");
    else if (item.license.open) { r.score += 1; r.why.push("offen lizenziert (" + item.license.label + ")"); }
    else r.why.push("über die Landeslizenz nutzbar");

    if (ctx.subtitles && isAV) {
      if (item.a11y.subtitles) { r.score += 2; r.why.push("mit Untertiteln"); }
      else if (item.a11y.transcript) { r.score += 2; r.why.push("mit Transkript"); }
      else r.blockers.push("keine Untertitel");
    }
    if (item.a11y.dgs) { r.score += ctx.subtitles ? 2 : 0; r.why.push("mit Gebärdensprache"); }

    if (ctx.easy) {
      if (item.a11y.easy) { r.score += 3; r.why.push(isText ? "in einfacher Sprache" : "kommt mit wenig Text aus"); }
      else if (isText) r.blockers.push("nicht in einfacher Sprache");
    }

    if (item.type === "Experiment") { r.score += 5; r.why.push("passt zu deinem Vorhaben: Einstieg über ein Experiment"); }

    if (ctx.used && item.id === "res-105") r.blockers.unshift("schon in deiner Sammlung, wird nicht doppelt vorgeschlagen");

    return r;
  }

  function run(ctx) {
    var toks = tokens(ctx.query);
    var all = ITEMS.map(function (i) { return evaluate(i, ctx, toks); }).filter(Boolean);
    var ok = all.filter(function (r) { return !r.blockers.length; }).sort(function (x, y) { return y.score - x.score; });
    var out = all.filter(function (r) { return r.blockers.length; });
    var picked = {}, plan = [], gaps = [];
    PHASES.forEach(function (p) {
      var hit = ok.filter(function (r) { return r.item.phases.indexOf(p.key) >= 0 && !picked[r.item.id]; })[0];
      if (hit) { picked[hit.item.id] = true; plan.push({ phase: p, r: hit }); }
      else { plan.push({ phase: p, r: null }); gaps.push(p); }
    });
    var more = ok.filter(function (r) { return !picked[r.item.id]; }).slice(0, 3);
    return { toks: toks, all: all, ok: ok, out: out, plan: plan, gaps: gaps, more: more };
  }

  function meta(item) {
    var bits = [item.type, item.min ? item.min + " min" : null, gradeLabel(item.grade), item.license.label, item.source];
    return bits.filter(Boolean).map(esc).join(" · ");
  }

  function renderMediathek(ctx) {
    var toks = tokens(ctx.query);
    var hits = ITEMS.map(function (i) { return { i: i, s: topicScore(i, toks) }; })
      .filter(function (h) { return h.s > 0; })
      .sort(function (x, y) { return y.s - x.s || (y.i.id < x.i.id ? -1 : 1); });
    var h = '<div class="ks-mt">';
    h += '<div class="ks-mt-filters" aria-hidden="true"><span>Fach ▾</span><span>Klasse ▾</span><span>Medientyp ▾</span><span>Lizenz ▾</span></div>';
    h += '<p class="ks-count"><strong>' + hits.length + " Treffer</strong> für „" + esc(ctx.query) + "“, sortiert nach Relevanz</p>";
    if (!hits.length) h += '<p class="ks-empty">Keine Treffer. Probier „Fotosynthese“ oder „Pflanzen Licht Experiment“.</p>';
    h += '<ol class="ks-mt-list">';
    hits.forEach(function (x) {
      h += '<li><span class="ks-thumb" data-type="' + esc(x.i.type) + '"></span><div><span class="ks-title">' + esc(x.i.title) + '</span><span class="ks-meta">' + meta(x.i) + "</span></div></li>";
    });
    h += "</ol>";
    h += '<p class="ks-callout">Die Mediathek weiß nicht, wer sucht. Klasse, Vorhaben, Lizenzlage, Barrierefreiheit: alles musst du selbst filtern und prüfen. Und jede Suche beginnt wieder bei null.</p>';
    return h + "</div>";
  }

  function renderKontext(ctx) {
    var res = run(ctx);
    if (!res.all.length) return '<p class="ks-empty">Keine Treffer. Probier „Fotosynthese“ oder „Pflanzen Licht Experiment“.</p>';
    var h = '<p class="ks-count">' + ITEMS.length + " Medien aus 6 Sammlungen geprüft · <strong>" + res.ok.length + " passen</strong> · " + res.out.length + " aussortiert, jeweils mit Begründung</p>";
    h += '<div class="ks-plan">';
    res.plan.forEach(function (p) {
      h += '<div class="ks-phase"><span class="ks-phase-label">' + esc(p.phase.label) + "</span>";
      if (p.r) {
        h += '<div class="ks-card"><span class="ks-title">' + esc(p.r.item.title) + '</span><span class="ks-meta">' + meta(p.r.item) + "</span>";
        h += '<ul class="ks-why">' + p.r.why.map(function (w) { return "<li>" + esc(w) + "</li>"; }).join("") + "</ul></div>";
      } else {
        h += '<div class="ks-card ks-gap"><span class="ks-title">Lücke: Hierfür gibt es in den angebundenen Sammlungen nichts Passendes.</span>';
        h += '<span class="ks-meta">Die Suche sagt das offen, statt irgendetwas anzuzeigen.</span>';
        h += renderPrompt(ctx, p.phase, res) + "</div>";
      }
      h += "</div>";
    });
    h += "</div>";
    if (res.more.length) {
      h += '<details class="ks-more"><summary>Weitere passende Medien (' + res.more.length + ")</summary><ul>";
      res.more.forEach(function (r) { h += "<li><strong>" + esc(r.item.title) + "</strong><br><span class=\"ks-meta\">" + esc(r.why.join(" · ")) + "</span></li>"; });
      h += "</ul></details>";
    }
    if (res.out.length) {
      h += '<details class="ks-more"><summary>Aussortiert, mit Begründung (' + res.out.length + ")</summary><ul>";
      res.out.forEach(function (r) { h += "<li><strong>" + esc(r.item.title) + "</strong><br><span class=\"ks-meta\">" + esc(r.blockers.join(" · ")) + "</span></li>"; });
      h += "</ul></details>";
    }
    return h;
  }

  function renderPrompt(ctx, phase, res) {
    var basis = res.ok.slice(0, 2).map(function (r) { return "  - " + r.item.title + " [" + r.item.id + ", " + r.item.license.label + "]"; }).join("\n");
    var needs = [];
    if (ctx.easy) needs.push("einfache Sprache");
    if (ctx.subtitles) needs.push("barrierearm");
    var p = "Erstelle eine " + phase.label + "s-Aufgabe (ca. 10 Minuten) zum Thema „" + ctx.query + "“\n" +
      "für Klasse " + ctx.grade + (needs.length ? ", " + needs.join(", ") : "") + ".\n" +
      "Nutze ausschließlich diese Quellen als fachliche Grundlage:\n" + (basis || "  - (keine)") + "\n" +
      "Markiere das Ergebnis als KI-generiert, verlinke die Quellen\n" +
      "und übernimm deren Lizenzbedingungen.";
    return '<details class="ks-prompt"><summary>Lücke mit generativer KI schließen</summary><p class="ks-meta">Die Sammlung liefert die Grundlage, das Modell nur die Form. Übergabe an ein Modell deiner Wahl:</p><pre><code>' + esc(p) + "</code></pre></details>";
  }

  function renderMcp(ctx) {
    var res = run(ctx);
    var needs = [];
    if (ctx.subtitles) needs.push("untertitel");
    if (ctx.easy) needs.push("einfache_sprache");
    var req = {
      jsonrpc: "2.0", id: 7, method: "tools/call",
      params: { name: "search_learning_resources", arguments: {
        query: ctx.query,
        context: { subject: "Biologie", grade: ctx.grade, phases: ["einstieg", "erarbeitung", "sicherung"],
          needs: needs, license: ctx.oer ? "open_only" : "licensed_ok", exclude: ctx.used ? ["res-105"] : [] }
      } }
    };
    var payload = {
      plan: res.plan.filter(function (p) { return p.r; }).map(function (p) {
        return { phase: p.phase.key, id: p.r.item.id, title: p.r.item.title, license: p.r.item.license.label, source: p.r.item.source, why: p.r.why };
      }),
      gaps: res.gaps.map(function (p) { return { phase: p.key, hint: "generate_from_sources" }; }),
      excluded: res.out.length
    };
    var resp = { jsonrpc: "2.0", id: 7, result: { structuredContent: payload } };
    var h = '<p class="ks-count">Derselbe Dienst, ohne Oberfläche. Diesen Aufruf setzt ein Agent ab: der KI-Assistent der Lehrkraft, ein Lernmanagementsystem oder ein Planungswerkzeug.</p>';
    h += '<div class="ks-tools"><span>tools/list</span><code>search_learning_resources</code><code>get_resource</code><code>explain_fit</code><code>get_curriculum_context</code></div>';
    h += '<div class="ks-json"><div><span class="ks-json-label">Anfrage des Agenten</span><pre><code>' + esc(JSON.stringify(req, null, 2)) + "</code></pre></div>";
    h += '<div><span class="ks-json-label">Antwort der Kontextsuche</span><pre><code>' + esc(JSON.stringify(resp, null, 2)) + "</code></pre></div></div>";
    return h;
  }

  function init(root) {
    var state = { tab: "mediathek" };
    var q = root.querySelector("[data-ks=query]");
    var outEl = root.querySelector("[data-ks=out]");
    function ctx() {
      return {
        query: (q.value || "").trim() || "Fotosynthese",
        grade: parseInt(root.querySelector("[data-ks=grade]").value, 10),
        subtitles: root.querySelector("[data-ks=subtitles]").checked,
        easy: root.querySelector("[data-ks=easy]").checked,
        oer: root.querySelector("[data-ks=oer]").checked,
        used: root.querySelector("[data-ks=used]").checked
      };
    }
    function render() {
      var c = ctx();
      outEl.innerHTML = state.tab === "mediathek" ? renderMediathek(c) : state.tab === "kontext" ? renderKontext(c) : renderMcp(c);
      root.querySelectorAll("[data-ks-tab]").forEach(function (b) {
        var on = b.getAttribute("data-ks-tab") === state.tab;
        b.setAttribute("aria-selected", on ? "true" : "false");
      });
      root.classList.toggle("ks-context-off", state.tab === "mediathek");
    }
    root.querySelectorAll("[data-ks-tab]").forEach(function (b) {
      b.addEventListener("click", function () { state.tab = b.getAttribute("data-ks-tab"); render(); });
    });
    root.querySelectorAll("[data-ks-preset]").forEach(function (b) {
      b.addEventListener("click", function () { q.value = b.getAttribute("data-ks-preset"); render(); });
    });
    root.querySelectorAll("select, input").forEach(function (el) {
      el.addEventListener(el.tagName === "INPUT" && el.type === "search" ? "input" : "change", render);
    });
    root.querySelector("form").addEventListener("submit", function (e) { e.preventDefault(); render(); });
    render();
  }

  function boot() { document.querySelectorAll("[data-ks-demo]").forEach(init); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
