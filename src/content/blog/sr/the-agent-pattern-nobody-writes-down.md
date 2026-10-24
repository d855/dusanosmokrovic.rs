---
title: "Ono o agentima što niko ne zapiše"
description: "Petlja agenta ima tri koraka. Sve što je stvarno bitno dešava se oko nje."
date: 2026-03-08
tags: ["ai", "agents", "llm"]
---

Svaki tutorijal o agentima pokazuje istu igračku: petlja, jedan alat, poziv ka LLM-u. Radi, i osećaš se pametno. Onda napraviš pravog agenta, a on se zaglavi u beskonačnoj petlji, pozove pogrešan alat ili ti tiho vrati đubre.

Evo petlje koju niko ne nacrta kako treba:

1. Pošalji modelu poruke i definicije alata.
2. Ako u odgovoru ima poziva alata, izvrši ih, dodaj rezultate i vrati se na korak 1.
3. Ako je odgovor običan tekst, gotovo je.

I to je sve. Teški delovi nisu u petlji, nego oko nje.

**Kad stati.** Maksimalan broj iteracija mora da postoji, tu nema pregovora. Gledao sam agente kako zovu `search`, pa opet `search`, pa opet `search`, jer rezultat nije bio ono što su hteli, a ništa im nije reklo da odustanu. Stavi limit na 10 ili 15 krugova i zapiši u log kad ga dostigneš.

**Dizajn alata je dizajn prompta.** Ime i opis [alata](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview) znače više od sistemskog prompta. `search_docs(query: string)` je okej. `search(q)` nije. Model bira alat tako što čita njegov opis, isto kao što bi i ti.

**Greška je informacija.** Kad alat pukne, vrati modelu poruku o grešci tačno onakvu kakva jeste. Ne hvataj je da bi se pravio da je sve prošlo. Model će pročitati „permission denied“ i probati nešto drugo. Ako grešku sakriješ, vrtećeš se u krug.

**Memorija ti ne treba, dok ti ne zatreba.** Za većinu agenata dovoljno je da čuvaš celu istoriju poruka i ne razbijaš glavu. Do limita tokena stići ćeš kasnije nego što misliš. Kad stigneš, sažmi najstarije poruke u jednu i idi dalje. Vektorsku bazu kao memoriju ostavi za dan kad budeš imao stvaran razlog.

**Streaming je bitniji nego što bi rekao.** Kad gledaš kako odgovor stiže reč po reč, to je razlika između „ovo ne radi“ i „ovo razmišlja“. Ista brzina, potpuno drugačiji osećaj. Ubaci streaming na vreme.

Napravio sam tri agenta pre nego što sam sve ovo zaista shvatio. Četvrti konačno radi kako treba.
