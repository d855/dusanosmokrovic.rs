---
title: "Evals Are Just Tests You're Scared to Write"
description: "You don't need a framework or a platform to start evaluating your AI features. You need thirty examples and a script."
date: 2026-06-24
tags: ["ai", "testing", "llm"]
---

Ask a developer if they test their code and they'll say yes, or at least feel guilty. Ask if they test their AI features and you mostly get a blank look.

I get it. LLM output isn't deterministic, so the usual `assertEquals` doesn't work. The word "evals" makes it sound like a research project. Every vendor wants to sell you an evaluation platform with dashboards. So people skip it and test by vibes: change the prompt, try two inputs, looks fine, ship.

I did exactly that until it bit me. Evals aren't research. They're tests. Slightly weirder tests.

**Start with a spreadsheet.** Seriously. Write down 20 to 50 real inputs and what a good answer looks like for each. Not the exact answer, just what it must contain or must not contain. "Mentions the refund deadline." "Doesn't recommend a competitor." "Under 100 words." That's your eval set. It takes an hour and it's the most valuable hour you'll spend on the feature.

**Check what you can with code.** A lot of checks don't need anything clever. Does the output parse? Does it contain the order number? Is it under the length limit? Is it in the right language? Plain assertions, same as any test. These catch a surprising number of regressions.

**Use a model to grade the rest.** For the fuzzy stuff, like "is this answer correct given this document?", have a second model [grade the output](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests) against your criteria. Keep the grading prompt narrow: one question, yes or no, with a short reason. Spot-check the grader now and then, because it can be wrong too. But it's a lot better than not checking at all.

**Run them on every change.** A prompt edit, a model upgrade, a new chunking strategy, a different temperature. Run the evals before and after and compare. My [first real eval run](/blog/my-first-rag-what-i-got-wrong) showed that two of my last three "improvements" had made things worse. I would never have noticed by hand.

**Track the score, not perfection.** You won't hit 100%, and that's fine. What matters is that the number doesn't drop when you change something. Save the results with the commit hash, so you can see the trend over time.

**Add every bug to the set.** When a user reports a bad answer, that input goes into the evals with the correct expectation. Same as writing a regression test for a bug. Over time the set grows into an accurate picture of what your users actually ask.

My setup is embarrassingly simple. A JSON file of cases, an [Artisan command](https://laravel.com/docs/artisan#writing-commands) that runs them against the current prompt, prints a score and writes a report. It took an afternoon to build. No platform, no dashboard, no subscription.

The best part isn't catching regressions, though it does that. It's confidence. When I want to try a cheaper model or a shorter prompt, I don't have to guess anymore. I run the evals and the numbers tell me. That turns "I'm scared to touch the prompt" into "let's try it and see."
