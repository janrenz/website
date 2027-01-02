---
title: "The website that works on itself"
date: 2027-01-02
draft: false
description: "What a website factory can look like: agents turn web analytics, support and feedback into concrete proposals. People set the goals and the rules. And most visitors are now bots."
summary: "A website doesn't have to go stale until the next relaunch. Agents with access to code and content can keep improving it, provided the goals, rules and approvals are right. A blueprint that also considers the visitors who aren't human."
tags: ["AI", "Agentic AI", "MCP", "Web", "User-Centred Design", "Editorial"]
translationKey: "website-fabrik"
heroImage: "/img/blog/website-fabrik/papier-hell.webp"
heroImageDark: "/img/blog/website-fabrik/papier-dunkel.webp"
heroImageHover: "/img/blog/website-fabrik/papier-hell-hover.webp"
heroImageDarkHover: "/img/blog/website-fabrik/papier-dunkel-hover.webp"
heroAlt: "Folded-paper diorama: a large browser window with a gap in its layout stands inside a ring-shaped track. On the track, a small light blue robot carries a building block. In front of it is a red barrier with a person standing next to it."
---

> Thesis: A website is not a project that ends with a relaunch every few years. It can be a cycle. Agents prepare changes. People set the goals, and the rules by which changes are made.

A relaunch is a lovely day. Everything is fresh, every text is correct, there is cake. The next morning, the website starts to go stale.

After that, there is rarely a shortage of hints. Web analytics show where people drop out. The helpdesk answers the same question for the twentieth time. Sales knows what prospects can't find. Then there are requirements from third parties. But all of this sits in different places, and nobody has time for the website right now.

So I ask myself: what if these hints turned into proposals on their own?

## The blueprint is a cycle

I call this a website factory. The workflows we already have today are the blueprint for it. The cycle has four steps:

1. **Signal.** Web analytics, direct feedback, insights from helpdesk, support and sales, requirements from third parties.
2. **Proposal.** Agents evaluate the signals and prepare a change.
3. **Approval.** Content arrives in the content management system as a draft, code as a pull request.
4. **Effect.** We measure whether things got better. The result is the next signal.

This works because agents can reach both: the code and the content.

<aside class="jr-infobox">
  <p class="jr-infobox-label">In brief</p>
  <strong class="jr-infobox-title">How does an agent get to the content?</strong>
  <p>Through the <a href="https://modelcontextprotocol.io/">Model Context Protocol</a> (MCP), an open standard. The content management system uses it to describe what an agent may do, for example “read page” or “create draft”. What isn't offered there, the agent can't do by this route. So “publish” doesn't have to be on the list.</p>
</aside>

That sounds like a technical detail, but it changes everyday work. Take a page where many people give up. Is the text hard to understand? Or is the button invisible on a phone? Until now, someone had to find that out first, just to know whether it was a job for the editors or the developers. In the factory, an agent looks at both and proposes the right change.

## We approve the rules, not every comma

When proposals come in all the time, approval quickly becomes the bottleneck. Anyone who has to nod through thirty changes a day will stop reading them at some point.

So not everything needs approval. A dead link, a typo, a building block from the component library used exactly as intended: these can go live without asking. The checking has already happened. Someone designed the component, wrote down the rule and defined the automated test for it.

It is different when the organisation is making a statement. A position, a commitment, a quote: a person always approves those. This isn't about effort, it is about responsibility.

So people no longer approve every change. They approve the rules by which changes are made. I described this for design in [“From Mockup to Harness”](/en/blog/vom-entwurf-zum-harness/), and for evidence and checks in [“Compliance belongs inside the factory”](/en/blog/continuous-compliance/). On a website, the two come together.

## Without a goal, the factory optimises for nothing

Signals contradict each other. An invented but not entirely unrealistic example: sales would like eight fields in the contact form. Support reports that four are already too many. And web analytics show that half of the people drop out.

Who is right? An agent can't decide that as long as nobody has said what the form is for. Ideally, there is a measurable goal. I would phrase it from the point of view of the people who come to the page: did they get done what they came for?

Then the argument can be settled. Not by who is loudest, but by what helps.

And some things are not up for debate at all. Accessibility, data protection, no tricks that push people into a click. Not even if a test shows that the trick works better.

## Ask instead of track

Some things no number will tell you. Web analytics show that someone leaves. They don't show why. Perhaps the answer was found within ten seconds. Perhaps the page was a pain.

The obvious reflex would be to record more. I think that is wrong. If you want to know whether a page helped, you can ask: “Did you find what you were looking for?” One question, voluntary, with no name and no profile.

That takes less data, and it is more honest. Why I think the best protection is not collecting data in the first place is the subject of [a separate post](/en/blog/kleinere-angriffsflaeche/).

## Most visitors aren't human

So far, this has been about people. But most requests now come from machines. On Cloudflare's network, [60 percent of requests for HTML pages came from bots](https://blog.cloudflare.com/radar-2026-year-in-review/) in 2026. That is a single provider, not the whole internet. Human traffic there also kept growing. The direction is clear all the same.

Two kinds of bots interest me in particular. Some are out on behalf of a person and need an answer now. Others collect material for training new models.

Addressing either of them like a human makes little sense. A big hero image and an inviting opening line don't help them. They want current information. Or they want to check whether what their model believes it knows is still true. For that they need clear facts, a visible date, an unambiguous source and a clean structure.

An extra file for machines is not enough. Ahrefs looked at 137,000 domains. Just over a quarter have an `llms.txt`, an overview made specifically for language models. [97 percent of those files](https://ahrefs.com/blog/llmstxt-study/) were not requested a single time in May 2026. It is the page itself that needs looking after. I described which other ways in agents need in [“Three Doors for Agents”](/en/blog/drei-tueren-fuer-agenten/).

For the factory, three things follow.

**Same facts, different form.** Machines may get a more concise presentation, but never different content. Both come from the same source.

**Outdated content weighs more.** There is a person behind the agent. If the page shows last year's deadline, that person gets a wrong answer. And they never even see the page where they might have noticed.

**Count bots and people separately.** Otherwise the factory mistakes the behaviour of machines for that of people and optimises for the wrong audience.

## The picture in the model starts on your own website

That leaves the question of whether to let training crawlers in at all. Anyone who makes a living from selling their texts has good reasons to say no. For public information about an organisation, I see it differently.

I have an interest in models having the best possible picture of my organisation. People ask an AI what we do, who is responsible and how to reach us. The answer will be produced either way. If I block our own website, it will simply be built from what others write about us.

All the better if I can actively contribute through our own website. The picture can't be fully controlled, because models read other sources too. But the most reliable information about us should come from us. And to me, a good picture means an accurate one, not a flattering one.

This gives the website a second job. It doesn't just inform those who drop by. It also shapes what people learn about us who never do.

## The work moves closer to people

So what do editors and developers do on a normal day?

Editors spend less time entering text. They plan which topics matter and write together with the AI. Developers build individual pages less often. They look after the components, guardrails and tests that everyone relies on.

And there is room for something that otherwise tends to get dropped: user research. Talking to people who use the website. And to those who have given up on it. That yields signals you won't find in any report.

It doesn't happen by itself. Time gained quickly fills up with even more pages. A factory that only turns out more content would have missed its purpose. Sometimes the best proposal is to delete a page.

## My conclusion

If I sum this up for myself: the website doesn't really optimise itself. Agents collect hints, prepare changes and measure the results. What counts as a good result is still decided by people.

I would start small. One signal, one measurable goal, one type of change that may go live without approval. If that holds up, add the next one.

The relaunch cake may have to be cancelled. In return, the website will still be right the day after.
