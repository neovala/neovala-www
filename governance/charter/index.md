---
title: NeoVala Charter
description: How the NeoVala project is run, who makes decisions and how to take part.
---

# Charter

This charter says how NeoVala is run. It is short on purpose: the project is volunteer-run, so the rules are kept to what is needed so that no decision or release depends on one person. To see who holds each role today, see [People](/governance/people/).

## Roles

- **Contributor:** anyone who files an issue, sends a change, improves the docs or helps others.
- **Reviewer:** a trusted contributor with code review rights in one area. Their approval of a code change allows the merge checks to pass. Reviewers do not have merge rights.
- **Community helper:** someone who looks after onboarding, events, mentoring or communications. Membership is open and informal.
- **Steward:** a person responsible for one area of the project. The Core Maintainers appoint stewards.
- **Core Maintainer:** a member of the group that holds final responsibility for the project. The aim is a group of three to five people, drawn from active maintainers. The Core Maintainers set the project's direction, own this charter, and decide when a discussion in one area cannot reach agreement.

## Areas and stewards

The project is split into three areas. We aim for each area to have one or two stewards, but there is no hard limit on how many it can have. Core Maintainers cover areas where stewards are not available. Stewards review changes, triage issues, keep the area healthy and publish a short report each quarter.

- **Compiler:** `nvalac`, code generation, language semantics, GObject Introspection output, releases, and the stability and deprecation policy.
- **VAPI:** bindings and their quality.
- **Tooling and docs:** the language server, the `nvala` command-line program, build integration, editor support, documentation tooling, and the website and docs sites.

Core Maintainers appoint stewards. Anyone is free to put themselves forward, or to nominate someone else, for the Core Maintainers to consider.

Stewards are expected to serve at least one quarter (3 months). The role renews automatically until the steward decides to step down. A steward who is inactive for a quarter (3 months), without any reason explaining their absence, can be stripped of the role.

## Community helpers

Community helpers look after the people side of the project: onboarding, events, mentoring and communications. Membership is open and informal. If you would like to help, say hello on the [NeoVala Discord](https://discord.gg/jtj4fWNskQ).

## How decisions are made

1. Most decisions happen in the open, in an issue or pull request, and are settled by lazy consensus: if nobody with a stake in the area objects, the change goes ahead.
2. If there is disagreement, the steward and the area's active maintainers decide by consensus.
3. If that stalls, the Core Maintainers decide. Decisions that cross areas go straight to the Core Maintainers.

## Merging changes

Stewards can merge changes in their area, and Core Maintainers can merge changes in any area. They can merge on their own judgement, so a decision never waits for a second person. A second review is encouraged for big changes (breaking changes, new language features, anything decided in a design proposal), and CI must pass. Every area aims to have at least two people who can merge, so merging does not depend on one person's availability.

## Issues and design proposals

Bugs, feature requests and design proposals are all filed as issues in the [compiler repository](https://github.com/neovala/neovala/issues), using the issue templates there. Problems with the website and docs are filed in their own repositories.

A design proposal asks for the motivation, the design, the impact on compatibility with Vala, the alternatives and the unresolved questions. Public comment happens on the issue; long technical threads can move to the [community Discord](https://discord.gg/jtj4fWNskQ), with the outcome written back to the issue. The owning steward and the area's active maintainers decide, and accepted decisions are summarised on the docs site.

Changes to syntax or semantics also need a migration note and, where they break existing code, a deprecation window of at least one release cycle. Breaking changes are recorded in the public compatibility log.

## Changing this charter

This charter will be reviewed after a year of use. Changes are proposed as design proposals and decided by the Core Maintainers.
