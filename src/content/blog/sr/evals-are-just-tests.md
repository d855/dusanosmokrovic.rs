---
title: "Evali su samo testovi koje se plašiš da napišeš"
description: "Ne treba ti framework ni platforma da počneš da proveravaš svoje AI funkcije. Treba ti trideset primera i jedna skripta."
date: 2026-06-24
tags: ["ai", "testing", "llm"]
---

Pitaj developera da li testira svoj kod i reći će da, ili će se bar osećati krivim. Pitaj ga da li testira svoje AI funkcije i uglavnom dobiješ prazan pogled.

Razumem. Odgovor LLM-a nije determinističan, pa običan `assertEquals` ne radi. Reč „evali“ zvuči kao istraživački projekat. Svaki vendor hoće da ti proda platformu za evaluaciju sa dashboardima. Pa ljudi to preskoče i testiraju po osećaju: promeniš prompt, probaš dva unosa, izgleda okej, puštaš.

Radio sam tačno to dok me nije ujelo. Evali nisu istraživanje. Evali su testovi. Malo čudniji testovi.

**Počni od tabele.** Ozbiljno. Zapiši 20 do 50 pravih unosa i kako izgleda dobar odgovor za svaki. Ne tačan odgovor, nego šta mora ili ne sme da sadrži. „Pominje rok za povraćaj novca.“ „Ne preporučuje konkurenciju.“ „Ispod 100 reči.“ To je tvoj eval set. Treba ti sat vremena, i to je najvredniji sat koji ćeš potrošiti na tu funkciju.

**Ono što možeš, proveri kodom.** Mnogo provera ne zahteva ništa pametno. Da li se odgovor parsira? Da li sadrži broj porudžbine? Da li je ispod limita dužine? Da li je na pravom jeziku? Obične asercije, kao u svakom testu. Ove uhvate iznenađujuće mnogo regresija.

**Za ostalo neka oceni model.** Za mutne stvari, tipa „da li je ovaj odgovor tačan s obzirom na dokument?“, neka drugi model [oceni odgovor](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests) prema tvojim kriterijumima. Drži prompt za ocenjivanje uskim: jedno pitanje, da ili ne, sa kratkim obrazloženjem. S vremena na vreme proveri i ocenjivača, jer i on greši. Ali to je i dalje mnogo bolje nego da ne proveravaš ništa.

**Pokreći ih na svaku izmenu.** Izmena prompta, nov model, nov način deljenja teksta, druga temperatura. Pokreni evale pre i posle i uporedi. Moj [prvi pravi eval](/sr/blog/my-first-rag-what-i-got-wrong) je pokazao da su dva od moja poslednja tri „poboljšanja“ zapravo stvari pogoršala. Ručno to nikad ne bih primetio.

**Prati skor, ne savršenstvo.** Nećeš stići do 100% i to je okej. Bitno je da broj ne padne kad nešto promeniš. Čuvaj rezultate uz hash commita, da vidiš kako se kreće kroz vreme.

**Svaki bag ubaci u set.** Kad korisnik prijavi loš odgovor, taj unos ide u evale sa tačnim očekivanjem. Isto kao kad pišeš regresioni test za bag. Vremenom set postane prilično tačna slika onoga šta tvoji korisnici stvarno pitaju.

Moj setup je sramotno jednostavan. JSON fajl sa primerima, [Artisan komanda](https://laravel.com/docs/artisan#writing-commands) koja ih pokrene na trenutnom promptu, ispiše skor i sačuva izveštaj. Napravio sam ga za jedno popodne. Bez platforme, bez dashboarda, bez pretplate.

Najbolji deo nije hvatanje regresija, iako i to radi. Najbolji deo je sigurnost. Kad hoću da probam jeftiniji model ili kraći prompt, više ne moram da nagađam. Pokrenem evale i brojevi mi kažu. Tako „plašim se da diram prompt“ postane „ajde da probamo pa da vidimo“.
