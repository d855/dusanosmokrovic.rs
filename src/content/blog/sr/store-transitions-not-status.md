---
title: "Čuvaj prelaze, ne samo status"
description: "Status kolona ti kaže gde je zapis. Tabela prelaza ti kaže kako je stigao tamo, ko ga je pomerio i koliko je stajao. U B2B aplikacijama klijenti pitaju baš za ovo drugo."
date: 2026-12-15
tags: ["laravel", "postgres", "architecture"]
---

Svaka B2B aplikacija na kojoj sam radio ima tabelu sa `status` kolonom. Porudžbine, fakture, ponude, povrati, odobrenja. Počne kao string, postane enum, i neko vreme su svi zadovoljni.

Onda zove klijent. "Ko je otkazao ovu porudžbinu? Kad? Juče je bila odobrena." Otvoriš bazu, vidiš red na kom piše `cancelled`, i shvatiš da je kolona prepisivala odgovor svaki put kad se promenila.

Status kolona je snimak trenutnog stanja. Ljudi zapravo pitaju za istoriju.

**Rešenje je jedna tabela više.** Zadrži status kolonu, jer se po njoj brzo filtrira. Ali svaki put kad se promeni, upiši red koji kaže šta se desilo:

```php
Schema::create('order_transitions', function (Blueprint $table) {
    $table->id();
    $table->foreignId('order_id')->constrained()->cascadeOnDelete();
    $table->string('from_status')->nullable();
    $table->string('to_status');
    $table->foreignId('user_id')->nullable()->constrained();
    $table->string('reason')->nullable();
    $table->jsonb('meta')->nullable();
    $table->timestamps();

    $table->index(['order_id', 'created_at']);
});
```

`from_status` je nullable zbog prvog reda, kad se porudžbina kreira. `user_id` je nullable jer ponekad to radi sistem, zakazani job ili webhook iz ERP-a. `meta` je za ono što baš taj prelaz traži, recimo broj za praćenje kad se nešto pošalje.

**Dozvoljeni prelazi neka budu eksplicitni.** Ako su prelazi samo `$order->update(['status' => ...])` razbacani po kontrolerima, ništa ne sprečava poslatu porudžbinu da se vrati u draft. Stavi pravila u enum, gde ih čitaš na jednom mestu:

```php
enum OrderStatus: string
{
    case Draft = 'draft';
    case Submitted = 'submitted';
    case Approved = 'approved';
    case Shipped = 'shipped';
    case Cancelled = 'cancelled';

    public function canMoveTo(self $to): bool
    {
        return in_array($to, match ($this) {
            self::Draft => [self::Submitted, self::Cancelled],
            self::Submitted => [self::Approved, self::Cancelled],
            self::Approved => [self::Shipped, self::Cancelled],
            self::Shipped, self::Cancelled => [],
        }, true);
    }
}
```

Taj `match` je tvoj dijagram stanja. Kad klijent pita "može li odobrena porudžbina da se otkaže?", ne kopaš po kodu. Pročitaš šest linija.

**Jedna vrata.** Onda postoji tačno jedno mesto koje menja status. Ionako koristim akcije za sve, pa je i ovo akcija:

```php
final class TransitionOrder
{
    public function handle(Order $order, OrderStatus $to, ?User $by = null, ?string $reason = null): Order
    {
        return DB::transaction(function () use ($order, $to, $by, $reason) {
            $order = Order::whereKey($order->id)->lockForUpdate()->firstOrFail();

            if (! $order->status->canMoveTo($to)) {
                throw InvalidTransition::between($order->status, $to);
            }

            $order->transitions()->create([
                'from_status' => $order->status->value,
                'to_status' => $to->value,
                'user_id' => $by?->id,
                'reason' => $reason,
            ]);

            $order->update(['status' => $to]);

            return $order;
        });
    }
}
```

Lock je bitan. Dvoje ljudi koji u istom trenutku kliknu "odobri" i "otkaži" nije teorijski problem u B2B aplikaciji sa prodajnim timom. Sa lockom, drugi čeka, ponovo pročita status i pošteno padne na proveri, umesto da upiše glupost.

Ovo je i prirodno mesto da okineš event, pošalješ notifikaciju ili gurneš promenu u ERP. Svaka posledica promene statusa sad ima očigledno mesto.

**Šta dobijaš besplatno.** Ovo je deo koji me je kupio. Kad je istorija u tabeli, gomila pitanja postaje SQL.

Koliko porudžbine zapravo stoje u svakom statusu?

```sql
SELECT to_status,
       avg(next_at - created_at) AS avg_time_in_status
FROM (
    SELECT to_status, created_at,
           lead(created_at) OVER (PARTITION BY order_id ORDER BY created_at, id) AS next_at
    FROM order_transitions
) t
WHERE next_at IS NOT NULL
GROUP BY to_status
ORDER BY avg_time_in_status DESC;
```

Taj jedan upit obično otvori razgovor sa klijentom. "Vaše porudžbine stoje dva dana u `submitted`" je mnogo bolji sastanak od "aplikacija deluje sporo". Često usko grlo uopšte nije softver. Nego nečiji inbox.

Koje porudžbine su zaglavljene upravo sad?

```sql
SELECT o.id, now() - max(t.created_at) AS stuck_for
FROM orders o
JOIN order_transitions t ON t.order_id = o.id
WHERE o.status = 'submitted'
GROUP BY o.id
HAVING now() - max(t.created_at) > interval '2 days';
```

Stavi to u zakazani job i imaš funkciju podsetnika. Stavi na dashboard i imaš ekran za operativu. Ista tabela.

A poziv "ko je ovo otkazao?" postaje vremenska linija na stranici porudžbine, koju klijent može sam da pročita. Jedan poziv manje.

**Dobar je kontekst i za AI.** Ako dodaješ bilo kakvu "sažmi ovu porudžbinu" funkciju, čista lista ko je šta uradio i kad je tačno ono što modelu treba. Strukturirano je, po redu je, i tačno je. Mnogo bolje nego da mu daš gomilu beleški i nadaš se.

**Kad se ne isplati.** Boolean tipa `is_active` na redu sa podešavanjima ne treba tabelu istorije. Ne treba ni ništa za šta niko nikad neće pitati "kad se ovo promenilo?". Test je jednostavan: ako klijent, knjigovođa ili ti za šest meseci možda treba da rekonstruiše šta se desilo, čuvaj prelaze.

Postoje paketi za ovo, recimo [spatie/laravel-model-states](https://github.com/spatie/laravel-model-states), i dobri su. Ali srž je jedan enum, jedna tabela i jedna akcija. Pedesetak linija koje potpuno razumeš, u [bazi koju već imaš](/sr/blog/postgres-is-probably-enough).

Status kolona odgovara na "gde je?". Tabela prelaza odgovara na sve ostalo. Po mom iskustvu, zbog tog "svega ostalog" ljudi i zovu.
