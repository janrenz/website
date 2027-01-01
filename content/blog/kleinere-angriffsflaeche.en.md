---
title: "Nobody can steal what a provider doesn't have"
date: 2027-01-01
draft: false
description: "Vulnerabilities are being exploited faster and faster, in learning apps too. How platforms, pseudonyms and an upstream login check shrink the attack surface, where their limits are, and what providers need now."
summary: "Most recently, an average of just eight days passed between a vulnerability becoming known and its exploitation. Small providers of learning apps can hardly win that race alone. This post looks at what platforms like AIS and data minimisation with VIDIS can do about it, and why neither is enough on its own."
tags: ["Data Protection", "IT Security", "VIDIS", "AIS", "EdTech", "Education"]
translationKey: "kleinere-angriffsflaeche"
heroImage: "/img/blog/kleinere-angriffsflaeche/papier-hell.webp"
heroImageDark: "/img/blog/kleinere-angriffsflaeche/papier-dunkel.webp"
heroImageHover: "/img/blog/kleinere-angriffsflaeche/papier-hell-hover.webp"
heroImageDarkHover: "/img/blog/kleinere-angriffsflaeche/papier-dunkel-hover.webp"
heroAlt: "Folded-paper diorama: a red origami fox leans over an open, dark blue treasure chest. Inside are only two blank, light blue cards. On the right stands a schoolchild with a backpack, holding a red paper heart."
---

> Thesis: We will not prevent every attack on learning apps. But we can make sure there is less and less to take. That requires shared platforms, less data held by providers, and real support for the people who build learning apps.

Imagine a small provider. Five people, a good maths app, a few hundred schools. On a Friday afternoon, a vulnerability is disclosed in a software library the app relies on. The person who should deal with it is on holiday until the Monday after next.

That used to turn out fine most of the time. Today it is a problem.

## The time to react is shrinking

According to the 2026 situation report by the BSI, Germany's federal cybersecurity agency, an average of [eight days](https://blog.isec7.com/de/bsi-lagebericht-2026-acht-tage-patch-management) passed in the second quarter of 2026 between a vulnerability becoming known and its first known exploitation. In the reporting period up to June 2025, it was still 53 days. At the same time, around 160 new vulnerabilities become known every day, 35 percent more than before.

The security firm Mandiant measures this differently. Its [M-Trends 2026](https://cloud.google.com/blog/topics/threat-intelligence/m-trends-2026) report arrives at an even more uncomfortable figure: minus seven days. On average, exploitation begins before there is an update at all.

Education is no exception. Two examples:

- **PowerSchool**, school administration software from the US: in late 2024, data on [62.4 million students and 9.5 million teachers](https://therecord.media/powerschool-data-breach-texas-lawsuit-ken-paxton) was stolen. The figures go back to claims by the attackers. There was no multi-factor authentication before the incident.
- **Canvas**, a widely used learning platform: in May 2026, its maker Instructure confirmed [a data breach](https://www.bitdefender.com/en-gb/blog/hotforsecurity/canvas-data-breach-2026). Names, email addresses, student ID numbers and messages were affected. The attackers speak of 275 million people, which has not been confirmed.

Those are large companies. Our five-person provider has an even harder time. So what can be done? Patch faster, of course. But on its own, that is a race you lose sooner or later. I see two more levers.

## Lever one: not everyone has to secure everything themselves

The first lever is the platform idea, as we are pursuing it with [AIS](https://ais.schule/fuer-medienanbieter), the Adaptive Intelligent System of the German states. Providers dock on. They contribute what they do best: their subject domain, their expertise, their content. The platform supplies the technical infrastructure.

Freedom of choice matters to me here. Providers decide for themselves how much of this infrastructure they use. Some create their content directly in AIS. Others keep their own systems and connect them through interfaces.

For security, this is a real gain. Login, operations, monitoring and updates no longer have to be solved a hundred times. They are solved once, by people whose job is exactly that. Small EdTechs in particular benefit.

## Lever two: data that isn't there can't leak

The second lever is data minimisation: a provider receives only the data its app really needs. For me, this is one of the most effective security measures there is. Take another look at Canvas: names and email addresses. Does a maths app need those?

Usually not. This is where [VIDIS](https://www.vidis.schule/faq/) comes in, the states' service that sits between the school login and the educational offering. Normally, the provider receives only a pseudonym that it cannot resolve itself. The app recognises learners and remembers their progress. It does not know who they are.

That is why, for me, VIDIS is much more than a convenient login. It shrinks the loot at every connected provider.

The idea can be taken further. Two VIDIS work packages point in exactly this direction. Work on both is already under way, at least in part.

### The name appears only in the browser

"User 7f3a" means nothing to a teacher. They need to see that Mira is stuck on fractions. That is one of the reasons real names end up being transmitted after all.

The idea behind **browser-based depseudonymisation**: the provider delivers its page with pseudonyms. Only the teacher's browser requests the matching names and fills them in. The screen says "Mira". The provider's server still holds nothing but the pseudonym.

There is a catch. The code in the browser also comes from the provider. If it is tampered with, it could read the names. So the display has to be well isolated. But a stolen database at the provider would no longer reveal any names.

### The message arrives, the address stays secret

The second work package is **privacy-preserving communication**. Many apps want to let people know something: a new task, feedback is in. Today they collect email addresses for this.

They don't have to. The provider could address its notification to a pseudonym. The state's identity system knows the person behind it and delivers the message, by email or messenger. The provider never learns the address. So nobody can steal it there either.

<aside class="jr-infobox">
  <p class="jr-infobox-label">In brief</p>
  <strong class="jr-infobox-title">Anonymous or pseudonymous?</strong>
  <p><strong>Anonymous</strong> means: nobody can link the data to a person any more with reasonable effort.</p>
  <p><strong>Pseudonymous</strong> means: the name has been replaced by an identifier. But somewhere there is a party that can bring the two back together. With VIDIS, that ability does not lie with the provider.</p>
</aside>

## A central platform is also a big target

Back to the first lever, because one question there is still open. Where does the journey lead if we think the platform idea through to the end?

Learning data could be stored centrally too, for example in a shared learning record store. That is a store in which different apps record what someone has learned. For small EdTechs, this would be a great help. They would hardly need to hold sensitive data themselves.

But the attack surface does not disappear. It moves. Many small targets become one large one, and that one is worth the effort. PowerSchool and Canvas show what happens when a great many schools depend on the same system.

This is no argument against platforms. I prefer one well-run system to a hundred poorly run ones. It is an argument for building the platform itself to hold as little as possible: keep names and learning data apart, separate the states from each other, set short deletion periods. Anyone who centralises has to ask what an attacker would get, in the worst case, from a single break-in.

## Digression: Brussels is debating what a pseudonym is worth

While we expand pseudonyms as a safeguard, their legal status is being negotiated in Brussels. The subject is the Digital Omnibus, with which the EU wants to simplify its digital legislation.

The Commission wanted to change the definition of personal data. For anyone unable to identify a person themselves, the data would no longer be personal. At the Chaos Communication Congress in late December, Max Schrems [criticised this sharply](https://www.heise.de/news/40C3-Datenschutz-koennte-unter-den-Omnibus-geraten-11572135.html). After all, many things are pseudonymous, from device IDs to social security numbers. If all of that fell outside the GDPR, he argues, data protection law would be gutted.

In October, the Council of the EU proposed [a different solution](https://www.consilium.europa.eu/en/press/press-releases/2026/10/21/digital-rulebook-council-agrees-position-to-simplify-data-protection-privacy-and-cyber-reporting-rules/). The definition stays, and a separate article is to cover pseudonyms. Under that version too, the data would not be personal for someone who cannot identify the person. Schrems is not convinced by this either. Parliament has not yet settled on a position. So none of it is law.

I am not a lawyer, but I do think about what this could mean for learning apps. A provider working with pseudonyms could then say: the GDPR no longer concerns me. For a single pseudonym, that may sound harmless. It becomes critical when data is combined. Times of day, school, year group, learning progress, device identifier: each piece on its own reveals little. Together they can point to one particular child.

My position is clear: even if the rules end up being interpreted more loosely, the protection must not become looser. The GDPR is not an end in itself. It protects people and their data, meaning all information that belongs to them or can be traced back to them. For children, this applies all the more.

So for me, data minimisation is not a way to get rid of the GDPR. It is a way to serve its purpose better. A pseudonym is an additional safeguard, not a free pass. Anyone working with pseudonymous data about pupils should keep treating it as personal data. Whatever Brussels decides.

With VIDIS, we already make combining data harder today: each provider receives a different pseudonym for the same child.

## If you aren't logged in, you don't even reach the app

A second idea we should talk about more is isolation. Today, almost every learning app is openly reachable on the internet. Anyone can open the login page, probe interfaces and look for known vulnerabilities. Automatically, too, around the clock.

Does it have to be that way? We could reverse the order. An upstream checkpoint first asks: does this person have a valid session with their state's identity system? If so, the connection to the app is opened. If not, they see nothing of the app.

The principle is well known in IT security. The US institute NIST describes it as [zero trust](https://csrc.nist.gov/pubs/sp/800/207/final): checks happen before a session to a resource is even established. For our maths app, that would mean: Friday's vulnerability is still there. But the whole internet can no longer reach it.

This isn't perfect either. A stolen school account still gets through. The checkpoint itself has to be very well secured and always available. And offerings that deliberately work without a login need a different approach. Still, the protection is fairly well encapsulated, and the provider would hardly have to rebuild its app. That buys time, and time is the scarcest resource right now.

## My conclusion

If I sum this up for myself: there is no single solution. A platform takes work off providers' hands but becomes a target itself. Pseudonyms make the loot smaller but don't prevent a break-in. An upstream login check keeps many out, but not everyone. That is exactly why we should keep developing all three in parallel. Each measure catches something another lets through.

And we must not leave providers alone with this. They need support in three areas:

- **Privacy and security by design**, meaning data protection and security from the first sketch, not shortly before the audit.
- **Technical safeguards** they can adopt: templates, ready-made building blocks, and someone they can ask.
- **Continuous compliance**, so that checks happen with every change and not just every two years. I wrote about this in ["Compliance belongs inside the factory, not at the gate"](/en/blog/continuous-compliance/).

In the end, this is about Mira. She can change a password. She can't change her name or her learning history. They are safest where they are never stored in the first place.
