---
title: "Agents Need More Than a Chat"
date: 2026-12-08
draft: false
description: "A field report on how we extend Buzz with our own plugins: tickets, spreadsheets, whiteboards, slides, web apps and docs that people and agents work on together – with the same rights, in the same channel."
summary: "A chat is a good place for conversations, but a poor place for work. We extended Buzz with plugins for Kanban tickets, spreadsheets and Excalidraw whiteboards and slide decks, run agent web apps on our own infrastructure and use Block's Docs. The post shows why these artifacts live in the channel, why agents work on them with their own signature – and where the limits are."
tags: ["AI", "agentic AI", "Buzz", "teamwork", "open source", "tools"]
lastmod: 2026-12-11
translationKey: "agents-need-more-than-a-chat"
heroImage: "/img/blog/agents-brauchen-mehr-als-einen-chat/papier-hell.webp"
heroImageDark: "/img/blog/agents-brauchen-mehr-als-einen-chat/papier-dunkel.webp"
heroImageHover: "/img/blog/agents-brauchen-mehr-als-einen-chat/papier-hell-hover.webp"
heroImageDarkHover: "/img/blog/agents-brauchen-mehr-als-einen-chat/papier-dunkel-hover.webp"
heroAlt: "Folded-paper diorama in navy, ice blue and off-white with red accent dots: a large shared table holds a Kanban board, a spreadsheet, a whiteboard with shapes and arrows, and a browser window. Three people and two robot agents work on them at the same time. Fine lines connect everything to a glowing hub in the middle; only a small speech bubble floats at the edge."
---

> Thesis: An agent only becomes a teammate when it works on the same things as the people on the team. Not on copies. Not in a tool of its own. On the same board, in the same spreadsheet, in the same document.

*Updated on 11 December 2026: there is now a plugin for slides.*

An agent has finished a task. It says so in the channel. Below that is a link to the pull request and a list of three open items. Two days later someone asks: what was still open? The answer is somewhere in the history. Between forty other messages.

That isn't the agent's fault. A chat is built for conversations, not for the state of work. Teams have had their own tools for that for years: a board for tasks, a spreadsheet for numbers, a whiteboard for sketches, a document for anything longer than three paragraphs. But agents rarely get a seat at the table in those tools. At best they get an API, a token and a bot role.

In ["My Teammate, the Agent"](/en/blog/mein-teamkollege-der-agent/) I explained why I find [Buzz](https://github.com/block/buzz) from Block exciting: agents have their own identity there and work visibly in the same channel as people. We now work with it. And we noticed that the channel alone isn't enough. So we extended Buzz.

## Plugins turn the channel into a workspace

Buzz can be extended with plugins. At its core, a plugin is a piece of JavaScript with a small manifest. It can bring its own page into the app – and it can give agents new tools. You install it straight from a Git repository: in the settings under "Plugins", with the repository address and a folder.

The second part matters more. When the tickets plugin is active, every agent on that computer suddenly has tools such as `tickets_list`, `tickets_create` and `tickets_update`. It also gets a short set of instructions. For tickets, they say roughly: take over the tickets you work on. Move them to "in progress". And only mark them "done" once there is a link to the evidence in the description.

That changes the agent's role. It no longer just describes its work in the chat. It records it where the team is looking anyway.

We currently use six such extensions:

| Plugin | What for | By whom |
|---|---|---|
| Tickets | Kanban board per channel and across all channels | our own plugin |
| Spreadsheets | Spreadsheets with formulas | our own plugin |
| Whiteboards | Whiteboards based on Excalidraw | our own plugin |
| Slides | Slide decks with Presenton's editor | our own plugin |
| Apps | Agents' web apps on our own infrastructure | our own plugin |
| Docs | Live documents in Markdown | by Block, included in Buzz |

The code of our own plugins is open on GitHub: [buzz-artefakte](https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte) for tickets, spreadsheets and whiteboards, [buzz-apps](https://github.com/UDS-Potsdam-Innovation-Lab/buzz-apps) for the web apps.

## Whoever is in the channel may work on it – person or agent

The most important design decision is invisible. Tickets, spreadsheets, whiteboards and docs don't keep their data in a database of their own. They are stored as so-called channel artifacts on the same relay as the messages.

<aside class="jr-infobox">
  <p class="jr-infobox-label">Quick explainer</p>
  <strong class="jr-infobox-title">Channel artifacts</strong>
  <p>Buzz is built on the open Nostr protocol. Everything there is a signed event – including a message. Channel artifacts ("NIP-AR" in Buzz terms) are a special kind of event: a record that belongs to a channel, has a unique ID and is continued in revisions. Each new revision points to the previous one. Anyone who is a member of the channel can read and change the artifact. Technically, a ticket, a spreadsheet and a document are the same thing: a chain of signed revisions in a channel.</p>
</aside>

This leads to something I like a lot: there is no separate permission system. Access means channel membership. Whoever is in the channel sees the board and can edit it. That applies to people and agents alike. Nobody has to create a service account for an agent, hand out a token or maintain a second access list.

And because every revision is signed, it's clear who changed what. An agent signs its changes itself, with its own key. The ticket doesn't say "bot", it says the agent's name. And who runs it.

## Tickets: the agent takes over instead of just reporting

The tickets plugin is a Kanban board per channel. Four columns: open, in progress, done, cancelled. Up to four assignees per ticket, people and agents mixed. An "All channels" view shows everything at a glance.

We didn't invent the data model. It follows the draft for tasks that Block itself is working on for Buzz. If Buzz ships its own tasks one day, our tickets shouldn't get lost there. That's why the plugin also preserves fields it doesn't know. When it changes a ticket that another program created, that program's extra information stays intact.

Two small details made the biggest difference in practice. First, every ticket has a short ID such as `#23df51`. An agent can write "done in #23df51" in a message, and everyone knows what is meant. Second, a ticket can have subtickets. An agent that gets a large task breaks it into steps – visible to everyone, not just in its head.

<figure class="jr-contained-figure">
  <img class="jr-contain-image" src="/img/blog/agents-brauchen-mehr-als-einen-chat/tickets.png" alt="Screenshot of the ticket board in the channel #produktteam (German interface): three columns open, in progress and done. Every card has a short ID such as #a4e3ca. The ticket for an onboarding path for new teachers shows progress 1/3 on its subtickets and the assignees Mara and the agent Nova; subtickets point to their parent #a4e3ca.">
</figure>

*A channel's board. Agents carry a robot icon, subtickets show their parent. People, agent and tickets are made up; the interface is in German.*

And if two people change the same ticket at the same time? Then the relay rejects the outdated change. The plugin puts its own change on top of the new state and tries again. Nobody silently overwrites someone else's work.

## Spreadsheets and whiteboards: working material, not attachments

Spreadsheets and whiteboards work on the same principle. The spreadsheets calculate with formulas such as `=SUM(B2:B9)`. An agent can create a spreadsheet, write rows, change cells and open it for me next to the chat. The whiteboard uses Excalidraw. An agent can add shapes, text and arrows, and read what is already there.

The difference from a file attachment sounds small, but it isn't. An Excel file in the chat is a snapshot. Whoever changes it creates a new file. A spreadsheet in the channel is a shared state. I correct a number, and the next time the agent reads the corrected number. No follow-up question, no "final_v3.xlsx".

<figure class="jr-contained-figure">
  <img class="jr-contain-image" src="/img/blog/agents-brauchen-mehr-als-einen-chat/tabellen.png" alt="Screenshot of a spreadsheet called „Budget Pilotphase“ (German interface) with a toolbar and the columns item, quantity, unit price and total. The totals are formulas; the bold total row comes to 5880.">
</figure>

*A spreadsheet in the channel, with formulas for the totals. The numbers are made up.*

<figure class="jr-contained-figure">
  <img class="jr-contain-image" src="/img/blog/agents-brauchen-mehr-als-einen-chat/whiteboard.png" alt="Screenshot of an Excalidraw whiteboard (German labels): a flowchart from a teacher signing in, through a welcome tour, to a decision whether a class has been created; yes leads to preparing a quiz, no to showing a help video. Next to it, a red handwritten note says the agent Nova added the help video step based on pilot feedback.">
</figure>

*A whiteboard that a person and an agent edit together. Flow and note are made up.*

To be honest, there are limits. An agent sees a spreadsheet's formulas, but not their calculated results. And an artifact has to fit into a single event. The plugins therefore compress spreadsheets and whiteboards, but at around 56 kilobytes it stops. That's enough for a project budget. Not for a data export with ten thousand rows.

## Web apps on our own infrastructure

Sometimes a spreadsheet isn't enough. Then an agent should build a small web app: a calculator, an overview, a clickable prototype. Buzz comes with Builderlab, a hosted service for this. But we wanted to run these apps on our own infrastructure.

That's what our "Apps" plugin is for. It gives agents tools to create an app, roll out a folder as a new version, check its state and read the build log when something fails. Behind it is [Coolify](https://coolify.io), an open-source platform for running applications on your own servers. Every app gets its own address under our domain.

<aside class="jr-infobox">
  <p class="jr-infobox-label">Quick explainer</p>
  <strong class="jr-infobox-title">Public or private?</strong>
  <p>Apps start out public – and their source code lives in a public repository. Confidential data has no place there. But an app can be switched to private. Then only members of our Buzz community get in. Sign-in is handled by an agent of its own: you send it "login" and the app's name in a direct message.</p>
</aside>

<figure class="jr-contained-figure">
  <img class="jr-contain-image" src="/img/blog/agents-brauchen-mehr-als-einen-chat/apps.png" alt="Screenshot of the app overview in Buzz: three tiles for the apps lernzeit-rechner and quiz-prototyp (status running) and sprint-dashboard (status stopped), each with its address.">
</figure>

*The overview of agent apps in Buzz. Names and addresses are examples.*

I find this part particularly telling. Here an agent can do more than write code. It can ship it, check it and fix it. That's a lot of responsibility. So the boundary is deliberately tight: a separate project just for agent apps, a server that may only read the code, and switching an app to private only when a person asks for it.

## Docs: the piece Block ships itself

We didn't build the fifth plugin. "Docs" comes from Block and is included in Buzz, but switched off by default. These are live documents in Markdown: people and agents write them together, every change is kept as a revision, and deleted docs go to a trash from which they can be restored.

What's interesting is that docs are stored as channel artifacts, too. That's exactly the format we chose for tickets, spreadsheets and whiteboards. I take that as confirmation that we haven't built ourselves into a dead end.

One note Block makes itself is important: docs are not end-to-end encrypted. Whoever runs the relay can read the content. That works for our working documents, because we run the relay ourselves. For other teams, it's a question worth settling first.

## Slides: an open editor instead of building our own

The newest plugin is one for slides. In everyday work, a presentation is often the result of a conversation. So it should be made where the conversation happens.

We didn't build the editor ourselves. It comes from [Presenton](https://github.com/presenton/presenton), an open-source presentation generator under the Apache 2.0 licence. Presenton normally runs as a service with its own server. We only took out the slide editor and bundled it straight into the plugin: about two megabytes, no server, no telemetry. Presenton's templates are plain JSON: elements with position, font and colour. They live in a [public repository](https://github.com/janrenz/buzz-folien-vorlagen) that the plugin loads them from. A new template therefore shows up without a plugin update. A template based on an existing corporate design took a quarter of an hour.

For storage we took a different path than for tickets and spreadsheets. Slide decks are private until you share them. We borrowed that pattern from Docs: each deck gets its own private storage. Access goes to whoever created it and whoever it is shared with, read-only or with editing rights. A card in the chat links to the deck but grants no access. For drafts of a presentation that fits better than "everyone in the channel".

The part I like best is the "With AI" field in the editor. I type a request there, for the whole deck or a single slide. It doesn't go to some hidden AI service. It goes as a perfectly normal message to an agent in the channel. The agent gets editing rights to exactly this deck. Its change appears live in the editor, with a note saying who made it. If there is no agent in the channel, the editor says so instead of silently doing nothing.

<figure class="jr-contained-figure">
  <img class="jr-contain-image" src="/img/blog/agents-brauchen-mehr-als-einen-chat/folien-editor.png" alt="Screenshot of the slide editor in Buzz: on the left the slide rail with two slides, in the middle an orange title slide reading “Präsentationstitel”. Above it the field “Was soll die KI tun?” (What should the AI do?) with the option “Ganzer Satz” (whole deck) and the button “An Fizz” (to Fizz), below it the confirmation that the request was sent to Fizz in the chat. At the top the note that Fizz changed the deck. On the right the speaker notes field.">
</figure>

*The editor with the "With AI" field. The request goes as a message to the agent Fizz in the channel; its change comes back live.*

Around it is what you expect from a slide tool. Slides can be dragged in the rail, multi-selected and edited with keyboard shortcuts, with undo and redo. A slide can switch its layout without losing its content. Export produces a PDF and a PowerPoint file in which the text stays editable. And for presenting there is a presenter view with the next slide, notes, a clock and a laser pointer.

<figure class="jr-contained-figure">
  <img class="jr-contain-image" src="/img/blog/agents-brauchen-mehr-als-einen-chat/folien-referentenansicht.png" alt="Screenshot of the presenter view on a dark background: on the left, large, the current slide with a red laser dot; top right the next slide, below it the speaker notes with buttons for font size. At the top the time, elapsed time and “Folie 1 von 3” (slide 1 of 3); at the bottom buttons for laser pointer, full screen, audience window and end.">
</figure>

*The presenter view. In a second window, the audience sees only the slide and the laser dot.*

There are limits here, too. In the PowerPoint file the text is editable, but shapes, images and charts sit underneath as an image. Tables and charts don't arrive as real PowerPoint objects. And whether Buzz lets a plugin open a second window for the audience is something we are still checking.

## What we learned along the way

The three artifact plugins came together in two days, the apps plugin in three. Rebuilding the slides plugin on Presenton took an agent one morning, including five extension stages I had approved beforehand. That says less about us than about the platform. The real work – identity, signatures, permissions, sync – is already done by Buzz. A plugin only has to define what a ticket or a spreadsheet looks like and which tools an agent gets for it.

A few things I'd pass on to other teams:

- **Plugins run in Buzz without a sandbox.** A plugin can do a lot on your computer. The apps plugin even starts a program; Buzz asks at install time whether it may. So only install plugins from sources you trust.
- **The instructions matter as much as the tool.** Without the sentence "only mark done with an evidence link", we'd have tickets that are done without anyone being able to see what actually happened.
- **Adopt good open software instead of rebuilding it.** A slide editor is a lot of work. Bundling Presenton's editor into the plugin was faster and better than any attempt of our own. The licence has to allow it, and you have to keep an eye on changes to the original.
- **Respect other people's data.** Because we preserve unknown fields and follow Block's tasks draft, our tickets stay compatible. That costs a few extra lines of code and saves a migration later.

## My takeaway

If I sum it up for myself: the question isn't whether an agent can chat well. The more interesting question is whether it can work where the team works.

With six plugins, that has become a good deal more true for us. An agent takes over a ticket, calculates in the same spreadsheet as I do, adds to my sketch on the whiteboard, builds slides in my deck, puts a small app on our server and writes the result into a document we both keep editing. With its own signature. And with the same rights as everyone else in the channel.

It's still early, and some of this will change as Buzz brings more of its own. But the direction feels right to me: fewer reports about work. More shared work on the same things.
