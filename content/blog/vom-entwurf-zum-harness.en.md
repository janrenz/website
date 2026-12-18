---
title: "From Mockup to Harness"
date: 2026-12-15
draft: false
description: "Agentic development is shifting the roles in product teams. What happens to dev teams, why UX becomes more important – and why designers will draw fewer individual screens and do more to build the frame in which agents design."
summary: "When agents produce code and interfaces, execution becomes cheap and judgement becomes scarce. Using examples from Anthropic, NVIDIA, KERN UX and the studio Diorama, this post looks at how development and UX are changing, what the abbreviation AX stands for, and why the time gained only reaches users if a team deliberately protects it."
tags: ["AI", "Agentic AI", "UX", "AX", "Design", "KERN UX", "Teamwork"]
translationKey: "from-mockup-to-harness"
heroImage: "/img/blog/vom-entwurf-zum-harness/papier-hell.webp"
heroImageDark: "/img/blog/vom-entwurf-zum-harness/papier-dunkel.webp"
heroImageHover: "/img/blog/vom-entwurf-zum-harness/papier-hell-hover.webp"
heroImageDarkHover: "/img/blog/vom-entwurf-zum-harness/papier-dunkel-hover.webp"
heroAlt: "Folded-paper diorama in navy, ice blue and off-white with red accents: on the left, individual screen designs lie scattered. In the middle, screens travel along a track through three open gates with red checkpoints. On the right stands a small group of people, with a dotted red line leading from them back to the gates."
---

> Thesis: Agentic development does not make UX redundant. It moves the work: away from the individual mockup, towards the frame in which good designs emerge. And, at its best, back to the people we are building all this for.

A sign-up form. That used to mean a mockup, a round of alignment, a ticket, an implementation and a round of corrections. Today I describe to an agent what I need and have a clickable version shortly afterwards. It usually looks decent.

That does not tell me whether it is the right form. Or whether we need this form at all.

This is exactly where roles are shifting. When making becomes cheap, deciding becomes valuable. That affects development and UX alike. So far, though, we talk far more about development.

## In dev teams, work is moving from writing to steering

Anthropic studied its own workforce: [132 engineers and researchers surveyed, 53 interviews, plus usage data](https://www.anthropic.com/research/how-ai-is-transforming-work-at-anthropic). This is an AI vendor writing about the use of its own product, and the authors themselves say the findings may not generalise. I still find three observations instructive.

**Profiles are getting broader.** People take on tasks outside their speciality. Someone who was only at home in the backend now builds an interface too.

**Little can be handed over completely.** More than half of respondents say they can fully delegate at most 20 percent of their work. What gets delegated is what is easy to check. Design decisions and questions of taste tend to stay with people.

**Something is lost, too.** Questions that used to go to colleagues now go to the agent first. One senior engineer reports that junior people come to them less often. And there is a paradox: supervising an agent well takes exactly the skills you practise less because of it.

So the developer's role is not disappearing. But its centre of gravity is moving: scoping tasks, providing context, checking results, taking responsibility.

## Building faster only helps if the direction is right

What happens when this makes a team considerably faster? I like the answer from Google's DORA research because it is so sober: [AI doesn't fix a team; it amplifies what's already there.](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report) It is based on responses from nearly 5,000 technology professionals.

A second finding matters even more here. A focus on users amplifies AI's positive effect on team performance. Without it, [AI can actually harm the team](https://dora.dev/capabilities/user-centric-focus/). You then get more software in less time. Just the wrong software.

For me, that is the strongest argument for UX in an agentic team. User-centredness is not a nice extra there. It is the steering wheel. And the faster the car goes, the less I want to do without it.

## AX means two things – and both are work for UX

A new abbreviation now comes up often in conversations about this change: AX. It refers to two different things.

<aside class="jr-infobox">
  <p class="jr-infobox-label">In brief</p>
  <strong class="jr-infobox-title">AX: Agent Experience and Agentic Experience</strong>
  <p><strong>Agent Experience</strong> is the experience an AI agent has as the user of a product: Can it find the function? Can it call it reliably? Can it recover from an error? According to <a href="https://www.netlify.com/agent-experience/">Netlify</a>, the term was introduced by its CEO Mathias Biilmann in 2025.</p>
  <p><strong>Agentic Experience</strong> is the experience people have with agents: What may the agent do on its own? When does it ask? How do I see what it did, and how do I undo it? <a href="https://www.salesforce.com/blog/ux-shift-to-agentic-experience-design/">Salesforce</a>, for example, uses the term this way.</p>
</aside>

I wrote about the first meaning in ["Three Doors for Agents"](/en/blog/drei-tueren-fuer-agenten/). The second is classic UX work on a new subject. Trust, control, clarity – these are not new questions. It is just that the other side is now a system that acts on its own.

So I do not see AX as the successor to UX. At the end of every agent there is still a person who wants to achieve something.

## UX will build the harness, not every single screen

Which brings me to the core. When agents produce interfaces, UX can no longer draw every screen itself. Nor should UX sit at the end of the chain correcting a hundred generated screens. That would not be a promotion. That would be an assembly line.

The better lever sits earlier: in the harness.

<aside class="jr-infobox">
  <p class="jr-infobox-label">In brief</p>
  <strong class="jr-infobox-title">What is a harness?</strong>
  <p>A harness is everything that surrounds a language model and makes it able to work: tools, context, rules, checks, feedback. For design, that includes a design system with clear components, written design rules, good and bad examples, and automated checks, for instance for accessibility.</p>
</aside>

You can already see what this looks like.

**NVIDIA**, in the [guidelines for its Elements design system](https://nvidia.github.io/elements/docs/internal/guidelines/agent-harness), describes treating agent failures as a problem of the system. If an agent keeps misusing a component, the team does not write a better prompt. It writes a lint rule that prevents the mistake from then on.

**KERN UX** shows that the idea also holds up in German public administration. [KERN](https://www.kern-ux.de/) is an open UX standard initiated by the states of Hamburg and Schleswig-Holstein. It does not just provide components. It also provides the rules that go with them. The [button page](https://www.kern-ux.de/komponenten/button), for example, says that every page contains only one primary button. That is written for people. But it is phrased so clearly that an agent can work with it too.

And this is already happening. An [MCP server from the community](https://github.com/leonio/kern-ux-mcp) – not an official KERN offering – tells agents when to use each of 48 components and what to avoid. It generates the matching HTML and checks it for accessibility. A guideline to look up becomes a rule that takes effect while you build. That is exactly the step NVIDIA describes as well.

To me, this is more than a technical detail. If agents are going to help build public online services, they should know the rules those services follow. Otherwise they will build something that merely looks decent.

**Jakub Otcenas** of the studio Diorama calls the design system a "design harness" in a [first-hand report](https://tympanus.net/codrops/2026/11/01/design-systems-agents/). He treats the agent like an apprentice who is taught principles and taste. The results go into a rule book called `CONVENTIONS.md`. It also bans typical AI quirks, such as random dashed lines. He draws his line clearly, too: outsourcing all your thinking to agents is not a valid strategy.

What I like about this: design knowledge becomes explicit. Much of what good designers know has lived in their heads and been passed on verbally in reviews. In a harness, it has to be written down. Why do we use a dialog here and a separate page there? When may a form have more than five fields? What does an error message sound like that does not shame anyone?

A correction to a screen helps once. A correction to the harness helps with every screen that follows.

## Only those who master the craft can steer

There are fair objections. In [Smashing Magazine](https://www.smashingmagazine.com/2026/04/production-ready-becomes-design-deliverable-ux/), Carrie Webster warns against loading development onto designers as well. The result, she argues, would be people who are only average at both. She makes the case for partnership rather than one person doing both jobs.

I agree. UX does not build a harness alone. Writing rules, curating examples, defining quality – that is UX work. Automating checks, keeping components stable, rolling out changes – that is engineering. The harness is where the two work together.

And someone still has to design by hand. There is no rule yet for what is new. If you have never thought through a difficult flow yourself, you will not spot what is wrong with a generated one. That is why we need to leave room for practice, especially for people starting their careers, even when the agent would be faster.

Nielsen Norman Group puts the flip side [bluntly but accurately](https://www.nngroup.com/articles/state-of-ux-2026/): if you are just slapping together components from a design system, you are already replaceable by AI.

## The time gained does not reach users by itself

The hope behind all this is that less production makes room for strategy and for genuine user-centredness. I share that hope. But it does not come true automatically.

In late summer 2026, Nielsen Norman Group [surveyed 521 people working in and around UX](https://www.nngroup.com/articles/ai-in-ux-survey-26/). The sample is not representative, but the picture is clear: AI saves time on most tasks. Yet that time often does not stay with the people. It is absorbed by higher expectations of output. Or by cleaning up other people's AI results.

So whether capacity is freed up is not a technical question. It is a leadership question. Here is how I would answer it:

- **Allocate the time before others do.** Regular sessions with users belong in the calendar, not on the list for quieter weeks.
- **Involve UX earlier.** The most important question is not what a screen looks like. It is which problem we solve, and which one we deliberately leave alone.
- **Measure outcomes.** Do not count how many screens were produced. Ask whether people reach their goal.
- **Feed observations back into the harness.** What we learn in conversations becomes a rule, an example or a check. That way the system learns from real use.

In the same survey, 61 percent had never used AI to interview users. I do not read that as lagging behind. When a teacher struggles with a login while the whole class waits, that shows me something that is in no training data set. Someone has to go there for that. Listen. Ask again.

## My conclusion

If I sum this up for myself: the question is not whether agents can design. The more interesting question is who defines what good design is – and where that knowledge comes from.

Developers write less code and carry more responsibility. Designers draw fewer screens and build the frame in which good screens emerge. Neither role gets smaller as a result. Both move closer to the decisions.

For me, though, the real gain is not speed. It is the chance to spend more time again with the people we build for. Nobody will hand us that time. We have to take it.
