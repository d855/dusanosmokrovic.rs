---
title: "My Pre-Ship Checklist"
description: "Ten boring questions I ask before anything goes to production. Each one is there because I once skipped it."
date: 2026-09-22
tags: ["shipping", "laravel", "workflow"]
---

I don't trust my memory on deploy day. I trust a list.

Every item here earned its place the hard way. It's not exhaustive and it's not fancy. It's just the stuff I've personally forgotten at least once.

**1. Did I actually click through it?** Not "the tests pass." Did I open the app, as a normal user, and do the thing the feature is for? Tests check what I thought to test. Clicking through finds what I didn't think of.

**2. What does the empty state look like?** New user, no data, empty list. It's the first thing every new user sees and the last thing I ever check.

**3. Can it run twice?** Migrations, [jobs](/blog/laravel-queues-the-hard-way), webhooks, commands. If any of them runs twice, does anything break or get duplicated? If yes, fix that before shipping, not after.

**4. Is the migration safe on real data?** Adding a non-nullable column to a table with two million rows behaves very differently from doing it on my local database with twelve. Big table, careful migration. And always know how to roll it back.

**5. Are the queries sane?** I open the query log or [Debugbar](https://github.com/barryvdh/laravel-debugbar) and look at the page with realistic data. N+1 queries hide perfectly in development and show up the moment there's more than five rows.

**6. What happens when the external API is down?** Payment provider, email service, the AI model. One of them will be slow or down at some point. Does the user see a useful message, or a spinner forever?

**7. Is it behind the right permissions?** Can a user see another user's data by changing an ID in the URL? I check this for every new route. It's the most embarrassing kind of bug, and the easiest to prevent.

**8. Are new env variables everywhere?** Added a new config key? It needs to be in `.env.example`, in production, and in staging. Missing env vars are the classic "works on my machine."

**9. Will I know if it breaks?** Errors go to a tracker, failed jobs send an alert, and the new feature logs enough that I could debug it from logs alone. If it breaks at 3am, I want to find out from an alert, not from an angry email.

**10. Can I turn it off?** For anything risky, a feature flag or at least a quick way to roll back. Shipping is less scary when undoing it is easy.

That's it. It takes ten minutes. It's saved me many more than ten hours.

The list changes over time. When something breaks in production, I ask whether a question on this list would have caught it. If not, I add one. That's the only rule. The checklist is basically a record of every mistake I don't want to make twice.
