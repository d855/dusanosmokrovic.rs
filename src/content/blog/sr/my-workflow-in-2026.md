---
title: "Kako radim u 2026. (i zašto to nema veze sa 2023.)"
description: "Šta su tri godine AI alata stvarno promenile u tome kako pravim softver."
date: 2026-05-06
tags: ["ai", "workflow", "tools"]
---

Pre tri godine moj dan je izgledao ovako: PHPStorm, terminal, Stack Overflow i dokumentacija. Čitam, kucam, pokrenem, i ispočetka. Najsporiji deo sam bio ja, odnosno koliko brzo ideju pretvorim u kod.

Toga više nema. Evo šta je došlo umesto toga.

**Editor više nije glavni.** PHPStorm sam zamenio Zedom, a ni to više nije toliko bitno. Najteži deo posla radi [Claude Code](https://claude.com/claude-code) u terminalu pored. Retko kad pišem kod od prve do poslednje linije. Kažem šta mi treba, sačekam nacrt i onda ga sređujem. Praktično sam [code reviewer](/sr/blog/reviewing-code-you-didnt-write) sa asistentom koji je brz, nikad ne spava i s vremena na vreme slaže.

**Više čitam nego što kucam.** Oko 70% dana mi ode na čitanje: diffovi, generisani kod, odgovori modela, i stalno pitanje šta tu ne valja. Kucanje je lakši deo. Pravi posao je znati šta tu treba da piše.

**Dokumentaciju više ne čitam, nego je pitam.** Mesecima nisam pročitao nijednu stranu Laravel dokumentacije od početka do kraja. Pitam, dobijem odgovor, proverim u kodu. Kad model omaši (a omaši, i to često), primetim, jer sam dovoljno puta video kako izgleda dobar odgovor. Nisam ni bio svestan koliko mi taj osećaj vredi dok nisam počeo svaki dan da se oslanjam na njega.

**Sporedni projekti konačno ugledaju svetlost dana.** Imam folder pun polovičnih ideja iz 2022. koje nikad nisam završio jer mi je onaj [dosadni deo u sredini](/sr/blog/the-boring-middle) uvek bio predugačak. U 2026. taj deo traje dvadeset minuta. Ove godine sam izbacio više sporednih projekata nego prethodnih pet godina zajedno. Većina je loša. Neki baš i nisu.

**Stek mi je sve manji.** Nekad sam jurio svaki novi framework. Sad biram proverene, dosadne stvari (Laravel, [Postgres](/sr/blog/postgres-is-probably-enough), React), a model rešava ono za šta sam ranije vukao biblioteke. Manje koda koji samo spaja stvari, više obrisanih zavisnosti.

**RAG i agenti su postali običan kod.** Pre dve godine sve je to delovalo kao nauka. Danas dodam chatbot u Laravel aplikaciju u utorak posle ručka. Embeddinzi u pgvectoru, [hibridna pretraga](/sr/blog/my-first-rag-what-i-got-wrong), [agent](/sr/blog/the-agent-pattern-nobody-writes-down) sa tri alata. Nema tu magije, to je vodoinstalaterski posao, i dovoljno je dobro dokumentovan da ga jedan čovek odradi sam.

**Šta se nije promenilo.** Ukus. Znati šta vredi praviti. Prepoznati kad „kod mene radi“ zapravo krije pravi bag. Pogledati sistem i osetiti gde će pući kad ga opteretiš. Ništa od toga nije postalo lakše. Ako išta, sad je bitnije nego ikad, jer svi izbacuju stvari deset puta brže i lome deset puta više.

Kad sve saberem: radim više, zadovoljniji sam, svakoj pojedinačnoj liniji koda verujem manje, a veština na koju se najviše oslanjam je baš ona za koju niko ne prodaje kurs. Čitanje koda. Razumevanje zašto nešto radi. I reći ne.

Ne znam kako će izgledati 2027. Ali skoro sam siguran da moj način rada neće ostati isti.
