---
title: "Laravel Queues: What I Learned the Hard Way"
description: "Jobs that run twice, jobs that never finish, jobs that fail silently. The queue settings nobody explains until it's too late."
date: 2026-01-20
tags: ["laravel", "queues", "php"]
---

Queues are one of those things that work perfectly in development and then teach you humility in production. Here's what they've taught me so far.

**Your job will run twice.** Not maybe. Eventually, it will. A worker gets killed mid-job, a deploy restarts everything, a timeout fires a second before the job finished. The queue does what it promised, which is "at least once," and your job runs again.

So every job has to be safe to run twice. Sending an email? Record that it was sent and check before sending. Charging a card? Use an idempotency key. Incrementing a counter? Don't. Calculate the value from source data instead. The question I ask about every job now is: what happens if this runs again right after it finished?

**`retry_after` and `timeout` have to agree.** This one cost me an afternoon. [`retry_after`](https://laravel.com/docs/queues#job-expirations-and-timeouts) in `config/queue.php` is how long the queue waits before assuming a job died and handing it to another worker. `--timeout` on the worker is how long a job can run before it's killed.

If `retry_after` is shorter than your longest job, a second worker picks up a job that's still running. Now you have two copies running at the same time, and you'll spend a while wondering why emails go out twice. Keep `timeout` a few seconds shorter than `retry_after`. Always.

**Failed jobs are not a log, they're a to-do list.** The `failed_jobs` table fills up quietly. Nobody looks at it until a customer asks why their export never arrived. Put failures somewhere you'll see them. A Slack notification, an error tracker, anything. And add a [`failed()` method](https://laravel.com/docs/queues#cleaning-up-after-failed-jobs) to jobs that matter, so a failure tells the user something instead of just disappearing.

**Don't pass models you'll regret.** `SerializesModels` stores the model ID and fetches a fresh copy when the job runs. That's usually what you want. But if the model gets deleted before the job runs, you get a `ModelNotFoundException` and a failed job. Decide what should happen. Sometimes [`$deleteWhenMissingModels = true`](https://laravel.com/docs/queues#ignoring-missing-models) is the right answer. Sometimes the job should store the data it needs instead of a reference.

**Long jobs should be many short jobs.** A job that processes 50,000 rows in one go will eventually hit the timeout, fail at row 48,000 and start over from zero. Split it. Use [`Bus::batch()`](https://laravel.com/docs/queues#job-batching) with chunks, and let each chunk be small enough to finish in seconds. You get progress tracking for free, and a failure only retries one chunk.

**Unique jobs are your friend.** If a user clicks "sync" five times, you probably don't want five syncs. [`ShouldBeUnique`](https://laravel.com/docs/queues#unique-jobs) with a sensible `uniqueId()` makes the extra four disappear. [`WithoutOverlapping`](https://laravel.com/docs/queues#preventing-job-overlaps) middleware does a similar thing for jobs that can't run in parallel.

**Restart workers on deploy.** Workers are long-running PHP processes. They load your code once and keep it in memory. Deploy new code without [`php artisan queue:restart`](https://laravel.com/docs/queues#queue-workers-and-deployment) and your workers keep happily running the old version. This one is in every guide and I still forgot it once.

None of this is complicated. It's just invisible until it breaks. If I could give past me one piece of advice, it'd be this: write every job as if it'll be killed halfway through and run again tomorrow. Because it will.
