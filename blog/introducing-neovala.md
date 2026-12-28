---
layout: post
title: "Introducing NeoVala: A Vala Fork"
description: The announcement post of this NeoVala (A Vala Fork), and how you can get involved!
date: "2026-12-28"
authors:
  - Colin Kiama
---

## What is NeoVala?

NeoVala is a fork of the Vala programming language, that is maintained in a way to encourage consistent, accelerated progress across its entire ecosystem.

The syntax inspired by C, C# and Java; automatic memory management, native performance, C interopability and great integration with the GObject type system and wider GNOME platform are all still here. The ability to use the langauge without `GLib`, via the `libc` profile is still an option too!

These will still be the some of the key selling points of the language for the foreseeable future.

## Why Does NeoVala Exist? (Why Fork Vala?)

Currently Vala is capable enough to be used build large areas of Linux distros like:
- [SintyOS](https://sinty.dev/)
- [elementaryOS](https://elementary.io/)

There are also currently impressive GUI apps made today using Vala such as:
- [Tuba](https://tuba.geopjr.dev/) (Fediverse Client)
- [Planify](https://useplanify.com/) (Task Manager app)
- [GNOME Boxes](https://apps.gnome.org/Boxes/) (Operating System Virtualization Software)

These great feats show what Vala is capable of today show how much potential the language has however, the language itself has been going through issues with low compiler repo activity these past few years. Not because not enough people want to contribute to the compiler, but because people aren't able to get their changes merged in. The [Let's Move Vala Forward - GNOME Discourse forum post](https://discourse.gnome.org/t/lets-move-vala-forward/34595) explains the situation in detail.

Despite efforts to help improve the situation, I didn't see a timeline where the issues could be resolved that I was happy with. So instead, I'm forking Vala to give it a chance to achieve its full potential.

So NeoVala is the proposed solution I have for the issues the community has been facing for years.

## What Does The Roadmap Look Like?

While generally we want to merge in pull requests from the Vala compiler repo that need little to no changes at first, there is an overall focus for each year of the programming language. Here's short summary:

- **Year 1**: Foundations and ensuring a great first experience of the language
- **Year 2**: Tooling
- **Year 3**: Improving platform reach and expanding the community

[View the Roadmap page for more details](/roadmap)

Please note that this is just a proposed plan. The timelines could be much faster in reality for example.

## How Can You Help?

Repositories directly associated with NeoVala will be located in the [NeoVala Github Organisation](https://github.com/neovala)

As of writing the following repos are available now!:
- **neovala** - Compiler Repo: [https://github.com/neovala/neovala](https://github.com/neovala/neovala)
- **neovala-www**: - Main Website Repo (What you're reading now!): [https://github.com/neovala/neovala-www](https://github.com/neovala/neovala-www)
- **neovala-docs** - Documentation Wesbite Repo: [https://github.com/neovala/neovala-docs](https://github.com/neovala/neovala-docs)
- **brand** - Artwork and asset usage guidelines: [https://github.com/neovala/brand](https://github.com/neovala/brand)

Feel free to check them out and make contributions to them.

### For Most People:

- Create and discuss [issues](https://github.com/neovala/neovala/issues) in repos (for example: [compiler repo](https://github.com/neovala/neovala))
- Submit pull requests to the repos
- Participate in disucssions in the [NeoVala Community Discord Server](https://discord.gg/jtj4fWNskQ) or in the [GNOME Discourse forums under the 'vala' tag](https://discourse.gnome.org/tag/vala). Other places of discussions will be considered over time. This is just the start.
- Spread the word about the language

### For People Who Want To Help Run The Langauge

For the long-term sustainability of the language, it's recommended that multiple people are involved in helping the proejct run.

These are the roles available can have:
- **Core Maintainers**: Set the project's direction, own the charter, and decide when a discussion in one area cannot reach agreement
- **Stewards**: Maintain specific areas of the language:
  - Compiler
  - VAPI
  - Tooling and docs
- **Community Helpers**: Look after onboarding, events, mentoring and communications.
- **Reviewers**: Trusted contributor with code review rights in one area. Their approval of a code change allows the merge checks to pass.

If you're interested, please reach out. [NeoVala Community Discord Server](https://discord.gg/jtj4fWNskQ) would be the ideal place but you can share your interest in the [GNOME Discourse forum](https://discourse.gnome.org/tag/vala) or by creating an issue in the [NeoVala compiler repo](https://github.com/neovala/neovala) too.

Also, within the the core maintainers, there is one person that also gets granted the **Lead Maintainer** role who has the ulimate final say, however that role is taken up by me until further notice!

For more information about how this project is ran, check out the [Governance page](/governance) and the [Charter page](/governance/charter).

### Closing Statements

Feel free discuss with the NeoVala community in the [Community Discord Server](https://discord.gg/jtj4fWNskQ) and [GNOME Discourse Forum (via 'vala' tag)](https://discourse.gnome.org/tag/vala)

See you soon!
