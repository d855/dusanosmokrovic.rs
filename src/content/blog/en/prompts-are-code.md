---
title: "Prompts Are Code"
description: "If a string decides how your product behaves, it belongs in version control, code review and tests. Not in a dashboard."
date: 2026-06-03
tags: ["ai", "llm", "workflow"]
---

On one project, the prompts lived in a database table. There was an admin screen to edit them, so "non-developers could tweak the AI." It sounded flexible.

In practice it meant the product changed behavior and nobody knew why. Someone edited a prompt on Tuesday, the summaries got worse on Wednesday, and by Friday we were reading logs trying to work out what had happened. There was no diff. There was no history. There was a text field and whoever touched it last.

We moved the prompts into the repo and the problems mostly went away. Here's how I handle them now.

**Prompts live in files.** One file per prompt, next to the code that uses it. I use [Blade templates](https://laravel.com/docs/blade) for them, since Laravel already knows how to render those and it gives me variables, conditionals and includes for free. A prompt is a view that renders text for a model instead of HTML for a browser.

**Prompts get reviewed.** A change to a prompt is a change to the product, so it goes through a pull request like any other change. Reviewers see the diff. "Removed the line about being concise" is a lot easier to catch in a diff than in a database.

**Prompts get tested.** Not unit tests in the usual sense, since the output isn't deterministic. But a prompt change runs against a small set of [eval cases](/blog/evals-are-just-tests) before it merges. If the summaries suddenly get twice as long or start missing the key fact, I find out in CI instead of from a user.

**Version the model too.** A prompt tuned for one model can behave differently on another. I pin the exact model version in config, next to the prompts, and treat a model upgrade like a dependency upgrade. Run the evals, read the diffs, then ship.

**Keep prompts boring.** The best prompts I've written read like good documentation. Clear role, clear task, examples of good output, a list of things not to do. No "you are a world-class expert," no threats, no tipping. If a new teammate could read the prompt and do the task themselves, the model probably can too.

**Write down why.** Prompts collect weird lines over time. "Never mention competitors." "Always use metric units." "Do not start with 'Great question'." Six months later nobody remembers why they're there, and nobody dares to remove them. A short comment above each odd rule saves a lot of archaeology.

The objection is always the same: "But then product people can't change the prompts." That's true, and I think it's fine. They can open a PR, or ask someone who can. The friction is the point. The prompt is the most important line of code in an AI feature, and it should be the hardest one to change by accident.
