---
title: "Održavanje je sada proizvod"
description: "Decembar je doneo sigurnosne zakrpe za Laravel, PHP i Postgres, i dva datuma kraja podrške. U radu za klijente, održavanje aplikacije više nije dosadni deo posle projekta. To je deo koji plaćaju."
date: 2026-12-29
tags: ["career", "product", "clients"]
---

Ako održavaš PHP aplikacije za klijente, decembar je bio naporan mesec.

Laravel je 3. i 4. decembra objavio [22 sigurnosna advisory-ja](https://dev.to/geekspark/laravel-security-update-dec-2026-22-cves-safe-versions-and-the-composer-commands-to-patch-2bb9) za framework, uglavnom oko validacionih pravila, JSON tela zahteva, signed URL-ova i mass assignment-a. Ispravke su stigle u verzijama 13.44.1 i 12.74.0. Laravel 11 nije dobio ništa, jer mu je sigurnosna podrška istekla u martu.

Postgres projekat je 11. decembra [najavio](https://www.postgresql.org/about/news/changes-to-the-postgresql-minor-release-schedule-3482/) da će od februara minor verzije izlaziti na svaka dva meseca umesto na tri. Razlog koji su naveli: u poslednjih šest meseci su popravili više sigurnosnih propusta nego u prethodnih deset godina.

PHP je 17. decembra izbacio [sigurnosno izdanje](https://www.aikido.dev/blog/php-security-release-17-december-2026) sa 15 CVE-ova, zakrpljenih u svim podržanim granama od 8.2 do 8.6.

A za dva dana, 31. decembra, [PHP 8.2 prestaje da dobija sigurnosne ispravke](https://www.php.net/supported-versions.php). Laravel 12, koji i dalje radi na 8.2, ima [sigurnosnu podršku do 24. februara](https://laravel.com/docs/releases).

Ništa od ovoga nije kriza. To je samo kalendar. Ali je dobar trenutak da kažem nešto što mislim da mnogi od nas izbegavaju da kažu klijentima.

**„Gotovo“ ne postoji.** Većina klijenata o softveru razmišlja kao o sajtu iz 2010. Napraviš ga, pustiš ga, on stoji i radi. Možda se vratiš za dve godine zbog redizajna.

To nikad nije bilo sasvim tačno, ali dugo je moglo da prođe. Laravel aplikacija ostavljena godinu dana na miru uglavnom bi i dalje radila. Samo bi tiho zaostajala.

Taj prozor se sužava. Kad baza od koje zavisiš pređe na češće zakrpe zato što prijave grešaka ne prestaju, to je signal. Više ljudi traži rupe, i više alata im u tome pomaže. Ne znam sve razloge, ali ne moram ni da ih znam. Bitno je šta to znači za aplikaciju koju sam napravio.

**Šta kažem klijentima.** Trudim se da nikog ne plašim. Strah prođe jednom, a onda postaneš osoba koja uvek donosi loše vesti. Umesto toga im pokažem kalendar.

Ovo je verzija frameworka na kojoj si. Ovo je datum kad prestaje da dobija ispravke. Ovo je verzija PHP-a, verzija Postgresa, i ista dva datuma. A evo šta se dešava posle: tog dana ništa ne pukne. Samo znači da kad izađe sledeći advisory, za tebe nema zakrpe, i ispravka postaje projekat nadogradnje umesto ažuriranja od deset minuta.

Većina ljudi to odmah razume. Isti razgovor vode o laptopu, o autu i o zakupu kancelarije. Softver je jedina stvar koju im niko nije objasnio.

**Šta retainer za održavanje zapravo pokriva.** „Održavanje“ je nejasna reč, a nejasne stvari se lako izbace iz budžeta. Zato ga raspišem:

- Primena sigurnosnih izdanja za framework, PHP, Postgres i zavisnosti, u dogovorenom roku od izlaska.
- Ostajanje na podržanoj verziji svakog od njih, što znači planiranje većih nadogradnji pre roka, a ne posle.
- Praćenje grešaka, palih jobova u redu i sporih upita, i ispravljanje onih koji su bitni.
- Bekapi koji su testirani, a ne samo podešeni.
- Kratka mesečna beleška: šta je ažurirano, šta sledi, šta preporučujem.

Ovo poslednje je najvažnije. Retainer u kom se ništa ne vidi izgleda kao novac bačen u vetar. Mesečna beleška u kojoj piše „primenjena decembarska sigurnosna izdanja za Laravel i PHP, podrška za PHP 8.2 ističe ovog meseca, evo plana“ čini posao stvarnim.

**Odvoji ga od rada na funkcijama.** Najgora verzija održavanja je ona sakrivena u procenama za nove funkcije. Onda svaka nova funkcija izgleda skupo, niko ne zna zašto, a kad klijent smanji budžet za funkcije, održavanje ode zajedno sa njim.

Mnogo mi je draže da na fakturi budu dve stavke. Jedna je cena da aplikacija ostane bezbedna i ažurna. Druga je cena da radi nove stvari. Oko druge klijent može da se cenka koliko hoće. Prva je kao osiguranje. Možeš da odlučiš da ga ne plaćaš, ali treba da znaš šta biraš.

**Gde AI menja računicu.** U tekstu [Šta ostaje kad je kucanje besplatno](/sr/blog/whats-left-when-typing-is-free) sam pisao da kad kod postane jeftin, skupo je znati šta treba napraviti i stati iza toga. Održavanje je taj deo „stati iza toga“, razvučen na godine.

AI alati ubrzavaju pravljenje, a ubrzavaju i dosta posla oko nadogradnji. Podizanje verzija, ispravljanje deprecation-a, ažuriranje testova. To je stvarno i koristim to. Ali rezultat je da se pravi više softvera, od strane više ljudi, brže. Svakoj aplikaciji koja nastane treba neko ko će primeniti sigurnosno izdanje sledećeg meseca. Brzo pravljenje stvara više održavanja. Ne uklanja ga.

A iz održavanja dolazi poverenje. Klijent zapravo ne zna da li je moj kod dobar. Ali zna da li mu je aplikacija zakrpljena iste nedelje kad je izašao veliki advisory, i da li sam mu za PHP 8.2 rekao pre 31. decembra ili posle.

**Dosadni deo je proizvod.** Godinama sam održavanje gledao kao ono što dolazi posle pravog projekta. Zabavan deo je bio pravljenje. Održavanje je bilo nešto što moram da se setim da prodam.

Mislim da je sad obrnuto. Pravljenje je jednokratan događaj. Održavati aplikaciju bezbednom, ažurnom i ispravnom, to je odnos sa klijentom. To je i deo koji je najteže zameniti jeftinijom ponudom ili vikendom promptovanja.

Zato, ako imaš klijente na Laravelu 11, PHP-u 8.2 ili na verziji Postgresa koju dugo nisi dirao, ova nedelja je dobar trenutak da pošalješ taj mejl. Ne šalji upozorenje. Pošalji kalendar, uz plan.
