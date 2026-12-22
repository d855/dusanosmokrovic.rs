---
title: "Broj PR-ova nije mera"
description: "Popularan tekst rangira developere po tome koliko PR-ova njihovi agenti puste mesečno. U B2B radu bitan je broj koji kaže koliko je tih izmena bilo pravih."
date: 2026-12-22
tags: ["ai", "career", "workflow"]
---

Ove nedelje se mnogo deli jedan tekst sa daily.dev-a: [2027 is the year developers split in two](https://daily.dev/posts/2027-is-the-year-developers-split-in-two-zh0htoeaj). Autor predlaže lestvicu od pet nivoa korišćenja AI-a. Na dnu je „zanatlija“ koji kod piše ručno i pusti desetak PR-ova mesečno. Na vrhu je „gospodar“ koji upravlja rojem agenata i pušta preko 1.000.

Tekst se lepo čita, a autor otvoreno kaže da su brojevi okvirne procene i da su PR-ovi samo približna mera. Sa dosta toga se slažem. Agenti menjaju način na koji se posao radi, i developerima koji odbijaju da ih nauče biće sve teže.

Ali tekst je izabrao jedinicu mere, a ljudi će upamtiti baš nju. Zato hoću da se raspravim sa jedinicom.

**PR je trošak, a ne rezultat.** Svaki pull request je izmena koju neko mora da pregleda, pusti u produkciju i sa njom živi. U B2B aplikaciji to je često i nešto što tim klijenta mora ponovo da nauči. Može da promeni izveštaj na koji se oslanja knjigovođa. Može da traži migraciju koja se noću vrti nad tabelom sa nekoliko miliona redova.

Ništa od toga nije loše. To je posao. Ali znači da PR-ovi stoje na strani troškova. Brojati ih kao učinak je kao da prodajni tim meriš po broju poslatih mejlova.

**Taj broj je lako pomeriti.** Jedan komentator ispod teksta je to odmah primetio: podeli tikete na manje delove i broj PR-ova raste, zajedno sa računom za tokene. Ništa drugo se ne menja.

To je Gudhartov zakon i nije ništa novo. Linije koda, story pointi, zatvoreni tiketi. Svaki od njih je bio razuman signal dok ljudi nisu počeli da ciljaju baš njega. Novo je to što agenti mogu da „nabijaju“ metriku brže i neumornije nego što bi bilo koji čovek mogao. Pritom to ni ne pokušavaju. Samo rade ono na šta ih usmeriš.

**Šta mene zapravo zanima.** Kad se osvrnem na mesec rada na projektu za klijenta, pitanja su dosadna:

- Da li smo rešili problem koji klijent ima, ili problem koji je opisao?
- Da li je nešto puklo u produkciji?
- Da li je kod i dalje nešto što mogu da menjam sledećeg meseca bez straha?
- Da li sam rekao [ne](/sr/blog/saying-no) stvarima koje nije vredelo praviti?

Mesec u kom sam pustio tri izmene može da bude odličan mesec. Ako je jedna od njih tok odobravanja koji je operativni tim klijenta godinu dana zaobilazio mejlovima, onda jeste. Mesec sa sto PR-ova može da bude loš, ako je pola njih bilo vrćenje u krug, a jedan je tiho pokvario izvoz.

**U većini B2B posla brzina nije usko grlo.** Mislim da se ovaj deo gubi. Na projektima kakve ja radim, sporo nikad nije bilo kucanje. Sporo je bilo saznati kako posao stvarno funkcioniše. Izvući odluku od nekog ko je celu nedelju na sastancima. Čekati da tim klijenta nešto zaista istestira.

Roj agenata neće naterati knjigovođu klijenta da brže odgovori na mejl. Neće naterati proizvođača ERP-a da dokumentuje svoj API. Ako ništa drugo, brže pravljenje koda tu rupu čini još vidljivijom. Završiš sa gomilom gotovih funkcija koje čekaju razgovor koji niko još nije obavio.

O ovome sam pisao sa strane cene u tekstu [Šta ostaje kad je kucanje besplatno](/sr/blog/whats-left-when-typing-is-free). Ukratko: kad kod postane jeftin, skupo je znati šta treba napraviti i stati iza toga.

**Pregled koda ne raste kao generisanje.** Gornji nivoi lestvice podrazumevaju da čovek može da odobri stotine izmena mesečno. Možda, za neke vrste posla. Ažuriranje zavisnosti, lint ispravke, sitna poboljšanja performansi sa dobrim benchmarkom. To je stvarno, i rado ću agentima prepustiti više toga.

Ali kod izmena koje diraju novac, dozvole ili podatke klijenta, moj pregled je [jedino što stoji između samouverenog nacrta i produkcije](/sr/blog/reviewing-code-you-didnt-write). Ako takvih gledam 300 mesečno, ja više ne pregledam. Ja samo lupam pečat, što je, da budem fer, tačno ono što tekst zove nivo 3.

Zato iskrena verzija lestvice, bar za mene, nije o količini. Već o tome koje izmene puštam bez čitanja red po red, a koje nikad neću.

**Šta bih merio umesto toga.** Ako ti treba broj, birao bih one koje je teže naduvati:

- Koliko često izmena mora da se vrati ili hitno ispravlja.
- Koliko prođe od „klijent je tražio“ do „klijent to koristi“, a ne do „PR je mergovan“.
- Koliko onoga što si pustio se i dalje koristi posle tri meseca.
- Koliko pitanja podršci funkcija izazove posle puštanja.

Nijedan od ovih brojeva ne pita da li je kod otkucao čovek ili agent. Pitaju samo da li je posao bio dobar. To je deo koji je i dalje na tebi.

**Gde se slažem sa tekstom.** Podela je stvarna. Neki developeri će uz agente raditi više pravih stvari, brže. Neki će uz njih proizvoditi više svega. A neki će ih izbegavati i zaostati. Radije bih bio u prvoj grupi nego da jurim mesto na lestvici koja se meri PR-ovima.

Najbolji meseci nisu bili oni najužurbaniji. Bili su oni u kojima sam rano shvatio problem, napravio najmanju stvar koja ga rešava, i ništa nije puklo. Agenti to sad olakšavaju. Ne čine ga automatskim.

Puštaj manje, puštaj pravu stvar, a vreme koje uštediš iskoristi da bolje razumeš sledeći problem. Od toga ne nastaje lep grafikon. Nastaje dobar softver, i klijenti koji se vraćaju iz pravih razloga.
