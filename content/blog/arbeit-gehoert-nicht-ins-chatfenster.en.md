---
title: "Work Does Not Belong in the Chat Window"
date: 2026-12-18
draft: false
description: "KI-CollabHub is a shared workspace for people and agents: texts, spreadsheets, slides, apps and databases that any agent can work on via MCP – whatever the model and whatever the client. Why this frees me from depending on a single frontend or provider."
summary: "When we work with AI, our results often stay in one provider's chat history. With KI-CollabHub I turn that around: the work lives in shared documents, and Claude, Nod, custom agents or Buzz join in via MCP. This post walks through the concept with screenshots – from two agents in the same text to the log of which agent changed what on whose behalf."
tags: ["AI", "Agentic AI", "MCP", "Sovereignty", "Teamwork", "Tools"]
translationKey: "work-does-not-belong-in-the-chat-window"
heroImage: "/img/blog/ki-collabhub/papier-hell.webp"
heroImageDark: "/img/blog/ki-collabhub/papier-dunkel.webp"
heroImageHover: "/img/blog/ki-collabhub/papier-hell-hover.webp"
heroImageDarkHover: "/img/blog/ki-collabhub/papier-dunkel-hover.webp"
heroAlt: "Folded-paper diorama in navy, ice blue and off-white: in the middle stands a table with one large shared sheet showing a spreadsheet, lines of text and a slide frame with a red dot. Two paper figures and two paper robots work on it together. Behind them stand four open doors of different shapes, each with a dotted line leading to the table."
---

> Thesis: As long as my work lives in a provider's chat history, it belongs to that provider to some degree. Only when results live in a shared document that any agent can work on do model and interface become interchangeable.

A concept takes shape in a chat with Claude. Someone on the team builds the matching spreadsheet with a different assistant. The slides come from a third tool. In the end there are three versions in three histories. Copying happens via the clipboard. And anyone who wants to know which version counts asks in the team chat.

This is not the problem of a single product. It is a problem of place. We leave the work where it was created: in one provider's window.

With KI-CollabHub I am currently trying out a different way. It is still in beta, but already running at [collabhub.pansophia.de](https://collabhub.pansophia.de). In this post I describe the concept behind it.

## A chat history is a poor place for work

A chat is good for conversations. It is not much good for results. I described this in [“Agents Need More Than a Chat”](/en/blog/agents-brauchen-mehr-als-einen-chat/). Back then it was about extending Buzz with tickets, spreadsheets and slides.

Since then I see a second problem. Every major AI product brings its own artifacts: canvas here, artifacts there, projects and files somewhere else. They are often well made. But they live in their provider's frontend. When I switch models, I switch places too. Whatever I built there comes with me as a copy. Or not at all.

This is a quiet form of dependency. Nobody locks me in. But every switch costs effort, so I switch less often than would make sense. And the model landscape is anything but stable right now. In [“Lost in the Model Jungle”](/en/blog/modellwahl-braucht-infrastruktur/) I argued that the choice of model should fit the task. That only works if the work does not depend on the model.

## One shared place for people and agents

KI-CollabHub turns the relationship around. The work lives in documents that belong to nobody but the team. People open them in the browser. Agents join through an interface. Both see the same state, live.

<figure class="jr-contained-figure">
  <img class="jr-contain-image" src="/img/blog/ki-collabhub/arten.webp" alt="Screenshot of the overview in KI-CollabHub with four tiles: an app “Abstimmung” (vote), a slide deck “Jahresbericht 2026” (annual report), a spreadsheet “Anmeldezahlen” (sign-ups) with months and values, and a text “Protokoll Teamtreffen” (team meeting notes). Each tile shows a small preview and its kind.">
</figure>

So far there are these kinds:

- **Text** in Markdown, with a formatting toolbar and preview.
- **Spreadsheet** with around 140 Excel functions, charts, pivot analyses, colour scales and column filters. The calculation engine comes from Cloudflare OS and is licensed under Apache.
- **Slides** with themes that work like a slide master, and a PowerPoint export in which charts stay real, editable charts.
- **Apps**: small HTML applications like the artifacts in Claude, isolated in their own sandbox without network access.
- **Databases**, new as of today: typed fields, a table and a board view, and a page of its own for every entry. If you know Notion, you will feel at home.

<figure class="jr-contained-figure">
  <img class="jr-contain-image" src="/img/blog/ki-collabhub/datenbank.webp" alt="Screenshot of a database “Projekte” (projects) as a board with the columns Open, In progress and Done. The card “Website relaunch” is open: on the right are its fields status, owner, due date and cost, and below them a page of its own in Markdown listing the goals.">
</figure>

Learning units come next: sections with explanations, key takeaways and exercises that can be printed as a PDF worksheet or as a teacher's version.

The list matters less to me than the principle behind it. Every kind works the same for people and agents. What a person can do in the browser, an agent can do through tools. And vice versa.

## Every agent comes through the same door

Agents connect to KI-CollabHub via MCP.

<aside class="jr-infobox">
  <p class="jr-infobox-label">Quick explainer</p>
  <strong class="jr-infobox-title">MCP</strong>
  <p>The <a href="https://modelcontextprotocol.io/">Model Context Protocol</a> is an open standard through which AI programs use the tools of other services. A service describes once what it offers – such as “read text”, “replace section” or “set cells”. Any program that speaks MCP can then call these tools. More on this in <a href="/en/blog/drei-tueren-fuer-agenten/">“Three Doors for Agents”</a>.</p>
</aside>

For me this is the decisive point. KI-CollabHub has no favourite agent of its own. Any client that speaks MCP can join: Claude and Claude Code, Cursor, Nod by n8n, agents in Buzz or a script I write myself. Which model runs behind them does not matter.

This is what it looks like when two different agents work in the same text at the same time:

<figure class="jr-contained-figure">
  <img class="jr-contain-image" src="/img/blog/ki-collabhub/zwei-agenten-live.webp" alt="Screenshot of a test document “Konzept Projektwoche” (project week plan) in KI-CollabHub, Markdown on the left, preview on the right. At the top it says “Claude arbeitet …” and “Eigener Agent arbeitet …” (Claude is working, custom agent is working), next to the avatars of one person and two agents. In the text there are two coloured cursors labelled “Eigener Agent” and “Claude”.">
</figure>

Claude created the text, and a custom-built agent is adding the schedule. The person watching can step in at any time. Agents type visibly, step by step, instead of swapping out the whole document at once. That keeps what is happening easy to follow.

Programs that support MCP Apps get one more convenience: the document appears directly in the agent's chat. The chat then remains the interface. It is no longer the place where the work lives.

## Switching does not mean starting over

This is where the real freedom lies. If I find a different model better tomorrow, I connect it to KI-CollabHub and carry on. The text is still there. The spreadsheet still calculates. The comments are still in place. Nothing has to move, because nothing lived in the old provider's history.

The same goes for the frontend. Today I work in Claude, tomorrow in Nod, the day after in Buzz. The team sees the same state either way.

Two further decisions make sure KI-CollabHub itself does not become a new dependency:

- **Open formats.** Spreadsheets go in and out as xlsx and csv. Slides as pptx, texts as Markdown, apps as HTML, databases as csv. Learning units are to follow as YAML.
- **Open code, own operation.** The [code is public on GitHub](https://github.com/janrenz/collabhub). KI-CollabHub is self-hosted, not a service of a big provider.

I think this is the right order. Data in open formats first, then freedom of choice for model and interface. The other way round does not work.

## Trust comes from visibility

When several agents work in the same document, one question becomes pressing: who did what, and on whose behalf?

KI-CollabHub answers it on three levels. Live, you see who is writing where, person or agent. Afterwards, versions let you bring back any earlier state, and comments can be attached to specific passages. And there is a log:

<figure class="jr-contained-figure">
  <img class="jr-contain-image" src="/img/blog/ki-collabhub/protokoll.webp" alt="Screenshot of the log page (“Protokoll”) in KI-CollabHub. A legend distinguishes person, agent and together. Three entries for the test document “Konzept Projektwoche”: Claude on behalf of Jana Test with create and write, and above them a custom agent on behalf of Jana Test with insert, marked as together because a person was in the document.">
</figure>

Each line states: which agent, on behalf of which person, with which tool, in which document. On top of that there is a simple rule. An agent never has more rights than the person it works for. It sees only what they see and changes only what they may change.

For use within an organisation there are the usual things as well: sharing with individuals or the team, and public read-only links, optionally with a passcode and an expiry date. Org admins manage the people in their domain. They can suspend people, and their agents then immediately lose all rights too.

Especially for schools and public administration, I consider this more important than any new feature. Agents will only be accepted there if you can keep an eye on what they do.

## What is still open

KI-CollabHub is a beta, and you can tell. Some things are deliberately not there yet. Apps, for example, cannot be shared publicly, because they run code. Controlled access to external systems is planned but not built yet.

And self-hosting also means: running it yourself. Anyone who breaks free from dependence on a provider takes on responsibility for updates, security and data protection. I think that price is fair. But it is part of the deal.

## My conclusion

If I sum it up for myself: the question is not which model is the best right now. That changes every few months anyway. The more interesting question is where my work lives when I switch models.

If it lives in a chat history, I am tied down. If it lives in a shared document with open formats, I can choose. Then people and agents work on the same state, each with whatever tool fits at the moment.

That is exactly what I want to achieve with KI-CollabHub. Not another chat window. But a place where the work stays.
