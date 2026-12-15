---
title: "Store Transitions, Not Just Status"
description: "A status column tells you where a record is. A transitions table tells you how it got there, who moved it, and how long it sat. In B2B apps, that second part is the one clients ask about."
date: 2026-12-14
tags: ["laravel", "postgres", "architecture"]
---

Every B2B app I've worked on has a table with a `status` column. Orders, invoices, quotes, returns, approvals. It starts as a string, becomes an enum, and for a while everyone's happy.

Then the client calls. "Who cancelled this order? When? It was approved yesterday." And you open the database, look at a row that says `cancelled`, and realize the column has been overwriting the answer every time it changed.

A status column is a snapshot. What people actually ask about is the history.

**The fix is one extra table.** Keep the status column, because it's fast to filter on. But every time it changes, write a row that says what happened:

```php
Schema::create('order_transitions', function (Blueprint $table) {
    $table->id();
    $table->foreignId('order_id')->constrained()->cascadeOnDelete();
    $table->string('from_status')->nullable();
    $table->string('to_status');
    $table->foreignId('user_id')->nullable()->constrained();
    $table->string('reason')->nullable();
    $table->jsonb('meta')->nullable();
    $table->timestamps();

    $table->index(['order_id', 'created_at']);
});
```

`from_status` is nullable for the first row, when the order is created. `user_id` is nullable because sometimes the system does it, a scheduled job or a webhook from the ERP. `meta` is for whatever that specific transition needs, like a tracking number when something ships.

**Make the allowed moves explicit.** If transitions are just `$order->update(['status' => ...])` scattered across controllers, nothing stops a shipped order from going back to draft. Put the rules in the enum, where you can read them in one place:

```php
enum OrderStatus: string
{
    case Draft = 'draft';
    case Submitted = 'submitted';
    case Approved = 'approved';
    case Shipped = 'shipped';
    case Cancelled = 'cancelled';

    public function canMoveTo(self $to): bool
    {
        return in_array($to, match ($this) {
            self::Draft => [self::Submitted, self::Cancelled],
            self::Submitted => [self::Approved, self::Cancelled],
            self::Approved => [self::Shipped, self::Cancelled],
            self::Shipped, self::Cancelled => [],
        }, true);
    }
}
```

That `match` is your state diagram. When the client asks "can an approved order be cancelled?", you don't go digging. You read six lines.

**One door in.** Then there's exactly one place that changes the status. I use actions for everything anyway, so it's an action:

```php
final class TransitionOrder
{
    public function handle(Order $order, OrderStatus $to, ?User $by = null, ?string $reason = null): Order
    {
        return DB::transaction(function () use ($order, $to, $by, $reason) {
            $order = Order::whereKey($order->id)->lockForUpdate()->firstOrFail();

            if (! $order->status->canMoveTo($to)) {
                throw InvalidTransition::between($order->status, $to);
            }

            $order->transitions()->create([
                'from_status' => $order->status->value,
                'to_status' => $to->value,
                'user_id' => $by?->id,
                'reason' => $reason,
            ]);

            $order->update(['status' => $to]);

            return $order;
        });
    }
}
```

The lock matters. Two people clicking "approve" and "cancel" at the same moment is not a theoretical problem in a B2B app with a sales team. With the lock, the second one waits, re-reads the status, and fails the check honestly instead of writing nonsense.

This is also the natural place to fire an event, send the notification, or push the change to the ERP. Every side effect of a status change now has an obvious home.

**What you get for free.** This is the part that sold me. Once the history is in a table, a lot of questions turn into SQL.

How long do orders actually sit in each status?

```sql
SELECT to_status,
       avg(next_at - created_at) AS avg_time_in_status
FROM (
    SELECT to_status, created_at,
           lead(created_at) OVER (PARTITION BY order_id ORDER BY created_at, id) AS next_at
    FROM order_transitions
) t
WHERE next_at IS NOT NULL
GROUP BY to_status
ORDER BY avg_time_in_status DESC;
```

That one query usually starts a conversation with the client. "Your orders spend two days in `submitted`" is a much better meeting than "the app feels slow." Often the bottleneck isn't the software at all. It's someone's inbox.

Which orders are stuck right now?

```sql
SELECT o.id, now() - max(t.created_at) AS stuck_for
FROM orders o
JOIN order_transitions t ON t.order_id = o.id
WHERE o.status = 'submitted'
GROUP BY o.id
HAVING now() - max(t.created_at) > interval '2 days';
```

Put that in a scheduled job and you have a reminder feature. Put it on a dashboard and you have an ops screen. Same table.

And the "who cancelled this?" call becomes a timeline on the order page, which the client can read themselves. That's one less call.

**It's good context for AI, too.** If you're adding any kind of "summarize this order" feature, a clean list of who did what and when is exactly what a model needs. It's structured, it's in order, and it's true. Much better than feeding it a pile of notes and hoping.

**When not to bother.** A boolean like `is_active` on a settings row doesn't need a history table. Neither does anything nobody will ever ask "when did this change?" about. The test is simple: if a client, an accountant, or future you might need to reconstruct what happened, store the transitions.

There are packages for this, like [spatie/laravel-model-states](https://github.com/spatie/laravel-model-states), and they're good. But the core is an enum, one table and one action. Around fifty lines you fully understand, in [the database you already have](/blog/postgres-is-probably-enough).

The status column answers "where is it?" The transitions table answers everything else. In my experience, everything else is what people call about.
