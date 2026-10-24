---
title: "Review koda koji nisi napisao"
description: "Kad model piše prvu verziju, review postane pravi posao. Evo šta gledam i čemu sam naučio da ne verujem."
date: 2026-07-15
tags: ["ai", "code-review", "workflow"]
---

Većina koda u mojim projektima sad [počinje kao nacrt koji je napisao model](/sr/blog/my-workflow-in-2026). To znači da većinu dana provodim čitajući kod koji nisam napisao, od autora koji se nikad ne umara, nikad se ne buni i ponekad je samouvereno u krivu.

To je drugačija veština od review-a kolegijalnog PR-a. Kolega ima kontekst, greši na predvidljive načine i reći će ti kad nije bio siguran. Model ti daje isto uglađeno samopouzdanje bilo da je kod savršen ili tiho pokvaren.

Evo šta sam naučio da gledam.

**Čitaj diff, ne rezime.** Model će ti reći šta je uradio. Taj opis je rezime njegove namere, ne opis koda. Dobio sam „dodata validacija za email polje“ uz diff u kom pravilo validacije postoji, ali se nigde ne primenjuje. Uvek čitaj kod.

**Traži ono što fali.** Generisan kod je obično dobar u onome što se vidi, a loš u onome što se ne vidi. Srećan scenario je u redu. A prazna lista? Relacija koja je null? Korisnik bez dozvole? Dva zahteva u isto vreme? Model ovo retko pogreši namerno. Prosto ne razmišlja o tome dok ga ne pitaš.

**Pazi na kod koji je previše razuman.** Modeli obožavaju dodatne apstrakcije. Servisna klasa sa interfejsom za nešto što se poziva jednom. Opcija u konfiguraciji koju niko nije tražio. Try/catch koji proguta grešku i vrati `null`, što izgleda oprezno, a sakrije bag koji ćeš kasnije juriti sat vremena. Ako ja to ne bih napisao, pitam se da li uopšte treba da postoji.

**Proveri ga u odnosu na projekat, ne na internet.** Modeli pišu kod koji je tačan za prosečan projekat. Moj projekat nije prosečan. Imamo helper za to. Ne koristimo taj paket. Upite uvek ograničavamo po tenantu. Kod može da bude potpuno ispravan Laravel, a opet pogrešan za baš ovu aplikaciju.

**Ne veruj testovima koje je model napisao za svoj kod.** Ako isti model piše i kod i test, test obično proverava ono što kod radi, a ne ono što bi trebalo da radi. Ista slepa tačka sa obe strane. Bitne slučajeve pišem sam, ili ih bar opišem, pa tek onda pustim model da popuni ostalo.

**Pokreni ga.** Zvuči očigledno. Klikni dugme, pošalji formu, pogledaj log upita. Šokantno mnogo bagova koje sam uhvatio uopšte se nije videlo u diffu. Pojavili su se tek kad je stvar stvarno proradila.

**Znaj kad da ga baciš.** Nekad je nacrt pogrešan iz korena. Pogrešan oblik podataka, pogrešno mesto u aplikaciji. Krpljenje je više posla nego da kreneš ispočetka sa boljim opisom. Izgubio si par sekundi generisanja. Baci ga bez griže savesti.

Neprijatna istina je da je review teži od pisanja. Dok sam sve pisao sam, razumeo sam kod jer sam ga ja sklopio. Sad moram da razumem kod koji nisam sklopio, brzo, svaki dan. Umara na drugačiji način.

Ali me je to učinilo i boljim reviewerom ljudskog koda. Ispostavilo se da su pitanja ista. Samo su važnija kad sa druge strane nema nikog ko će se pobuniti.
