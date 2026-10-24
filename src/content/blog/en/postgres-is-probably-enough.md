---
title: "Postgres Is Probably Enough"
description: "Search, queues, vectors, caching. Before you add another service to the diagram, check if Postgres already does it."
date: 2025-12-09
tags: ["postgres", "architecture", "laravel"]
---

Every architecture diagram I've seen in the last few years has too many boxes. Postgres for data, Redis for cache and queues, Elasticsearch for search, Pinecone for vectors, maybe Kafka because someone read a blog post.

Each box is another thing to deploy, monitor, back up, upgrade, and keep in sync with the others. Each one is another way for the system to be half-broken at 2am.

For most projects I work on, one box would do. It's Postgres.

**Full-text search.** Postgres has had real [full-text search](https://www.postgresql.org/docs/current/textsearch.html) for ages. `tsvector`, `tsquery`, ranking, stemming, GIN indexes. For a product catalog, a docs site, a help center, it's plenty. Add [`pg_trgm`](https://www.postgresql.org/docs/current/pgtrgm.html) and you get fuzzy matching for typos too. I've replaced Elasticsearch with a generated column and an index more than once, and nobody noticed except the person paying the hosting bill.

**Queues.** Laravel's [database queue driver](https://laravel.com/docs/queues) works fine for a lot of apps. Postgres has [`SELECT ... FOR UPDATE SKIP LOCKED`](https://www.postgresql.org/docs/current/sql-select.html#SQL-FOR-UPDATE-SHARE), which is exactly what you need for workers grabbing jobs without stepping on each other. If you're processing a few thousand jobs an hour, you don't need Redis for that. You need a table. I wrote more about [keeping Laravel queues sane in production](/blog/laravel-queues-the-hard-way).

**Vectors.** [`pgvector`](https://github.com/pgvector/pgvector) puts embeddings in the same database as the data they describe. That sounds like a small thing until you need to filter by `tenant_id` and `published = true` and similarity in the same query. With a separate vector database you end up syncing metadata back and forth and praying the two stay consistent. With pgvector it's a `WHERE` clause.

**JSON.** [`jsonb` with GIN indexes](https://www.postgresql.org/docs/current/datatype-json.html#JSON-INDEXING) covers most of the cases where people reach for a document store. Flexible attributes, settings, event payloads. Query them, index them, join them with real tables.

**Cache.** This one's more of a stretch, and Redis really is better at it. But an unlogged table works surprisingly well for a lot of caching needs, and Laravel's database cache driver is there if you want it. If your cache is "store the result of this slow query for ten minutes," you probably don't need a second system for it.

**When it's not enough.** I'm not saying never use anything else. If you need sub-millisecond reads at huge volume, Redis wins. If search is the core of your product, with facets, typo tolerance, synonyms and relevance tuning, use a real search engine. If you have hundreds of millions of vectors, a dedicated store starts to make sense.

But be honest about whether you're there. Most apps aren't. Most apps are a few hundred thousand rows and a handful of users at the same time, and they'd be simpler, cheaper and more reliable with fewer moving parts.

My rule now: start with Postgres for everything. Add a new service when you can point to a graph that shows Postgres struggling, not when a conference talk makes you nervous.

You'll be surprised how long that graph takes to show up.
