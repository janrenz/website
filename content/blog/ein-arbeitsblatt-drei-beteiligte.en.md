---
title: "One Worksheet, Three Contributors"
date: 2026-12-19
draft: false
description: "A demo in KI-CollabHub: a teacher asks her agent for a worksheet, invites a colleague, leaves a comment instead of writing a new prompt, and finally prints two PDFs with an AI label. With a video and a look at what happens in the background."
summary: "What does it look like when a worksheet is made by a person and an agent in the same document instead of a chat window? I show it in a recreated run: the agent builds the draft, a colleague edits along, a comment replaces the next prompt, and the printed sheet states what the AI contributed."
tags: ["AI", "Agentic AI", "MCP", "School", "Teachers", "Teamwork"]
translationKey: "one-worksheet-three-contributors"
heroImage: "/img/blog/arbeitsblatt-demo/papier-hell.webp"
heroImageDark: "/img/blog/arbeitsblatt-demo/papier-dunkel.webp"
heroImageHover: "/img/blog/arbeitsblatt-demo/papier-hell-hover.webp"
heroImageDarkHover: "/img/blog/arbeitsblatt-demo/papier-dunkel-hover.webp"
heroAlt: "Folded-paper diorama in navy, ice blue, signal red and off-white: at a low table a paper robot lays a strip onto a large worksheet made of paper blocks. A paper teacher points at the sheet while a second teacher walks in from the right. An empty speech bubble floats above them, and a small paper printer stands next to them with a printed sheet."
---

> Thesis: A good worksheet made with AI does not come out of a chat. It comes out of the document. That is where the teacher can watch, step in and bring in a colleague – and the agent works along instead of delivering text to copy.

This is how many worksheets are made with AI today: the teacher asks in a chat. She copies the answer into Word. There she formats, deletes and adds. Then the file goes by email to the colleague who teaches the parallel class. He sends back a second version. In the end nobody knows who wrote which line. And whether AI was involved is written down nowhere.

In [“Work Does Not Belong in the Chat Window”](/en/blog/arbeit-gehoert-nicht-ins-chatfenster/) I introduced KI-CollabHub and announced that learning units would come next. They are here now. Instead of describing them, I show one complete run – from the first sentence to the agent to the printed sheet.

## The demo: from request to PDF

{{< video src="/video/arbeitsblatt-demo.mp4" poster="/images/video-posters/arbeitsblatt-demo/poster.webp" label="Demo: a worksheet is made in KI-CollabHub by a teacher, a colleague and an agent" note="Video in German, no sound, 2:21 minutes. On the left the chat with the agent, below it everything that happens in the background." >}}

The people are invented: Jana Beispiel teaches maths in year 6. Her agent works on her behalf. Tim Muster is her colleague. The topic: comparing fractions, 20 minutes.

<aside class="jr-infobox">
  <p class="jr-infobox-label">Transparency</p>
  <strong class="jr-infobox-title">How this demo was made</strong>
  <p>The run is recreated. It ran on a local installation of KI-CollabHub with invented people and content. A script triggered the agent's steps – through exactly the MCP interface that Claude, Nod or an agent in Buzz use as well. Jana's and Tim's browser windows are real recordings in real time. The chat on the left was rebuilt for the video. The only thing I added are the two pauses with explanations.</p>
</aside>

## The agent writes into the worksheet, not into the chat

Jana writes one sentence to her agent, the way she would say it to a colleague. The agent replies briefly in the chat and sends a link. The real work happens elsewhere: in the document Jana has open at the same time.

<figure class="jr-contained-figure">
  <img class="jr-contain-image" src="/img/blog/arbeitsblatt-demo/ueberblick.webp" alt="Still from the video. Top left the chat: Jana Beispiel asks for a worksheet on comparing fractions, the agent replies with a link. Bottom left a dark column labelled “in the background” with tool calls such as create, einheit_edit set_meta and several add_block. On the right Jana's browser window with the learning unit, where new blocks are appearing.">
</figure>

The dark column in the video shows what happens. The agent creates the learning unit. Then it fills in the header: subject, year, learning goals. After that it adds block by block: a starter, an explanation, a key rule, a note for teachers only and four exercises. That is twelve tool calls in about 30 seconds. Jana sees every new block appear.

After each step, KI-CollabHub checks the unit against its teaching model. At first it still reports “subject missing” and “no learning goal yet”. The agent sees these hints in the response and works through them. At the end there are no open issues.

Every block visibly carries the label “AI draft”. That matters to me. A draft is an offer, not a finished lesson.

## Bringing in a colleague is a click, not an attachment

Jana shares the worksheet with Tim. He opens it in his own browser. At the top, both see who is currently in the document.

<figure class="jr-contained-figure">
  <img class="jr-contain-image" src="/img/blog/arbeitsblatt-demo/zwei.webp" alt="Still from the video with two browser windows side by side: Jana's screen on the left, Tim's on the right, both showing the same learning unit. Both windows show the avatars JB and TM at the top. Tim is rewriting the starter task.">
</figure>

Tim finds the pizza example in the starter worn out and rewrites it: a chocolate bar instead of a pizza. Jana sees the change immediately. Afterwards the block is no longer labelled “AI draft” but “AI, revised”. A person has touched the draft, and that stays visible.

There is no second version, no attachment and no question about which version counts. There is one document.

## A comment is the better prompt

Jana notices that weaker learners need an easier way into the exercises. She could write a new prompt to the agent in the chat. She does something else. She leaves a comment in the document – the way she would for a colleague.

<figure class="jr-contained-figure">
  <img class="jr-contain-image" src="/img/blog/arbeitsblatt-demo/kommentar.webp" alt="Screenshot of the learning unit with the comment column open. Jana's comment asks for an easier task for weaker learners at the start of the exercises; above it the agent's reply says that task 1 is now an easier starter task (basic level) with a hint to unfold. The outline on the left now lists five tasks.">
</figure>

In the chat she only writes: “Left you a comment.” The agent reads the unit. With it, it receives the open comments and sees that Jana and Tim are in the document right now. It adds an easier task with an unfoldable hint and moves it to the start of the exercises. Then it replies in the comment. It leaves Tim's chocolate starter untouched.

Why do I prefer this to a new prompt? The comment sits right where it matters. Tim sees it too. And later it is clear why task 1 looks the way it does.

## The sheet is tried out right away

With one click Jana switches to the “learners” view. There she sees the sheet as a child in her class would – and can solve the tasks.

<figure class="jr-contained-figure">
  <img class="jr-contain-image" src="/img/blog/arbeitsblatt-demo/lernende.webp" alt="Screenshot of the learners view. Task 2 asks which fraction is larger, 2/5 or 2/7. 2/7 is selected, next to it in red the feedback that more parts means smaller pieces, and “not right yet”. Below it task 3, a gap-fill asking for < or >.">
</figure>

Anyone who picks 2/7 when asked “2/5 or 2/7?” gets more than a “wrong”. The feedback names the misconception: more parts means smaller pieces. The agent stored this typical misconception when it created the task. In the “teacher” view, Jana then sees all solutions and the teaching note.

## The paper states what the AI did

In the end Jana needs paper. One click on “PDF” creates the worksheet for the class, a second one the teacher version with notes and solutions. Both are typeset by the same print service that Pansophia uses.

<figure class="jr-contained-figure">
  <img class="jr-contain-image" src="/img/blog/arbeitsblatt-demo/lehrkraftfassung.webp" alt="First page of the teacher version as a PDF (in German): header with subject, year 6, 20 minutes and teacher version, the title, a box with learning goals, the chocolate-bar starter, explanation, key rule, a violet box with a teaching note and the first tasks with a graded hint.">
</figure>

Every sheet ends with an AI label. In the demo it reads: “9 of 9 blocks were created with AI, 1 of them revised by people.” Nobody has to remember to add it. It follows from the work in the document.

On top of that there is the log. It lists every change: who, what, in which document. For the agent it also states on whose behalf it worked. And a dedicated icon shows when an agent worked while a person was in the document.

## Why I find this more relaxed

Three things make the difference for me:

- **No copying out of the chat.** The agent writes straight into the worksheet the teacher has open. Formatting, merging and patching disappear.
- **People stay in control.** Inviting, rewriting, commenting: it feels like working with a colleague, not like operating a machine. And the agent never has more rights than the person it works for.
- **Everything is labelled.** AI draft, revised, a log with “on behalf of” – all the way to the printed sheet. That builds trust with colleagues, parents and school leaders.

To be honest, this also belongs here: the demo shows the smooth path. The agent can be wrong, and a teacher has to read every draft before it goes into class. No tool changes that. But a tool can make it easier to look closely. And learning units are still new in KI-CollabHub. Some things will change in the coming weeks.

## My conclusion

If I sum it up for myself: the question is not whether an AI can write a worksheet. It has been able to for a while. The more interesting question is how teachers stay in control without more work.

My answer after this demo: by letting people and agents work in the same place. The agent delivers the draft. The teacher decides – and brings in whoever she needs.
