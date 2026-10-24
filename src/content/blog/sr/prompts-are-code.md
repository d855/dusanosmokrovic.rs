---
title: "Promptovi su kod"
description: "Ako jedan string odlučuje kako se tvoj proizvod ponaša, mesto mu je u gitu, na code review-u i u testovima. Ne u nekom dashboardu."
date: 2026-06-03
tags: ["ai", "llm", "workflow"]
---

Na jednom projektu promptovi su živeli u tabeli u bazi. Postojao je admin ekran za njihovo menjanje, da bi „i ne-developeri mogli da podese AI“. Zvučalo je fleksibilno.

U praksi je to značilo da proizvod menja ponašanje, a niko ne zna zašto. Neko izmeni prompt u utorak, rezimei budu lošiji u sredu, a u petak čitamo logove i pokušavamo da shvatimo šta se desilo. Nije bilo diffa. Nije bilo istorije. Bilo je jedno tekstualno polje i onaj ko ga je poslednji dirao.

Prebacili smo promptove u repo i problemi su uglavnom nestali. Evo kako ih sad držim.

**Promptovi žive u fajlovima.** Jedan fajl po promptu, pored koda koji ga koristi. Pišem ih kao [Blade šablone](https://laravel.com/docs/blade), jer Laravel već zna da ih renderuje, a dobijem promenljive, uslove i includeove besplatno. Prompt je view koji renderuje tekst za model umesto HTML-a za browser.

**Promptovi idu na review.** Izmena prompta je izmena proizvoda, pa ide kroz pull request kao i svaka druga. Reviewer vidi diff. „Obrisana rečenica o tome da bude koncizan“ je mnogo lakše uočiti u diffu nego u bazi.

**Promptovi se testiraju.** Ne unit testovima u klasičnom smislu, jer izlaz nije determinističan. Ali svaka izmena prompta prođe kroz mali skup [eval primera](/sr/blog/evals-are-just-tests) pre merge-a. Ako rezimei odjednom postanu duplo duži ili počnu da preskaču ključnu činjenicu, saznam to u CI-ju, a ne od korisnika.

**Verzioniraj i model.** Prompt podešen za jedan model može da se ponaša drugačije na drugom. Tačnu verziju modela zakucam u konfiguraciji, pored promptova, i apdejt modela tretiram kao apdejt zavisnosti. Pokrenem evale, pročitam razlike, pa tek onda puštam.

**Neka promptovi budu dosadni.** Najbolji promptovi koje sam napisao liče na dobru dokumentaciju. Jasna uloga, jasan zadatak, primeri dobrog odgovora, spisak stvari koje ne treba raditi. Bez „ti si ekspert svetske klase“, bez pretnji, bez obećavanja bakšiša. Ako bi nov kolega mogao da pročita prompt i sam odradi zadatak, verovatno može i model.

**Zapiši zašto.** Promptovi s vremenom skupe čudne rečenice. „Nikad ne pominji konkurenciju.“ „Uvek koristi metrički sistem.“ „Ne počinji sa ‘Odlično pitanje’.“ Šest meseci kasnije niko se ne seća zašto su tu, a niko ne sme da ih obriše. Kratak komentar iznad svakog čudnog pravila uštedi mnogo arheologije.

Prigovor je uvek isti: „Ali onda ljudi iz produkta ne mogu da menjaju promptove.“ Tačno, i mislim da je to u redu. Mogu da otvore PR ili da zamole nekog ko može. Ta mala prepreka je i poenta. Prompt je najvažnija linija koda u AI funkciji i treba da je najteže promeniti slučajno.
