---
title: "Postgres je verovatno dovoljan"
description: "Pretraga, redovi za poslove, vektori, keš. Pre nego što dodaš još jedan servis na dijagram, proveri da Postgres to već ne radi."
date: 2025-12-09
tags: ["postgres", "architecture", "laravel"]
---

Svaki dijagram arhitekture koji sam video poslednjih godina ima previše kućica. Postgres za podatke, Redis za keš i redove, Elasticsearch za pretragu, Pinecone za vektore, možda i Kafka jer je neko pročitao neki blog.

Svaka kućica je još jedna stvar koju treba deployovati, pratiti, bekapovati, apdejtovati i držati u sinhronizaciji sa ostalima. Svaka je još jedan način da sistem bude polupokvaren u dva ujutru.

Za većinu projekata na kojima radim, bila bi dovoljna jedna kućica. Postgres.

**Full-text pretraga.** Postgres odavno ima pravu [full-text pretragu](https://www.postgresql.org/docs/current/textsearch.html). `tsvector`, `tsquery`, rangiranje, stemming, GIN indeksi. Za katalog proizvoda, dokumentaciju ili help centar, sasvim dovoljno. Dodaj [`pg_trgm`](https://www.postgresql.org/docs/current/pgtrgm.html) i dobiješ i pretragu koja prašta greške u kucanju. Više puta sam zamenio Elasticsearch generisanom kolonom i jednim indeksom, i niko nije primetio, osim onog ko plaća hosting.

**Redovi za poslove.** Laravelov [database queue drajver](https://laravel.com/docs/queues) je sasvim dovoljan za gomilu aplikacija. Postgres ima [`SELECT ... FOR UPDATE SKIP LOCKED`](https://www.postgresql.org/docs/current/sql-select.html#SQL-FOR-UPDATE-SHARE), što je tačno ono što treba da workeri uzimaju poslove a da ne gaze jedni druge. Ako obrađuješ par hiljada poslova na sat, ne treba ti Redis. Treba ti tabela. Više o tome kako da queue preživi produkciju pisao sam [ovde](/sr/blog/laravel-queues-the-hard-way).

**Vektori.** [`pgvector`](https://github.com/pgvector/pgvector) drži embeddinge u istoj bazi kao i podatke koje opisuju. Zvuči kao sitnica dok ne zatreba da u istom upitu filtriraš po `tenant_id`, `published = true` i sličnosti. Sa posebnom vektorskom bazom na kraju sinhronizuješ metapodatke tamo-amo i moliš se da ostanu usklađeni. Sa pgvectorom je to jedan `WHERE`.

**JSON.** [`jsonb` sa GIN indeksima](https://www.postgresql.org/docs/current/datatype-json.html#JSON-INDEXING) pokriva većinu slučajeva u kojima ljudi posežu za document bazom. Fleksibilni atributi, podešavanja, payloadi događaja. Pretražuješ ih, indeksiraš, spajaš sa pravim tabelama.

**Keš.** Ovde već malo preterujem, Redis je tu stvarno bolji. Ali unlogged tabela radi iznenađujuće dobro za mnogo toga, a Laravel ima i database keš drajver ako ti zatreba. Ako ti je keš „sačuvaj rezultat ovog sporog upita na deset minuta“, verovatno ti ne treba drugi sistem za to.

**Kad nije dovoljan.** Ne kažem da nikad ne treba koristiti ništa drugo. Ako ti trebaju čitanja ispod milisekunde na ogromnom saobraćaju, Redis pobeđuje. Ako je pretraga srce tvog proizvoda, sa facetima, sinonimima i fino podešenom relevantnošću, uzmi pravi search engine. Ako imaš stotine miliona vektora, posebna baza počinje da ima smisla.

Ali budi iskren da li si stvarno tu. Većina aplikacija nije. Većina ima par stotina hiljada redova i šačicu korisnika u isto vreme, i bila bi jednostavnija, jeftinija i pouzdanija sa manje delova.

Moje pravilo sad: kreni sa Postgresom za sve. Novi servis dodaj kad možeš da pokažeš grafik na kom se vidi da se Postgres muči, a ne kad te neko predavanje na konferenciji uznemiri.

Iznenadićeš se koliko će tom grafiku trebati da se pojavi.
