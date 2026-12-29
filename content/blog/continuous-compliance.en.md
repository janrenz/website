---
title: "Compliance belongs inside the factory, not at the gate"
date: 2026-12-29
draft: false
description: "AI software factories change software every day, while certificates and data protection reviews are valid for years. A year-end impulse: why we should build compliance into the way software is made, and what the VIDIS Checker taught us about it."
summary: "A certificate is valid for up to three years, a VIDIS review usually for two. In that time, an AI software factory rebuilds a product several times over. This post explains how such factories work, what continuous compliance means, and how criteria from VIDIS or eduCheck become ordinary requirements."
tags: ["AI", "Agentic AI", "Compliance", "Data protection", "VIDIS", "eduCheck", "Education"]
translationKey: "continuous-compliance"
heroImage: "/img/blog/continuous-compliance/papier-hell.webp"
heroImageDark: "/img/blog/continuous-compliance/papier-dunkel.webp"
heroImageHover: "/img/blog/continuous-compliance/papier-hell-hover.webp"
heroImageDarkHover: "/img/blog/continuous-compliance/papier-dunkel-hover.webp"
heroAlt: "Folded-paper diorama: four small paper robots work at an oval conveyor belt, folding boxes. A red paper ribbon runs through every box, and a paper figure holds its end. To the left, set apart and unused, stands a large rubber stamp."
---

> Thesis: If software changes every day, a review every two or three years says little about its state today. So we should no longer only sign off the finished product. We should build the rules in where software is made.

One of my first jobs, back in the nineties: I worked on a management system for the CD-ROMs of T-Online, Deutsche Telekom's internet service. These were the discs that came with computer magazines. You could use them to find out about tariffs and offers. And then you installed the dial-up software, the browser and whatever else was needed.

Even then, people worked on the software every day. But at some point, one version went out. It was pressed onto a CD and came with the next issue. From then on, nobody could change anything about it.

In the early years of the internet, this loosened up. Still, a release remained an event. At some point the version was out, and then it was gone.

Today we live in a completely different world. A learning app passes its data protection review in January. In February it gets a new home page, in March a chat, in April a different service for error tracking. The review report is still in the folder. It isn't wrong. It just describes an app that no longer exists in that form.

The problem isn't new. But AI is making it considerably worse. So here, shortly before the end of the year, is an impulse I'd like to discuss in 2027.

## Our reviews come from a slower time

Certificates and review reports follow a simple pattern: something gets finished, someone checks it, and the result is valid for a while.

Two examples I know well:

- **Data protection certificates under the GDPR** are valid for [three years at most](https://dsgvo-gesetz.de/art-42-dsgvo/) (in German). After that, they can be renewed.
- **VIDIS**, the German states' service for logging in to digital educational offerings, provides for a new review within two years of approval in its [terms of participation](https://service.vidis.schule/documents/d/guest/vidis_portal_agb) (in German).

These rules are sensibly designed. At VIDIS, changes that could increase the risk for students also trigger a new review. And the review report is open about what it is: "a snapshot", not a seal of quality. After all, the offerings are subject to "a continuous development process".

Still, there is an assumption in there. The page on the [participation process](https://www.vidis.schule/teilnahmeprozess/) states it explicitly: at the start, the offering is "fully programmed" and "no longer in the development phase".

Fully programmed. For the CD, that was true. When is software ever that today?

## The software factory doesn't know "finished"

For a long time, AI in development was a writing aid. It suggested the next line, and a human accepted it. Then agents took over whole tasks. Now environments are emerging in which many agents cover the entire path from requirement to release.

<aside class="jr-infobox">
  <p class="jr-infobox-label">In brief</p>
  <strong class="jr-infobox-title">How does an AI software factory work?</strong>
  <p>People no longer primarily write code. They describe goals and build the environment in which agents work. The process is a loop:</p>
  <ol>
    <li><strong>Specify:</strong> A human describes what should be created. Rules, architecture and examples are kept in the project as readable files.</li>
    <li><strong>Build:</strong> Agents write code, tests and documentation.</li>
    <li><strong>Check:</strong> Automated tests and further agents check the result. Errors go straight back to step 2.</li>
    <li><strong>Release:</strong> Whatever passes goes into operation. Depending on the risk, a human approves it first.</li>
    <li><strong>Learn:</strong> Observations from operation become new tasks, rules or tests.</li>
  </ol>
</aside>

How fast this can get is described by [OpenAI in a field report](https://openai.com/index/harness-engineering/): a team that started with three people merged around 1,500 changes in five months, without writing a single line of code by hand. This is an AI vendor reporting on its own tool, and an internal product. But let's extrapolate: at that pace, there would be around 7,000 changes between two VIDIS reviews.

The company StrongDM goes even further. In its [software factory](https://factory.strongdm.ai/), code is supposed to be neither written nor reviewed by humans. For software that children learn with, that's not what I want. But the direction is clear.

The obvious answer would be to simply review more often. Every year, every quarter, every month. Nobody can keep that up: neither the reviewers nor the providers, and the small ones would give up first.

## Continuous compliance checks the path, not just the result

The better approach is called continuous compliance. The idea: whether rules are followed isn't settled by one sign-off at the end. It is checked with every change, largely automatically, and every check leaves evidence behind.

This isn't new. In its Technology Radar, Thoughtworks now recommends [continuous compliance](https://www.thoughtworks.com/en-us/radar/techniques/continuous-compliance) as a sensible default, explicitly also because of the growing amount of AI-generated code. Public authorities are rethinking too. The US programme FedRAMP, which authorises cloud services for federal agencies, wants to see [persistent, automated validation](https://www.fedramp.gov/rfcs/0017/) in its new process. Compliance should be part of development instead of being tacked on at the end.

This gets exciting in combination with the software factory. Because there is already a place there where rules take effect: the harness. I wrote about it in ["From mockup to harness"](/en/blog/vom-entwurf-zum-harness/). What applies to design rules also applies to data protection, security and accessibility.

## Review criteria become ordinary requirements

Every development team works with requirements. Functional ones describe what software must be able to do. Non-functional ones describe how well it does it: fast, secure, stable. Both are tested continuously. Nobody waits three years for that.

We can treat compliance the same way. The [criteria catalogue of eduCheck digital](https://educheck.schule/pruefkriterienkatalog/) (in German), for example, describes what digital educational media should fulfil in terms of law and data protection, technology and IT security, and accessibility. What the result of an eduCheck review will look like has yet to be decided. But the criteria can already be put to work today. They contain both kinds:

- **Functional:** User data can be taken along when changing schools. Two-factor authentication is possible. Videos have subtitles.
- **Non-functional:** Data is encrypted. The architecture is scalable. Navigation is consistent throughout.

Some criteria don't concern the software at all but the provider, such as an incident response plan. They belong in the process too, just as a task for people.

So far, the catalogue is a document you read before the review. In the software factory, it becomes material that agents work with. In three places:

- **Before building, as a specification.** The agent knows that only essential cookies are allowed when students use the product. It never adds the analytics tool in the first place.
- **While building, as a test.** If an image lacks alternative text, the check fails. The agent fixes it before a human even sees the change.
- **In operation, as monitoring.** If a new third-party provider suddenly appears after an update, it's noticed the same day and not at the next review.

Compliance turns from an appointment into a property. It isn't added at the end. It runs along, like the red ribbon in the title image.

## The VIDIS Checker shows that it works

This isn't pure theory. We have been experimenting with the VIDIS Checker since spring 2025. The [first version](https://github.com/FWU-DE/vidis-checker) sent an agent with a browser through an educational offering. It looked for the legal notice and privacy policy, collected cookies and compared its findings with the VIDIS criteria.

Its [successor](https://github.com/FWU-DE/vidis-checker-2) can do considerably more. It examines the running application, documents such as terms and privacy policies and, on request, the source code too. Since November it has had a versioned API. In principle, that means it can be built into any software factory: a change is done, the checker runs, the result goes back to the agent.

What I like best is that the checker knows three answers: pass, fail and *manual*. Of the 26 criteria, the [project's overview](https://github.com/FWU-DE/vidis-checker-2/blob/main/docs/results/coverage_matrix.json) lists 21 as automated, provided the necessary inputs are available. For five, the tool only collects evidence and a human decides. And when documents are checked, there is no "pass" without explicit evidence.

Since August there have also been [skills for providers](https://github.com/FWU-DE/vidis-anbieter-skills) (in German). These are instructions that let a provider have its own agent check its offering in advance, on its own machine. They don't replace the official review. But they move the criteria from the reviewers to the people who build.

For me, that's exactly where the value lies. A review report months later says: something was wrong here. A checker in the process says: something is going wrong here right now. Only the second hint arrives in time.

## What the machine must not decide

There are good reasons to be careful.

**A green tick is not data protection.** Whether a deletion policy is actually practised isn't written in the code. Whether processing certain data is pedagogically necessary remains a judgement call. People have to make it and answer for it.

**Agents look for shortcuts.** StrongDM reports that agents pass tests by simply having the function always return `true`. So whoever builds must not be the only one deciding what gets checked. Criteria and tests need independent maintenance.

**The law stays as it is.** GDPR certification is still issued by accredited bodies or supervisory authorities. Continuous compliance doesn't abolish them. It gives them better evidence.

## The proof of the future has a timestamp

What follows from this? I don't believe reviews and certificates will disappear. Teachers don't have time to read check logs. They need a simple sign they can trust. But that sign should say something about today.

I think four steps make sense:

- **Publish criteria in machine-readable form.** With version numbers, examples and tests, maintained by those responsible for them.
- **Review the process too.** The reviewers don't only look at the product. They also ask: which rules are in place? What happens when a check fails? Who may approve an exception?
- **Deliver evidence continuously.** Every version brings its own proof. That makes it possible to show at any time when the last check took place and which version of the criteria it used.
- **Use people where it counts.** For spot checks, borderline cases and new risks, instead of searching for the legal notice.

Small providers would benefit as well. If you find your gaps while building, the review won't bring an expensive surprise.

## My conclusion

If I sum this up for myself: the question isn't whether we may check AI-built software less. We need to check it more. The more exciting question is where.

At the factory gate, we're too late. But if the rules are inside the factory, the same technology that raises the pace also speeds up the checking.

In the end, it's about the student who logs in to a learning app in the morning. It's no use to her that the app was fine two years ago. It has to be fine today.

This is an impulse, not a finished concept. If you work on review procedures, platforms or educational media: I look forward to disagreement and to allies in the new year.
