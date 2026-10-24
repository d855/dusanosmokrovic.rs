---
title: "Structured output mi je spasao živce"
description: "Prestani da parsiraš tekst iz LLM-a regexom. Traži šemu, validiraj je i tretiraj model kao svaki drugi nepouzdan API."
date: 2026-02-11
tags: ["ai", "llm", "laravel"]
---

Moja prva AI funkcija je izvlačila podatke iz faktura. Okačiš PDF, dobiješ dobavljača, datum, ukupan iznos i stavke. Prompt se završavao sa „Odgovori u JSON formatu.“

Radilo je otprilike u 90% slučajeva. Ostalih 10% je bio košmar.

Nekad je JSON bio upakovan u markdown blok koda. Nekad je pre njega stajala ljubazna rečenica, „Evo izvučenih podataka:“. Nekad je iznos bio `"1.234,56"`, nekad `1234.56`, a jednom `"oko 1200"`. Nekad polje koje mi treba prosto nije postojalo. Napisao sam parser koji skida code fence, nađe prvu `{`, nađe poslednju `}` i nada se najboljem. Svake nedelje je bio sve duži.

Onda sam prešao na structured output i veći deo tog koda je nestao.

**Traži šemu, ne JSON.** Svaki ozbiljan API za modele sad ti dozvoljava da pošalješ [JSON šemu](https://json-schema.org/), direktno ili kao [definiciju alata](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview) koji model mora da pozove. Odgovor modela je ograničen da odgovara šemi. Nema uvoda, nema code fence-ova, nema obaveznih polja koja fale. Odgovor su samo podaci.

Šema odradi i dobar deo posla koji je radio prompt. Polje `total_amount` tipa `number`, sa opisom „Ukupan iznos sa PDV-om, kao decimalni broj, bez oznake valute“, jasnije je od pasusa instrukcija.

**I dalje validiraj.** Structured output garantuje oblik, ne istinu. JSON će se parsirati, tipovi će biti tačni, a iznos i dalje može biti pogrešan. Svaki odgovor propuštam kroz [Laravel validator](https://laravel.com/docs/validation), isto kao form request. Datumi moraju biti pravi datumi. Stavke moraju da se saberu u međuzbir, do na jedan cent. Ako validacija padne, pokušam još jednom i ubacim poruku o grešci (ista ideja kao kad [agentu vraćaš greške alata](/sr/blog/the-agent-pattern-nobody-writes-down)), a onda odustanem i označim da čovek treba da pogleda.

Taj drugi pokušaj sa porukom o grešci je iznenađujuće efikasan. „Stavke daju 1180.00, a ukupno je 1234.56“ je obično sve što modelu treba da pogleda ponovo.

**Koristi enume gde god možeš.** Ako polje može biti samo `invoice`, `receipt` ili `credit_note`, napravi ga kao enum u šemi. Slobodan tekst je mesto gde modeli postaju kreativni, a kreativnost ti u podacima ne treba.

**Dozvoli modelu da kaže „ne znam“.** Polja neka budu nullable kad informacija stvarno može da fali. Ako je svako polje obavezno, model će radije izmisliti vrednost nego ostaviti prazno. `null` možeš da obradiš. Samouveren pogrešan datum ćeš naći za tri meseca.

**Drži šemu pored koda.** Definišem je kao PHP niz u istoj klasi koja obrađuje odgovor, pa šema i pravila validacije stoje jedno pored drugog. Kad se jedno menja, drugo ti je pred očima.

Veća pouka: LLM je API koji nekad vrati smeće. Svaki drugi API u mojoj aplikaciji ima ugovor, validaciju i obradu grešaka. Model zaslužuje isto. Kad sam počeo tako da ga tretiram, AI funkcije su prestale da budu najstrašniji deo koda.

Sad su samo još jedna integracija. Sporija i čudnija od većine, ali integracija.
