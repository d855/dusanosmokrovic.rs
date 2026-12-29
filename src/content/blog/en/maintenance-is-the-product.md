---
title: "Maintenance Is the Product Now"
description: "December brought security fixes for Laravel, PHP and Postgres, plus two end-of-support dates. For client work, keeping an app alive is no longer the boring part after the project. It's the part they're paying for."
date: 2026-12-29
tags: ["career", "product", "clients"]
---

If you keep PHP apps running for clients, December was a busy month.

On December 3 and 4, Laravel published [22 security advisories](https://dev.to/geekspark/laravel-security-update-dec-2026-22-cves-safe-versions-and-the-composer-commands-to-patch-2bb9) for the framework, mostly around validation rules, JSON request bodies, signed URLs and mass assignment. The fixes landed in 13.44.1 and 12.74.0. Laravel 11 got nothing, because its security support ended in March.

On December 11, the Postgres project [announced](https://www.postgresql.org/about/news/changes-to-the-postgresql-minor-release-schedule-3482/) that starting in February, minor releases will ship every two months instead of every three. The reason they gave: they fixed more security vulnerabilities in the past six months than in the ten years before that.

On December 17, PHP shipped a [security release](https://www.aikido.dev/blog/php-security-release-17-december-2026) with 15 CVEs, patched across every supported branch from 8.2 to 8.6.

And in two days, on December 31, [PHP 8.2 stops getting security fixes](https://www.php.net/supported-versions.php). Laravel 12, which still runs on 8.2, has [security support until February 24](https://laravel.com/docs/releases).

None of this is a crisis. It's just the calendar. But it's a good moment to say something I think a lot of us avoid saying to clients.

**"Done" doesn't exist.** Most clients think of software the way they think of a website from 2010. You build it, you launch it, it sits there and works. Maybe you come back in two years for a redesign.

That was never really true, but for a long time you could get away with it. A Laravel app left alone for a year would usually keep working. It would just quietly fall behind.

That window is getting shorter. When the database you depend on moves to a faster patch schedule because the bug reports keep coming, that's a signal. More people are looking for holes, and more tools are helping them. I don't know every reason behind it, but I don't need to. What matters is what it means for the app I built.

**What I tell clients.** I try not to scare anyone. Fear works once, and then it turns you into the person who always has bad news. Instead I show them the calendar.

Here's the framework version you're on. Here's when it stops getting fixes. Here's the PHP version, the Postgres version, the same two dates. Here's what happens after: nothing breaks on that day. It just means that when the next advisory comes out, there's no patch for you, and the fix becomes an upgrade project instead of a ten-minute update.

Most people understand that right away. They have the same conversation about their laptops, their cars and their office lease. Software is just the one thing nobody explained to them.

**What a maintenance retainer actually covers.** "Maintenance" is a vague word, and vague things are easy to cut from a budget. So I spell it out:

- Applying security releases for the framework, PHP, Postgres and dependencies, within a set time after they come out.
- Staying on a supported version of each, which means planning the bigger upgrades before the deadline, not after.
- Watching errors, queue failures and slow queries, and fixing the ones that matter.
- Keeping backups tested, not just configured.
- A short monthly note: what was updated, what's coming up, what I'd recommend.

That last one is the most important. A retainer where nothing visible happens looks like money for nothing. A monthly note that says "applied the December Laravel and PHP security releases, PHP 8.2 support ends this month, here's the plan" makes the work real.

**Keep it separate from feature work.** The worst version of maintenance is the one hidden inside feature estimates. Then every new feature looks expensive, nobody knows why, and when the client cuts the feature budget, the upkeep goes with it.

I'd much rather have two lines on the invoice. One is the cost of keeping the app safe and current. The other is the cost of making it do new things. The client can argue about the second one as much as they want. The first one is like insurance. You can choose not to pay it, but you should know what you're choosing.

**Where AI changes the math.** I wrote in [What's Left When Typing Is Free](/blog/whats-left-when-typing-is-free) that when code gets cheap, the expensive part is knowing what to build and standing behind it. Maintenance is the "standing behind it" part, stretched over years.

AI tools make building faster, and they make a lot of upgrade work faster too. Bumping versions, fixing deprecations, updating tests. That's real, and I use it. But the result is that more software gets built, by more people, faster. Every app that gets built needs someone who will apply next month's security release. Fast building creates more upkeep. It doesn't remove it.

And upkeep is where trust comes from. A client doesn't really know whether my code is good. They do know whether their app was patched the week a big advisory came out, and whether I told them about PHP 8.2 before December 31 or after.

**The boring part is the product.** For years I treated maintenance as what happens after the real project. The fun part was building. Maintenance was something I had to remember to sell.

I think that's backwards now. The build is a one-time event. Keeping it safe, current and working is the relationship. It's also the part that's hardest to replace with a cheaper quote or a weekend of prompting.

So if you have clients on Laravel 11, PHP 8.2 or a Postgres version you haven't touched in a while, this week is a good time to send that email. Don't send a warning. Send the calendar, with a plan attached.
