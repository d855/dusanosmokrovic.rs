---
title: "Laravel Rust: prvi utisak jednog Laravel developera"
description: "Laravel je upravo izbacio framework koji nije napisan u PHP-u. Šta je, šta je stvarno novo, i da li PHP ekipa kao moja treba da se uzbuđuje već sad."
date: 2026-12-02
tags: ["laravel", "rust", "architecture"]
---

Prvog decembra Laravel je izbacio drugi framework. Zove se [Laravel Rust](https://laravel.com/rust), i ne, nije PHP ekstenzija niti brži runtime za Laravel koji već koristiš. To je nov web framework, napisan u Rustu, na Axumu i Tokiju, sa Laravel konvencijama preko. Open source je (MIT) i u beti.

Pravim B2B stvari u Laravelu za život, pa sam prošao kroz dokumentaciju. Evo šta mislim.

**Stvarno dolazi sa svim baterijama.** Ruting, middleware, validacija, auth, ORM sa migracijama, queue sa lancima i batchevima, scheduler, mejl, notifikacije, broadcasting preko Reverba, test fake-ovi. Plus puna Inertia podrška za React, Vue i Svelte. Ako si ikad pravio web aplikaciju u Rustu, znaš kako to obično ide: izabereš ruter, pa lepiš deset crate-ova i nadaš se da će se složiti. Ovo je suprotno od toga.

**Deluje poznato.** CLI je sad samo `laravel` i menja `php artisan`:

```bash
laravel new example-app --rust
cd example-app
laravel migrate
laravel dev
```

`laravel dev` podiže server, queue worker i Vite zajedno. Nove aplikacije podrazumevano dolaze sa Inertijom, Reactom, TypeScriptom, Tailwindom i Postgresom. Praktično moj stack, samo bez PHP-a.

**Kompajler radi dosadne provere.** Ovo mi se najviše sviđa. Upiti su tipizirani, pa poređenje kolone sa pogrešnim tipom obori build, a ne produkciju:

```rust
let posts = Post::query()
    .filter(Post::votes.gt(100))
    .order_by(Post::published_at.desc())
    .get()
    .await?;
```

Input strukture nose svoja pravila validacije i moraju da kažu ko sme da ih pošalje. Zaboraviš to, i ne kompajlira se:

```rust
#[laravel::input(fills = Post)]
#[validate(authenticated)]
pub struct StorePost {
    #[validate(required, max_length(255))]
    title: String,
}
```

Fill strukture popunjavaju samo kolone koje deklarišeš, tako da mass assignment bagovi nestaju po dizajnu. I nema lazy loadinga. Relacije učitaš unapred sa `with`, pa N+1 upiti prosto ne mogu da se ušunjaju. Ta lista izgleda kao moja lista za code review.

**Durable workflows su stvarno novi.** Ne nov za Rust. Nov za Laravel uopšte. Višednevni tok napišeš kao jednu async funkciju, svaki korak se čuva, a dok spava ne drži workera. Radi na tvojim običnim queue workerima, bez posebnog servisa za orkestraciju:

```rust
#[workflow]
impl OnboardUser {
    async fn handle(self, run: &Run) -> laravel::Result<()> {
        run.step("send welcome", self.send_welcome()).await?;
        run.sleep(3.days()).await?;
        // ...
        Ok(())
    }
}
```

Ako si ikad ovo pravio ručno, sa delayed jobovima i kolonom za status, znaš zašto je bitno. Voleo bih da ovo vidim i u PHP Laravelu.

**Brojke, uz rezervu.** Laravelov [benchmark](https://laravel.com/blog/laravel-rust-benchmark) kaže 1.774 zahteva u sekundi za Laravel Rust naspram 97 za Laravel PHP, 16 MB memorije naspram 134 MB, na mašini sa 1 vCPU. Velika razlika. Ali to je prost API sa dva endpointa, test je radila firma koja prodaje hosting, a PHP strana je bila Octane na FrankenPHP-u sa 4 workera. [Repo je javan](https://github.com/laravel/laravel-framework-benchmarking-2026), pa čeprkaj. Cena koju pošteno navode: hladan build na Laravel Cloudu traje oko 3 minuta, naspram 27 sekundi za PHP.

**Napravljen je za agente.** Nove aplikacije dolaze sa `AGENTS.md`, `CLAUDE.md` i skillovima za coding agente, a crate nosi dokumentaciju za svoju verziju. Poenta je otprilike: ako agenti pišu sve više koda, hoćeš strog kompajler koji im proverava rad. Ja [već tako radim](/sr/blog/my-workflow-in-2026), i argument mi drži vodu. Greška u tipu je jeftinija od [komentara na review-u](/sr/blog/reviewing-code-you-didnt-write).

**Za koga je sad?** Beta je, i API-ji mogu da se menjaju pre 1.0. Tim kaže da hoće da ga proglasi stabilnim posle šest do osam nedelja feedbacka. Tako da je sad pravo vreme da se igraš s njim i javiš im šta puca, a ne da prebacuješ produkcijsku aplikaciju.

Ali je jasno gde mu je mesto. Servisi koji moraju da budu brzi i jeftini za održavanje: API-ji, prijemnici webhookova, real-time stvari, sve što spava kad nema saobraćaja i mora brzo da se probudi. Jedan binarni fajl, 16 MB memorije, bez PHP-FPM-a, bez Composera na serveru. A ako već znaš Laravel, ne krećeš ispočetka u Rustu. Već znaš gde šta ide.

Ono što mi ostaje u glavi je sama opklada. Laravel kaže da Laravel nije PHP framework. To je način na koji se prave stvari. Sad ćemo videti da li to drži i u drugom jeziku.
