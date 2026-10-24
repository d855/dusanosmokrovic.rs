---
title: "Laravel queue: šta sam naučio na teži način"
description: "Poslovi koji se izvrše dvaput, poslovi koji se nikad ne završe, poslovi koji puknu bez reči. Podešavanja koja ti niko ne objasni dok ne bude kasno."
date: 2026-01-20
tags: ["laravel", "queues", "php"]
---

Queue je jedna od onih stvari koje savršeno rade u developmentu, a onda te u produkciji nauče skromnosti. Evo šta su mene naučili do sad.

**Tvoj job će se izvršiti dvaput.** Ne možda. Kad-tad hoće. Worker pogine usred posla, deploy sve restartuje, timeout okine sekund pre nego što se job završio. Queue radi ono što je obećao, a to je „bar jednom“, i tvoj job se pokrene ponovo.

Zato svaki job mora da bude bezbedan za dvostruko pokretanje. Šalješ mejl? Zapiši da je poslat i proveri pre slanja. Naplaćuješ karticu? Koristi idempotency ključ. Povećavaš brojač? Nemoj. Izračunaj vrednost iz izvornih podataka. Pitanje koje sad postavljam za svaki job: šta se desi ako se ovo pokrene ponovo odmah nakon što se završilo?

**`retry_after` i `timeout` moraju da se slažu.** Ovo me je koštalo jedno popodne. [`retry_after`](https://laravel.com/docs/queues#job-expirations-and-timeouts) u `config/queue.php` je koliko queue čeka pre nego što zaključi da je job umro i da ga drugom workeru. `--timeout` na workeru je koliko job sme da traje pre nego što ga ubije.

Ako je `retry_after` kraći od tvog najdužeg joba, drugi worker pokupi job koji se još izvršava. Sad imaš dve kopije koje rade istovremeno, i dugo ćeš se pitati zašto mejlovi stižu duplo. Drži `timeout` par sekundi kraćim od `retry_after`. Uvek.

**Failed jobs nisu log, nego to-do lista.** Tabela `failed_jobs` se puni u tišini. Niko je ne gleda dok mušterija ne pita zašto joj izvoz nikad nije stigao. Pošalji greške negde gde ćeš ih videti. Slack notifikacija, error tracker, bilo šta. I dodaj [`failed()` metodu](https://laravel.com/docs/queues#cleaning-up-after-failed-jobs) poslovima koji su bitni, da greška nešto kaže korisniku umesto da prosto nestane.

**Pazi koje modele prosleđuješ.** `SerializesModels` čuva ID modela i učita svežu kopiju kad se job pokrene. To je obično ono što hoćeš. Ali ako se model obriše pre nego što se job pokrene, dobiješ `ModelNotFoundException` i failed job. Odluči šta treba da se desi. Nekad je [`$deleteWhenMissingModels = true`](https://laravel.com/docs/queues#ignoring-missing-models) pravi odgovor. Nekad job treba da sačuva podatke koji mu trebaju, a ne referencu.

**Dugačak job treba da bude mnogo kratkih.** Job koji u jednom cugu obrađuje 50.000 redova kad-tad će udariti u timeout, pući na redu 48.000 i krenuti ispočetka. Podeli ga. Koristi [`Bus::batch()`](https://laravel.com/docs/queues#job-batching) sa delovima, i neka svaki deo bude dovoljno mali da se završi za par sekundi. Praćenje napretka dobiješ besplatno, a greška ponavlja samo jedan deo.

**Unique jobovi su ti prijatelji.** Ako korisnik pet puta klikne „sync“, verovatno ne želiš pet sinhronizacija. [`ShouldBeUnique`](https://laravel.com/docs/queues#unique-jobs) sa razumnim `uniqueId()` učini da ostala četiri nestanu. [`WithoutOverlapping`](https://laravel.com/docs/queues#preventing-job-overlaps) middleware radi sličnu stvar za poslove koji ne smeju da rade paralelno.

**Restartuj workere na deploy.** Workeri su PHP procesi koji dugo žive. Učitaju kod jednom i drže ga u memoriji. Deployuj nov kod bez [`php artisan queue:restart`](https://laravel.com/docs/queues#queue-workers-and-deployment) i workeri će veselo nastaviti da vrte staru verziju. Ovo piše u svakom vodiču, a ja sam ipak jednom zaboravio.

Ništa od ovoga nije komplikovano. Samo je nevidljivo dok ne pukne. Da mogu da dam sebi iz prošlosti jedan savet, bio bi ovaj: piši svaki job kao da će ga ubiti na pola i pokrenuti ponovo sutra. Jer hoće.
