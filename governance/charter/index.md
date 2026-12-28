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
- **Core Maintainer:** a member of the group that holds responsibility for the project. The Core Maintainers set the project's direction, own this charter, and decide when a discussion in one area cannot reach agreement.
- **Lead Maintainer:** the one Core Maintainer who has the ultimate final say on any decision across the project.

## Core Maintainers

We suggest having at least three to five Core Maintainers at any given time. There can be more than five, up to a hard limit of ten.

Anyone is free to put themselves forward, or to nominate someone else, to be considered for a Core Maintainer role. The Lead Maintainer can appoint new Core Maintainers. If the Core Maintainers cannot get in contact with the Lead Maintainer for 14 days, they can appoint new Core Maintainers themselves.

A Core Maintainer who has been inactive for one year can be removed from the role by the Lead Maintainer, or by a [fail-safe](#fail-safe), usually in an emergency where action needs to be taken quickly.

Where this charter refers to the most senior Core Maintainer or steward, it means the one who has held that role consecutively for the longest time.

## Ties in seniority

If people are tied for seniority:

1. The people in the tie decide amongst themselves who steps up.
2. If they cannot, people in higher roles decide for them.
3. If nobody in a higher role is available, a [fail-safe](#fail-safe) decides.
4. If no fail-safe can be contacted for 7 days, or an urgent issue needs a decision in less than 7 days and no fail-safe can be contacted in time, the tie is settled for that instance by a game of chance, such as a dice roll or rock, paper, scissors.

## Lead Maintainer

The current Lead Maintainer can appoint anyone they want as their replacement. A replacement who is not already a Core Maintainer becomes one, within the limit of ten.

If the Lead Maintainer role is vacant, the most senior Core Maintainer is automatically assigned to it.

If the Lead Maintainer is inactive for one year:

1. The most senior of the other Core Maintainers is granted the role if they put themselves forward.
2. If, after 14 days, the Lead Maintainer has not become active again and the most senior Core Maintainer has not put themselves forward, the Core Maintainers decide amongst themselves who becomes the Lead Maintainer.

## Fail-safe

A fail-safe is a person with Fail-safe permissions. A fail-safe always has the permissions of the Lead Maintainer, even when not explicitly holding the role. This is so that the project does not stagnate, for example if all Core Maintainers are inactive for a period of time. If a fail-safe and the Lead Maintainer disagree, the Lead Maintainer's decision wins. If the two fail-safes disagree while the Lead Maintainer is unavailable, the founder's decision wins.

There are two fail-safes:

- **The founder:** the founder of NeoVala, Colin Kiama, is a fail-safe for as long as they live.
- **The second fail-safe:** the most senior Core Maintainer who is neither the founder nor the Lead Maintainer.

The second fail-safe's permissions pass to the next eligible person when the holder:

- becomes the Lead Maintainer,
- passes away, or
- declares that they no longer want to be a fail-safe.

If there is no eligible Core Maintainer, the most senior steward who is not the founder is the second fail-safe, and the permissions pass on under the same conditions.

If the founder passes away, only the second fail-safe remains.

## If there are no Core Maintainers

In the unlikely event that every Core Maintainer position is vacant, the three most senior stewards automatically become Core Maintainers. The most senior of those three becomes the Lead Maintainer. If there are fewer than three stewards, all who are available step up. If that fails, a [fail-safe](#fail-safe) keeps the project moving.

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

The Lead Maintainer has the ultimate final say on any decision.

## Merging changes

Stewards can merge changes in their area, and Core Maintainers can merge changes in any area. They can merge on their own judgement, so a decision never waits for a second person. A second review is encouraged for big changes (breaking changes, new language features, anything decided in a design proposal), and CI must pass. Every area aims to have at least two people who can merge, so merging does not depend on one person's availability.

## Issues and design proposals

Bugs, feature requests and design proposals are all filed as issues in the [compiler repository](https://github.com/neovala/neovala/issues), using the issue templates there. Problems with the website and docs are filed in their own repositories.

A design proposal asks for the motivation, the design, the impact on compatibility with Vala, the alternatives and the unresolved questions. Public comment happens on the issue; long technical threads can move to the [community Discord](https://discord.gg/jtj4fWNskQ), with the outcome written back to the issue. The owning steward and the area's active maintainers decide, and accepted decisions are summarised on the docs site.

Changes to syntax or semantics also need a migration note and, where they break existing code, a deprecation window of at least one release cycle. Breaking changes are recorded in the public compatibility log.

## Changing this charter

This charter will be reviewed after a year of use. Changes are proposed as design proposals and decided by the Core Maintainers.
