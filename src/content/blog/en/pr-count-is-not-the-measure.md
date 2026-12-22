---
title: "PR Count Is Not the Measure"
description: "A popular post ranks developers by how many PRs their agents ship each month. In B2B work, the number that matters is how many of those changes were the right ones."
date: 2026-12-22
tags: ["ai", "career", "workflow"]
---

A post on daily.dev has been going around this week: [2027 is the year developers split in two](https://daily.dev/posts/2027-is-the-year-developers-split-in-two-zh0htoeaj). The author proposes a five-level ladder of AI adoption. At the bottom is the "artisan" who writes code by hand and ships around 10 PRs a month. At the top is the "overlord" who runs a swarm of agents and ships 1,000+.

It's a fun read, and the author is upfront that the numbers are ballpark estimates and that PRs are only an approximate metric. I agree with a lot of it. Agents are changing how the work gets done, and developers who refuse to learn them are going to have a harder time.

But the post picked a unit, and the unit is what people will remember. So I want to argue with the unit.

**A PR is a cost, not a result.** Every pull request is a change somebody has to review, deploy, and live with. In a B2B app, it's also something a client's team might have to relearn. It might change a report the accountant depends on. It might need a migration that runs at night on a table with a few million rows.

None of that is bad. It's the job. But it means PRs sit on the expense side of the ledger. Counting them as output is a bit like measuring a sales team by how many emails they sent.

**The number is easy to move.** One commenter on the post pointed this out right away: split your tickets into smaller pieces and your PR count goes up, along with your token bill. Nothing else changes.

This is Goodhart's law, and it's not new. Lines of code, story points, tickets closed. Every one of them was a reasonable signal until people started aiming at it. What's new is that agents can game a metric faster and more tirelessly than any human ever could. They're not even trying to game it. They just do what you point them at.

**What I actually care about.** When I look back at a month of work on a client project, the questions I ask are boring:

- Did the thing we shipped solve the problem the client had, or the problem they described?
- Did anything break in production?
- Is the code still something I can change next month without fear?
- Did I say [no](/blog/saying-no) to the things that weren't worth building?

A month where I shipped three changes can be a great month. If one of them was the approval flow the client's ops team had been working around by email for a year, it was. A month with a hundred PRs can be a bad one, if half of them were churn and one of them quietly broke an export.

**Throughput isn't the bottleneck in most B2B work.** This is the part I think gets lost. In the kind of projects I do, the slow part was rarely typing. It was finding out how the business really works. Getting a decision out of someone who's in meetings all week. Waiting for the client's team to test something properly.

An agent swarm doesn't make the client's accountant reply faster. It doesn't make the ERP vendor document their API. If anything, faster code production makes the gap more obvious. You end up with a pile of finished features waiting on a conversation nobody has had yet.

I wrote about this from the pricing side in [What's Left When Typing Is Free](/blog/whats-left-when-typing-is-free). The short version: when code gets cheap, the expensive part is knowing what to build and standing behind it.

**Review doesn't scale like generation does.** The top levels of the ladder assume a human can sign off on hundreds of changes a month. Maybe, for some kinds of work. Dependency bumps, lint fixes, small performance tweaks with good benchmarks. That's real, and I'm happy to let agents do more of it.

But for changes that touch money, permissions, or a client's data, my review is the [only thing standing between a confident draft and production](/blog/reviewing-code-you-didnt-write). If I'm looking at 300 of those a month, I'm not reviewing anymore. I'm the rubber stamp, which, to be fair, is exactly what the post calls level 3.

So the honest version of the ladder, at least for me, isn't about volume. It's about which changes I let through without reading them line by line, and which ones I never will.

**What I'd measure instead.** If you want a number, I'd pick ones that are harder to inflate:

- How often a change has to be reverted or hotfixed.
- How long it takes from "the client asked" to "the client is using it", not to "the PR is merged".
- How much of what you shipped is still in use three months later.
- How many support questions a feature generates after launch.

None of these care whether a human or an agent typed the code. They care whether the work was right. That's the part that's still on you.

**Where I agree with the post.** The split is real. Some developers will use agents to do more of the right work, faster. Some will use them to produce more of everything. And some will avoid them and fall behind. I'd much rather be in the first group than chase a spot on a ladder measured in PRs.

The best months I've had weren't the busiest ones. They were the ones where I understood the problem early, built the smallest thing that solved it, and nothing broke. Agents make that easier now. They don't make it automatic.

Ship less, ship the right thing, and use the time you save to understand the next problem better. That doesn't make a great chart. It makes for good software, and clients who keep calling back for the right reasons.
