import { useEffect, useState } from "react";
import { Check, MessageCircle, Phone } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL, WA_BASE } from "@/content";
import { priceCopy, transferPages, localPages, transferUrl, type TransferPage } from "@/transfer-pages";
import { SiteFooter, SiteHeader, StickyContact, routeLabel } from "@/components/site-chrome";

type Lang = "en" | "el" | "pl" | "fr" | "he" | "de";
const LANG_KEY = "npt-lang";
const LANGS: { id: Lang; label: string }[] = [
  { id: "en", label: "English" },
  { id: "el", label: "Ελληνικά" },
  { id: "pl", label: "Polski" },
  { id: "fr", label: "Français" },
  { id: "he", label: "עברית" },
  { id: "de", label: "Deutsch" },
];

const ui: Record<
  Lang,
  { home: string; book: string; others: string; confirm: string; back: string; about: string; included: string; includedItems: string[]; returnTitle: string; returnBody: string; late: string; lateA: string }
> = {
  en: {
    home: "Home",
    book: "Check availability & price",
    others: "Other airport routes",
    confirm: "Availability and the exact price are confirmed on WhatsApp.",
    back: "Private transfer both ways. Flight monitoring and child seats on request. Cash or card.",
    about: "About",
    included: "What is included",
    includedItems: ["Flight monitoring", "Meet & greet at arrivals", "Free child seats on request", "Pay by card or cash"],
    returnTitle: "Return trip",
    returnBody: "Book the return journey the same way on WhatsApp and send your flight time so the pickup is on time.",
    late: "What if the flight is late?",
    lateA: "The driver monitors the flight and meets you at arrivals.",
  },
  el: {
    home: "Αρχική",
    book: "Διαθεσιμότητα και τιμή",
    others: "Άλλες διαδρομές",
    confirm: "Η διαθεσιμότητα και η ακριβής τιμή επιβεβαιώνονται στο WhatsApp.",
    back: "Ιδιωτική μεταφορά και προς τις δύο κατευθύνσεις. Παρακολούθηση πτήσης και παιδικά καθίσματα κατόπιν αιτήματος. Μετρητά ή κάρτα.",
    about: "Περίπου",
    included: "Τι περιλαμβάνει",
    includedItems: ["Παρακολούθηση πτήσης", "Παραλαβή στις αφίξεις (meet & greet)", "Δωρεάν παιδικά καθίσματα κατόπιν αιτήματος", "Πληρωμή με κάρτα ή μετρητά"],
    returnTitle: "Επιστροφή",
    returnBody: "Κλείστε την επιστροφή με τον ίδιο τρόπο στο WhatsApp και στείλτε την ώρα πτήσης για έγκαιρη παραλαβή.",
    late: "Αν αργήσει η πτήση;",
    lateA: "Ο οδηγός παρακολουθεί την πτήση και σας παραλαμβάνει στις αφίξεις.",
  },
  pl: {
    home: "Start",
    book: "Dostępność i cena",
    others: "Inne trasy",
    confirm: "Dostępność i dokładną cenę potwierdzamy na WhatsApp.",
    back: "Prywatny transfer w obie strony. Śledzenie lotu i foteliki na życzenie. Gotówka lub karta.",
    about: "Około",
    included: "Co jest w cenie usługi",
    includedItems: ["Monitoring lotu", "Odbiór przy przylocie", "Darmowe foteliki na życzenie", "Płatność kartą lub gotówką"],
    returnTitle: "Podróż powrotna",
    returnBody: "Powrót zarezerwuj tak samo przez WhatsApp i podaj godzinę lotu, aby odbiór był na czas.",
    late: "Co jeśli lot się spóźni?",
    lateA: "Kierowca śledzi lot i odbiera przy przylocie.",
  },
  fr: {
    home: "Accueil",
    book: "Disponibilité et prix",
    others: "Autres trajets",
    confirm: "La disponibilité et le prix exact sont confirmés sur WhatsApp.",
    back: "Transfert privé dans les deux sens. Suivi de vol et sièges enfants sur demande. Espèces ou carte.",
    about: "Environ",
    included: "Ce qui est inclus",
    includedItems: ["Suivi de vol", "Accueil aux arrivées", "Sièges enfants gratuits sur demande", "Paiement par carte ou espèces"],
    returnTitle: "Trajet retour",
    returnBody: "Réservez le retour de la même façon sur WhatsApp et envoyez l'heure de vol pour une prise en charge à l'heure.",
    late: "Et si le vol a du retard ?",
    lateA: "Le chauffeur suit le vol et vous attend aux arrivées.",
  },
  he: {
    home: "דף הבית",
    book: "זמינות ומחיר",
    others: "מסלולים נוספים",
    confirm: "הזמינות והמחיר המדויק מאושרים ב-WhatsApp.",
    back: "הסעה פרטית לשני הכיוונים. מעקב טיסה ומושבי תינוק לפי בקשה. מזומן או כרטיס.",
    about: "בערך",
    included: "מה כלול",
    includedItems: ["מעקב טיסה", "מפגש בהגעה", "מושבי בטיחות חינם לפי בקשה", "תשלום בכרטיס או במזומן"],
    returnTitle: "נסיעת חזור",
    returnBody: "הזמינו את החזור באותו אופן ב-WhatsApp ושלחו את שעת הטיסה כדי שהאיסוף יהיה בזמן.",
    late: "מה קורה אם הטיסה מתעכבת?",
    lateA: "הנהג עוקב אחרי הטיסה ופוגש אתכם בהגעה.",
  },
  de: {
    home: "Start",
    book: "Verfügbarkeit und Preis",
    others: "Weitere Strecken",
    confirm: "Verfügbarkeit und genauer Preis werden per WhatsApp bestätigt.",
    back: "Privater Transfer in beide Richtungen. Flugüberwachung und Kindersitze auf Anfrage. Bar oder Karte.",
    about: "Etwa",
    included: "Was enthalten ist",
    includedItems: ["Flugüberwachung", "Abholung bei der Ankunft", "Kostenlose Kindersitze auf Anfrage", "Zahlung mit Karte oder bar"],
    returnTitle: "Rückfahrt",
    returnBody: "Buchen Sie die Rückfahrt genauso per WhatsApp und senden Sie Ihre Flugzeit, damit die Abholung pünktlich ist.",
    late: "Was passiert bei Flugverspätung?",
    lateA: "Der Fahrer verfolgt den Flug und holt Sie bei der Ankunft ab.",
  },
};

function isLang(value: string | null): value is Lang {
  return LANGS.some((item) => item.id === value);
}

const pagePhoto: Record<string, string> = {
  "larnaca-airport-to-ayia-napa": "/fleet/seaside.jpg",
  "larnaca-airport-to-protaras": "/fleet/hotel-sedan.jpg",
  "paphos-airport-to-ayia-napa": "/fleet/lineup.jpg",
  "paphos-airport-to-protaras": "/fleet/vans-night.jpg",
  "taxi-ayia-napa": "/fleet/hero-sedan.jpg",
  "taxi-protaras": "/fleet/canopy.jpg",
};

const localPriceSlugs: Record<string, string[]> = {
  "taxi-ayia-napa": ["larnaca-airport-to-ayia-napa", "paphos-airport-to-ayia-napa"],
  "taxi-protaras": ["larnaca-airport-to-protaras", "paphos-airport-to-protaras"],
};

export function TransferPageView({ page }: { page: TransferPage }) {
  const [lang, setLang] = useState<Lang>("en");
  const t = ui[lang];
  const url = transferUrl(page.slug);
  const message = `NapaPro Transfers booking\nRoute: ${page.from} to ${page.to}`;
  const wa = `${WA_BASE}?text=${encodeURIComponent(message)}`;

  useEffect(() => {
    const saved = localStorage.getItem(LANG_KEY);
    if (isLang(saved)) setLang(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "he" ? "rtl" : "ltr";
  }, [lang]);

  function chooseLang(next: Lang) {
    setLang(next);
    localStorage.setItem(LANG_KEY, next);
  }

  return (
    <div className="min-h-svh bg-ink text-cream" dir={lang === "he" ? "rtl" : "ltr"}>
      <SiteHeader lang={lang} onLang={chooseLang} />
      <main className="mx-auto max-w-3xl px-4 py-8">
        <p className="text-sm text-mist">
          <a href="/" className="text-gold">
            {t.home}
          </a>
          <span> / {routeLabel(page.slug, lang, page.h1)}</span>
        </p>
        <h1 className="mt-4 text-4xl font-semibold leading-tight">{routeLabel(page.slug, lang, page.h1)}</h1>
        <figure className="mt-6 overflow-hidden rounded-3xl border border-line">
          <img
            src={pagePhoto[page.slug] ?? "/fleet/seaside.jpg"}
            alt={`${routeLabel(page.slug, lang, page.h1)} — Mercedes taxi`}
            className="aspect-[16/9] w-full object-cover"
            loading="lazy"
          />
        </figure>
        {page.prices ? (
          <div className="mt-6 rounded-3xl border border-line bg-panel p-5">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-gold">{priceCopy[lang].title}</h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <p className="rounded-2xl border border-line px-4 py-3">
                <span className="block text-xs uppercase tracking-widest text-mist">{priceCopy[lang].taxi}</span>
                <span className="mt-1 block text-xl font-semibold">
                  {priceCopy[lang].from} <span className="text-gold">€{page.prices.taxi}</span>
                </span>
              </p>
              <p className="rounded-2xl border border-line px-4 py-3">
                <span className="block text-xs uppercase tracking-widest text-mist">{priceCopy[lang].bigTaxi}</span>
                <span className="mt-1 block text-xl font-semibold">
                  {priceCopy[lang].from} <span className="text-gold">€{page.prices.bigTaxi}</span>
                </span>
              </p>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-mist">{priceCopy[lang].note}</p>
          </div>
        ) : (
          <div className="mt-6 rounded-3xl border border-line bg-panel p-5">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-gold">{priceCopy[lang].title}</h2>
            <ul className="mt-4 space-y-3">
              {transferPages
                .filter((item) => (localPriceSlugs[page.slug] ?? []).includes(item.slug) && item.prices)
                .map((item) => (
                  <li key={item.slug} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-line pb-3 last:border-b-0 last:pb-0">
                    <a href={`/${item.slug}`} className="font-semibold hover:text-gold">
                      {routeLabel(item.slug, lang, item.h1)}
                    </a>
                    <span className="text-sm text-mist">
                      {priceCopy[lang].taxi} {priceCopy[lang].from}{" "}
                      <span className="font-semibold text-gold">€{item.prices?.taxi}</span>
                      {" · "}
                      {priceCopy[lang].bigTaxi} {priceCopy[lang].from}{" "}
                      <span className="font-semibold text-gold">€{item.prices?.bigTaxi}</span>
                    </span>
                  </li>
                ))}
            </ul>
            <p className="mt-3 text-sm leading-relaxed text-mist">{priceCopy[lang].note}</p>
            <p className="mt-2 text-sm">
              <a href="/#prices" className="font-medium text-gold">
                {priceCopy[lang].title}
              </a>
            </p>
          </div>
        )}
        <p className="mt-6 text-base leading-relaxed text-mist">{lang === "el" ? page.extraEl : page.extra}</p>
        {page.distance ? (
          <p className="mt-4 text-sm leading-relaxed text-cream">
            {page.from} — {page.to}. {t.about} {page.distance}.
          </p>
        ) : null}
        <p className="mt-4 text-sm leading-relaxed text-cream">{t.confirm}</p>
        <p className="mt-3 text-sm leading-relaxed text-mist">{t.back}</p>
        <h2 className="mt-10 text-2xl font-semibold">{t.included}</h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {t.includedItems.map((item) => (
            <li key={item} className="flex items-center gap-2 rounded-2xl border border-line bg-panel px-4 py-3 text-sm">
              <Check className="size-4 shrink-0 text-gold" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
        {page.returnTitle ? (
          <>
            <h2 className="mt-10 text-2xl font-semibold">{lang === "en" ? page.returnTitle : t.returnTitle}</h2>
            <p className="mt-3 text-sm leading-relaxed text-mist">{lang === "en" ? page.returnBody : t.returnBody}</p>
          </>
        ) : null}
        <a
          href={wa}
          className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 bg-gold text-base font-semibold text-ink sm:w-auto sm:px-6"
        >
          <MessageCircle className="size-4" aria-hidden="true" />
          {t.book}
        </a>
        <p className="mt-4 text-sm">
          <a href={`tel:${PHONE_TEL}`} className="inline-flex items-center gap-2 font-medium text-gold">
            <Phone className="size-4" aria-hidden="true" />
            {PHONE_DISPLAY}
          </a>
        </p>
        <h2 className="mt-12 text-2xl font-semibold">{t.late}</h2>
        <p className="mt-3 text-sm leading-relaxed text-mist">{t.lateA}</p>
        <h2 className="mt-12 text-2xl font-semibold">{t.others}</h2>
        <ul className="mt-4 grid gap-3">
          {[...localPages, ...transferPages]
            .filter((item) => item.slug !== page.slug)
            .map((item) => (
              <li key={item.slug}>
                <a href={`/${item.slug}`} className="block rounded-2xl border border-line bg-panel px-4 py-4 text-sm font-medium">
                  {routeLabel(item.slug, lang, item.h1)}
                </a>
              </li>
            ))}
        </ul>
      </main>
      <SiteFooter lang={lang} />
      <StickyContact lang={lang} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Service",
                name: page.h1 + " private taxi",
                serviceType: "Airport transfer",
                url,
                provider: { "@id": "https://napaprotransfer.com/#business" },
                areaServed: page.to,
                description: page.description,
                ...(page.prices
                  ? {
                      offers: [
                        {
                          "@type": "Offer",
                          name: page.h1 + " — Taxi",
                          priceCurrency: "EUR",
                          priceSpecification: {
                            "@type": "PriceSpecification",
                            priceCurrency: "EUR",
                            minPrice: page.prices.taxi,
                            description: "Starting price (from). Exact fixed price confirmed on WhatsApp before travel.",
                          },
                        },
                        {
                          "@type": "Offer",
                          name: page.h1 + " — Big taxi",
                          priceCurrency: "EUR",
                          priceSpecification: {
                            "@type": "PriceSpecification",
                            priceCurrency: "EUR",
                            minPrice: page.prices.bigTaxi,
                            description: "Starting price (from). Exact fixed price confirmed on WhatsApp before travel.",
                          },
                        },
                      ],
                    }
                  : {}),
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: "https://napaprotransfer.com/" },
                  { "@type": "ListItem", position: 2, name: page.h1, item: url },
                ],
              },
            ],
          }),
        }}
      />
    </div>
  );
}
