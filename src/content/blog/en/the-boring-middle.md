---
title: "The Boring Middle"
description: "Side projects don't die at the start or the end. They die in the middle, and the middle is where you find out if you actually wanted the thing."
date: 2025-11-18
tags: ["side-projects", "shipping"]
---

Every side project I've abandoned died in the same place. Not at the start, the start is the fun part. Not at the end either, I rarely got that far. They died in the middle.

The start is a rush. New repo, fresh `composer create-project`, the first screen comes together in an evening. You can see the whole thing in your head and it's beautiful.

Then you hit the boring middle. Auth. Password resets. Settings pages. Validation messages. The empty state for a list that has nothing in it yet. Deploy scripts. The email that goes out when someone signs up. None of it is interesting, all of it is required, and there's a lot of it.

This is where the project quietly stops getting commits.

**The middle is a filter.** I used to think I quit because I got busy. Mostly I quit because the middle showed me I didn't care about the idea enough to do the boring parts for it. That's useful information. Not every idea deserves to be finished, and the middle is very good at telling you which ones don't.

**But some of them did deserve it.** And those died too, because the middle was simply too long. A good idea, a free weekend, and three weekends of plumbing between me and something I could show anyone.

Here's what changed how I deal with it.

**I cut the middle before I start.** Before writing any code, I write down the one thing the project does. Then I list everything else and ask what happens if it doesn't exist. No settings page? Hardcode the settings. No password reset? Magic links. No admin? Edit the database directly. Most of the middle turns out to be stuff I added because "real apps have it."

**I reuse the middle.** I have a starter I copy for every new Laravel project. Auth is done, deploy is done, the layout is done, error pages are done. It's not a framework, it's just the last project with the business logic deleted. The boring parts are boring because they're the same every time, so do them once.

**I let the model do the middle.** This is the [2026 part](/blog/my-workflow-in-2026). The boring middle is exactly what AI is good at. CRUD screens, form validation, a settings page that mirrors a model, the welcome email. It's well-trodden code with a million examples. What used to be three weekends is an afternoon of describing and reviewing. I still [read every line](/blog/reviewing-code-you-didnt-write), but reading is faster than writing.

**I ship ugly.** The first version people see doesn't need a landing page. It needs to do the one thing. I've never had someone refuse to use a tool because the footer was missing.

The funny side effect: now that the middle is short, I have to be more honest about the filter. When the boring parts took three weekends, I could tell myself the idea was good and I just didn't have time. Now the middle takes an afternoon. If I still don't finish, it wasn't the middle. It was the idea.

That's fine too. A dead side project still taught me something. It just shouldn't take a month to find out.
