---
title: "Moja ček-lista pre puštanja"
description: "Deset dosadnih pitanja koja postavim pre nego što bilo šta ode u produkciju. Svako je tu jer sam ga jednom preskočio."
date: 2026-09-22
tags: ["shipping", "laravel", "workflow"]
---

Na dan deploya ne verujem svom pamćenju. Verujem listi.

Svaka stavka ovde je zaslužila svoje mesto na teži način. Lista nije potpuna i nije ništa posebno. To su samo stvari koje sam lično zaboravio bar jednom.

**1. Da li sam stvarno prokliktao?** Ne „testovi prolaze“. Da li sam otvorio aplikaciju, kao običan korisnik, i uradio ono zbog čega funkcija postoji? Testovi proveravaju ono čega sam se setio da testiram. Klikanje nađe ono čega se nisam setio.

**2. Kako izgleda prazno stanje?** Nov korisnik, nema podataka, prazna lista. To je prvo što vidi svaki nov korisnik i poslednje što ja proverim.

**3. Može li da se pokrene dvaput?** Migracije, [jobovi](/sr/blog/laravel-queues-the-hard-way), webhookovi, komande. Ako se nešto od toga pokrene dvaput, da li se nešto pokvari ili duplira? Ako da, popravi pre puštanja, ne posle.

**4. Da li je migracija bezbedna na pravim podacima?** Dodavanje kolone koja nije nullable u tabelu sa dva miliona redova ponaša se potpuno drugačije nego na mojoj lokalnoj bazi sa dvanaest. Velika tabela, pažljiva migracija. I uvek znaj kako da je vratiš.

**5. Da li su upiti normalni?** Otvorim log upita ili [Debugbar](https://github.com/barryvdh/laravel-debugbar) i pogledam stranicu sa realnim podacima. N+1 upiti se savršeno kriju u developmentu i iskoče čim ima više od pet redova.

**6. Šta se desi kad spoljni API ne radi?** Payment provajder, servis za mejlove, AI model. Nešto od toga će u nekom trenutku biti sporo ili pasti. Da li korisnik vidi korisnu poruku ili spinner zauvek?

**7. Da li je iza pravih dozvola?** Može li korisnik da vidi tuđe podatke ako promeni ID u URL-u? Ovo proveravam za svaku novu rutu. To je najsramotnija vrsta baga i najlakše ju je sprečiti.

**8. Da li su nove env promenljive svuda?** Dodao sam nov ključ u konfiguraciju? Mora da bude u `.env.example`, u produkciji i na stagingu. Env promenljiva koja fali je klasično „kod mene radi“.

**9. Hoću li znati ako pukne?** Greške idu u tracker, failed jobovi šalju alert, a nova funkcija loguje dovoljno da mogu da je debagujem samo iz logova. Ako pukne u tri ujutru, hoću da saznam iz alerta, a ne iz ljutitog mejla.

**10. Mogu li da je ugasim?** Za sve rizično, feature flag ili bar brz način da se vratim na staro. Puštanje je mnogo manje strašno kad je poništavanje lako.

To je to. Traje deset minuta. Uštedelo mi je mnogo više od deset sati.

Lista se vremenom menja. Kad nešto pukne u produkciji, pitam se da li bi ga neko pitanje sa ove liste uhvatilo. Ako ne bi, dodam novo. To je jedino pravilo. Ova lista je u suštini spisak svih grešaka koje ne želim da ponovim.
