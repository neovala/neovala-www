---
title: NeoVala Roadmap
description: Where the NeoVala project is heading, in a now, next and later plan.
---

# Roadmap

NeoVala is a community fork of Vala. This roadmap shows where the project is heading. It is a guide, not a promise: the project is volunteer-run, and dates and scope will change. Day-to-day work is tracked in the [issue trackers](https://github.com/neovala/neovala/issues) and [milestones](https://github.com/neovala/neovala/milestones) in the [NeoVala organisation on GitHub](https://github.com/neovala).

Consider this a guide that shows what our main priorities are. Some things can happen sooner or later than shown here, or in a different way.

## Now (Year 1): foundations and the first hour for new users

- **Governance:** a short charter, named stewards (Compiler, VAPI, Tooling and docs), and merge rights for trusted reviewers in each area.
- **Hosting:** the GitHub organisation; the website at [neovala.dev](https://neovala.dev) and docs at [docs.neovala.dev](https://docs.neovala.dev).
- **Language stability first:** work through the GObject gap list, fix compiler crashes and wrong C output, add a regression test for each fix, and publish a stability and deprecation policy.
- **Documentation:** a docs site ([docs.neovala.dev](https://docs.neovala.dev)), a non-GTK "start here" path, code samples built in CI, GTK4 and Libadwaita tutorial series, and fully documenting the Valadoc `--wiki` option.
- **The `nvala` command-line program:** a command for creating a new project from a template, then building and running it. It will take some inspiration from [valdo](https://github.com/vala-lang/valdo).
- **New names:** NeoVala source files end in `.nvala`, binding files end in `.nvapi`, and the compiler is called `nvalac`.
- **Build system:** a Meson build for the compiler, started next to Autotools.

## Next (Year 2): tooling

- **Compiler support for tooling:** error-tolerant parsing, precise source locations and diagnostics.
- **Language server (VLS):** triage, a CI corpus of real projects, and fixing the most frequent crashes, completion and go-to-definition issues.
- **Editors:** an official VS Code extension, plus documented setup for Neovim, Emacs and GNOME Builder; release binaries.
- **Build system:** Meson becomes the default build and Autotools is retired.

## Later (Year 3): reach and community

- Windows and macOS installers and CI.
- A documented "no GTK" path and posix-profile guides.
- A reference library callable from Python, JavaScript and Ruby through GObject Introspection.
- An "Are We X Yet?" tracker, a "Rewrite It In NeoVala" hackathon and a mentorship programme.

## Ideas, not plans

A package registry for VAPIs and a modern dependency model are ideas for later. NeoVala keeps Vala's current approach for now (pkg-config, installed and bundled VAPIs, Meson). The focus is the core language and its tooling.

## Compatibility note

NeoVala syntax tries to stay backwards compatible with Vala, `nvalac` also accepts `.vala` and `.vapi` files for now, and breaking changes are recorded in a public compatibility log.
