---
title: "Zašto mi sajt izgleda kao terminal"
description: "Redizajnirao sam sajt i obrisao skoro sve. Beleške o ukusu, minimalizmu i pravljenju ličnog sajta u paru sa AI-jem."
date: 2026-10-20
tags: ["design", "astro", "meta"]
---

Stara verzija ovog sajta je imala mnogo toga. Veliki serif naslov. Oblike koji lebde i beže od kursora. Poseban kursor. Teksture zrna. Blagi narandžasti odsjaji po uglovima. Na screenshotovima je izgledalo lepo.

Ali nije izgledalo kao ja. Izgledalo je kao portfolio šablon koji se mnogo trudi da ne liči na šablon.

Pa sam obrisao skoro sve.

**Šta je ostalo.** Monospace font, [Geist Mono](https://vercel.com/font). Jedna akcentna boja. Blaga mreža na vrhu koja bledi. Kursor koji trepće posle mog imena. Navigacija koja izgleda kao `./blog`. To je manje-više ceo dizajn.

Najveći deo dana provodim [u terminalu i editoru](/sr/uses). Monospace je ono kako moj posao stvarno izgleda. Sajt treba da deluje tako, a ne kao dizajn agencija.

**Minimalno nije isto što i prazno.** Teži deo minimalnog dizajna nije brisanje, nego odluka šta ostaje. Svaki detalj koji preživi mora više da radi. Prompt `$ whoami` iznad mog imena radi mnogo: kaže „developer“ i postavi ton bez ijedne reči objašnjenja. Datumi su u formatu `2026-10-20` jer tako pišem datume u kodu i jer se tako ispravno sortiraju.

**Sitnice za one koji gledaju pažljivo.** Futer pokazuje git commit od kog je ova verzija napravljena. Header pokazuje šta slušam na Spotifyju, kad slušam. Dugme za temu kaže `[svetla]` ili `[tamna]`, kao flag u komandnoj liniji. Ništa od toga nije neophodno. Sve od toga me nasmeje, a za lični sajt je to sasvim dovoljan razlog.

**Pravljen u paru sa AI-jem.** Ovaj redizajn sam radio sa [Claude Code](https://claude.com/claude-code)-om i bio je dobar primer [kako sad radim](/sr/blog/my-workflow-in-2026). Opisao sam pravac: minimalno, moderno, malo geeky. Napravio je prvu verziju. Onda je većina posla bila ukus. Preveliko, previše pametno, pogrešna boja, prevod zvuči kao robot, dugme za temu treba da pokazuje temu na koju prelaziš, a ne trenutnu.

Ništa od toga nije bilo teško popraviti. Sve je zahtevalo da neko primeti. Model brzo pravi opcije. Odluka koja je prava, i osećaj kad nešto ne štima, i dalje su na meni. To važi i za posao za klijente, samo se na sopstvenom sajtu lakše vidi.

**Sad je i na srpskom.** Iz Beograda sam i mnogi ljudi sa kojima radim radije čitaju na srpskom. Prebaci se preko `en / sr` u headeru. Prva verzija prevoda je bila tačna i potpuno beživotna, pa sam je prepravljao dok nije počela da zvuči kao nešto što bih stvarno rekao.

**Brz bez ikakvog truda.** [Astro](https://astro.build) pravi statički HTML. U browseru ne radi nikakav framework. Jedini JavaScript su dugme za temu, sat i widget za muziku. Stranica je u suštini tekst, a to blog i treba da bude.

Ne znam koliko ću dugo zadržati ovaj dizajn. Verovatno dok mi ne dosadi, a tako lični sajtovi i treba da funkcionišu. Ali za sad deluje kao moj, i u tome je cela poenta.
