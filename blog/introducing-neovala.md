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
