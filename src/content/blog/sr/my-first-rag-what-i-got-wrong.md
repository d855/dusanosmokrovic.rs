---
title: "Moj prvi RAG: gde sam pogrešio"
description: "Četiri greške sa mog prvog RAG chatbota i šta bih danas uradio drugačije."
date: 2026-04-12
tags: ["ai", "rag", "laravel", "postgres"]
---

Prvi RAG sam sklopio za vikend. Radio je, bar na demou. Onda sam počeo zaista da ga koristim i shvatio da ne valja ni za šta.

Prva greška: tekst sam delio na komade po broju karaktera. 1000 karaktera, 200 preklapanja, ona podešavanja koja svi kopiraju. Dokumentacija mi je bila u markdownu, puna naslova i blokova koda. Komadi su se prekidali usred funkcije, usred rečenice. Model je dobijao parčiće, a ostatak je izmišljao.

Kad sam prešao na deljenje po naslovima, a blokove koda ostavio cele, kvalitet je odmah skočio.

Druga greška: slepo sam verovao cosine similarity-ju. Prvih pet rezultata je delovalo relevantno, a promašivalo je očigledan odgovor koji je u dokumentaciji stajao doslovno. Ispostavilo se da je vektorska pretraga loša kad treba naći tačan pojam ili naziv. Dodao sam [BM25](https://en.wikipedia.org/wiki/Okapi_BM25) (hibridna pretraga), spojio rezultate, i odjednom je pitanje „šta radi `retry_after` opcija“ zaista vraćalo stranicu o `retry_after`.

Treća greška: nisam imao reranker. U top 20 iz hibridne pretrage tačan odgovor je bio tu negde, samo ne na prvom mestu. Mali reranker (ja sam uzeo [Cohere-ov](https://cohere.com/rerank), može i lokalni) ga je izgurao na vrh. Jeftino, brzo, a razlika ogromna.

Četvrta, i najveća: nisam imao [evale](/sr/blog/evals-are-just-tests). Malo promenim chunking, ručno probam dva prompta, učini mi se da je bolje, pustim. Sve na osećaj. Kad sam napisao 30 parova pitanje–odgovor i pokretao ih posle svake izmene, ispostavilo se da je pola mojih „poboljšanja“ zapravo pogoršanje.

Da krećem danas iz početka: [pgvector](https://github.com/pgvector/pgvector) u Postgresu, hibridna pretraga, rerank i evali od prvog dana. Zaboravi na vektorske baze kao servis dok ti [Postgres ne postane tesan](/sr/blog/postgres-is-probably-enough). Neće.
