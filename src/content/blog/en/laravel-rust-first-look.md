---
title: "Laravel Rust: A Laravel Dev's First Look"
description: "Laravel just shipped a framework that isn't written in PHP. What it is, what's actually new, and whether a PHP shop like mine should care yet."
date: 2026-12-02
tags: ["laravel", "rust", "architecture"]
---

On December 1st, Laravel shipped a second framework. It's called [Laravel Rust](https://laravel.com/rust), and no, it's not a PHP extension or a faster runtime for the Laravel you already have. It's a new web framework, written in Rust, built on Axum and Tokio, with Laravel's conventions on top. It's open source (MIT) and in beta.

I build B2B stuff in Laravel for a living, so I went through the docs. Here's my take.

**It's batteries-included, for real.** Routing, middleware, validation, auth, an ORM with migrations, queues with chains and batches, a scheduler, mail, notifications, broadcasting with Reverb, testing fakes. And full Inertia support for React, Vue, and Svelte. If you've ever tried to build a web app in Rust, you know the usual experience is picking a router and then gluing ten crates together and hoping they agree. This is the opposite.

**It feels familiar.** The CLI is just `laravel` now, and it replaces `php artisan`:

```bash
laravel new example-app --rust
cd example-app
laravel migrate
laravel dev
```

`laravel dev` starts the server, a queue worker, and Vite together. New apps come with Inertia, React, TypeScript, Tailwind, and Postgres by default. Basically my stack, minus PHP.

**The compiler does the boring checks.** This is the part I like most. Queries are typed, so comparing a column to the wrong type fails the build, not production:

```rust
let posts = Post::query()
    .filter(Post::votes.gt(100))
    .order_by(Post::published_at.desc())
    .get()
    .await?;
```

Input structs carry their validation rules, and they have to say who's allowed to submit them. Forget that, and it doesn't compile:

```rust
#[laravel::input(fills = Post)]
#[validate(authenticated)]
pub struct StorePost {
    #[validate(required, max_length(255))]
    title: String,
}
```

Fill structs only fill the columns you declare, so mass assignment bugs are gone by design. And there's no lazy loading. You load relationships up front with `with`, so N+1 queries just can't sneak in. That list reads like my code review checklist.

**Durable workflows are genuinely new.** Not new to Rust. New to Laravel, period. You write a multi-day flow as one async function, every step is checkpointed, and while it sleeps it doesn't hold a worker. It runs on your normal queue workers, no separate orchestration service:

```rust
#[workflow]
impl OnboardUser {
    async fn handle(self, run: &Run) -> laravel::Result<()> {
        run.step("send welcome", self.send_welcome()).await?;
        run.sleep(3.days()).await?;
        // ...
        Ok(())
    }
}
```

If you've ever built this by hand with delayed jobs and a status column, you know why it matters. I'd love to see it in PHP Laravel too.

**The numbers, with salt.** Laravel's [benchmark](https://laravel.com/blog/laravel-rust-benchmark) has Laravel Rust at 1,774 requests per second vs 97 for Laravel PHP, 16 MB of memory vs 134 MB, on a 1 vCPU box. Big gap. But it's a simple two-endpoint API, run by the company selling the hosting, and the PHP side was Octane on FrankenPHP with 4 workers. The [repo is public](https://github.com/laravel/laravel-framework-benchmarking-2026), so go poke at it. The tradeoff they're honest about: a cold build on Laravel Cloud takes about 3 minutes vs 27 seconds for PHP.

**It's built for agents.** New apps ship with `AGENTS.md`, `CLAUDE.md`, and skills for coding agents, and the crate bundles docs that match its version. The pitch is basically: if agents write more of the code, you want a strict compiler checking their work. I [already work that way](/blog/my-workflow-in-2026), and it's a convincing argument. A type error is cheaper than a [review comment](/blog/reviewing-code-you-didnt-write).

**Who's it for right now?** It's beta, and APIs can still change before 1.0. The team says they want to call it stable after six to eight weeks of feedback. So now is the time to play with it and tell them what breaks, not to move a production app over.

The sweet spot is clear, though. Services that need to be fast and cheap to run: APIs, webhook receivers, real-time stuff, anything that scales to zero and has to wake up quickly. One binary, 16 MB of memory, no PHP-FPM, no Composer on the server. And if you already know Laravel, you're not starting over in Rust. You already know where everything goes.

The part that sticks with me is the bet itself. Laravel is saying Laravel isn't a PHP framework. It's a way of building things. Now we get to find out if that holds in another language.
