import { useEffect } from "react";
import { Check, MessageCircle, Phone } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL, WA_BASE } from "@/content";
import { priceCopy, transferPages, allPages, routeContent, type TransferPage } from "@/transfer-pages";
import { localizedContent, localizedPath, type Lang } from "@/localized-pages";
import { SiteFooter, SiteHeader, StickyContact, routeLabel } from "@/components/site-chrome";


const ui: Record<
  Lang,
  { home: string; book: string; others: string; confirm: string; back: string; about: string; included: string; includedItems: string[]; returnTitle: string; returnBody: string; late: string; lateA: string; faq: string; how: string; steps: string[]; trust: string; related: string; form: string; areas: string }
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
    faq: "Frequently asked questions",
    how: "How booking works",
    steps: ["Message us on WhatsApp with your route, date, time and flight number.", "We confirm availability and the exact fixed price in the chat.", "Your driver monitors the flight and meets you at arrivals — pay by cash or card."],
    trust: "Licensed taxi · Flight monitoring · Free child seats · Cash or card · No prepayment",
    related: "Related transfers",
    form: "Prefer a form? Use the booking form on the homepage",
    areas: "Areas we serve",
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
    faq: "Συχνές ερωτήσεις",
    how: "Πώς γίνεται η κράτηση",
    steps: ["Στείλτε μας μήνυμα στο WhatsApp με διαδρομή, ημερομηνία, ώρα και αριθμό πτήσης.", "Επιβεβαιώνουμε διαθεσιμότητα και ακριβή σταθερή τιμή στη συνομιλία.", "Ο οδηγός παρακολουθεί την πτήση και σας παραλαμβάνει στις αφίξεις — πληρωμή με μετρητά ή κάρτα."],
    trust: "Αδειούχο ταξί · Παρακολούθηση πτήσης · Δωρεάν παιδικά καθίσματα · Μετρητά ή κάρτα · Χωρίς προπληρωμή",
    related: "Σχετικές μεταφορές",
    form: "Προτιμάτε φόρμα; Χρησιμοποιήστε τη φόρμα κράτησης στην αρχική",
    areas: "Περιοχές που εξυπηρετούμε",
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
    faq: "Najczęstsze pytania",
    how: "Jak działa rezerwacja",
    steps: ["Napisz do nas na WhatsApp: trasa, data, godzina i numer lotu.", "Potwierdzamy dostępność i dokładną stałą cenę na czacie.", "Kierowca śledzi lot i odbiera przy przylocie — płatność gotówką lub kartą."],
    trust: "Licencjonowana taksówka · Monitoring lotu · Darmowe foteliki · Gotówka lub karta · Bez przedpłaty",
    related: "Powiązane transfery",
    form: "Wolisz formularz? Użyj formularza rezerwacji na stronie głównej",
    areas: "Obsługiwane obszary",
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
    faq: "Questions fréquentes",
    how: "Comment réserver",
    steps: ["Écrivez-nous sur WhatsApp : trajet, date, heure et numéro de vol.", "Nous confirmons la disponibilité et le prix fixe exact dans la conversation.", "Le chauffeur suit le vol et vous attend aux arrivées — espèces ou carte."],
    trust: "Taxi licencié · Suivi de vol · Sièges enfants gratuits · Espèces ou carte · Sans prépaiement",
    related: "Transferts liés",
    form: "Vous préférez un formulaire ? Utilisez celui de la page d'accueil",
    areas: "Zones desservies",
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
    faq: "שאלות נפוצות",
    how: "איך ההזמנה עובדת",
    steps: ["שלחו לנו הודעת WhatsApp עם המסלול, התאריך, השעה ומספר הטיסה.", "נאשר זמינות ומחיר קבוע מדויק בצ'אט.", "הנהג עוקב אחרי הטיסה ופוגש אתכם בהגעה — מזומן או כרטיס."],
    trust: "מונית מורשית · מעקב טיסה · מושבי בטיחות חינם · מזומן או כרטיס · ללא תשלום מראש",
    related: "הסעות קשורות",
    form: "מעדיפים טופס? השתמשו בטופס ההזמנה בדף הבית",
    areas: "אזורים שאנו משרתים",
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
    faq: "Häufige Fragen",
    how: "So funktioniert die Buchung",
    steps: ["Schreiben Sie uns per WhatsApp: Strecke, Datum, Uhrzeit und Flugnummer.", "Wir bestätigen Verfügbarkeit und genauen Festpreis im Chat.", "Der Fahrer verfolgt den Flug und holt Sie bei der Ankunft ab — bar oder Karte."],
    trust: "Lizenziertes Taxi · Flugüberwachung · Kostenlose Kindersitze · Bar oder Karte · Keine Vorauszahlung",
    related: "Ähnliche Transfers",
    form: "Lieber ein Formular? Nutzen Sie das Buchungsformular auf der Startseite",
    areas: "Gebiete, die wir bedienen",
  },
};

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

export function TransferPageView({ page, lang = "en" }: { page: TransferPage; lang?: Lang }) {
  const t = ui[lang];
  const url = `https://napaprotransfer.com${localizedPath(lang, page.slug)}`;
  const homePath = localizedPath(lang, null);
  const loc = lang === "en" ? null : localizedContent(lang, page.slug);
  const enContent = routeContent[page.slug];
  const content = loc
    ? { duration: loc.duration, journeyTitle: loc.journeyTitle, journey: loc.journey, areasTitle: loc.areasTitle, areas: loc.areas, faqs: loc.faqs }
    : enContent;
  const h1 = loc ? loc.h1 : routeLabel(page.slug, lang, page.h1);
  const extra = loc ? loc.extra : page.extra;
  const returnTitle = loc ? loc.returnTitle : page.returnTitle;
  const returnBody = loc ? loc.returnBody : page.returnBody;
  // WhatsApp prefilled message stays in English on every language version (owner request).
  const message = page.prices
      ? `Hello, I need a taxi from ${page.from} to ${page.to} (from €${page.prices.taxi}).\nDate/time: \nPassengers: \nFlight: `
      : `Hello, I need a taxi in ${page.from}.\nPickup: \nDestination: \nDate/time: \nPassengers: `;
  const wa = `${WA_BASE}?text=${encodeURIComponent(message)}`;
  const relatedSlugs: Record<string, string[]> = {
    "larnaca-airport-to-ayia-napa": ["larnaca-airport-to-protaras", "paphos-airport-to-ayia-napa", "taxi-ayia-napa"],
    "larnaca-airport-to-protaras": ["larnaca-airport-to-ayia-napa", "paphos-airport-to-protaras", "taxi-protaras"],
    "paphos-airport-to-ayia-napa": ["paphos-airport-to-protaras", "larnaca-airport-to-ayia-napa", "taxi-ayia-napa"],
    "paphos-airport-to-protaras": ["paphos-airport-to-ayia-napa", "larnaca-airport-to-protaras", "taxi-protaras"],
    "taxi-ayia-napa": ["larnaca-airport-to-ayia-napa", "paphos-airport-to-ayia-napa", "taxi-protaras"],
    "taxi-protaras": ["larnaca-airport-to-protaras", "paphos-airport-to-protaras", "taxi-ayia-napa"],
  };
  const related = (relatedSlugs[page.slug] ?? [])
    .map((slug) => allPages.find((item) => item.slug === slug))
    .filter((item): item is TransferPage => Boolean(item));

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "he" ? "rtl" : "ltr";
  }, [lang]);

  function chooseLang(next: Lang) {
    window.location.assign(localizedPath(next, page.slug));
  }

  return (
    <div className="min-h-svh bg-ink text-cream" dir={lang === "he" ? "rtl" : "ltr"}>
      <SiteHeader lang={lang} onLang={chooseLang} />
      <main className="mx-auto max-w-3xl px-4 py-8">
        <p className="text-sm text-mist">
          <a href={homePath} className="text-gold">
            {t.home}
          </a>
          <span> / {h1}</span>
        </p>
        <h1 className="mt-4 text-4xl font-semibold leading-tight">{h1}</h1>
        {page.distance && content ? (
          <p className="mt-3 text-base text-mist">
            {page.distance} · {content.duration}
            {page.prices ? ` · ${priceCopy[lang].taxi} ${priceCopy[lang].from} €${page.prices.taxi}` : ""}
          </p>
        ) : null}
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={wa}
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 bg-gold px-6 text-base font-semibold text-ink sm:flex-none"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            {t.book}
          </a>
          <a
            href={`tel:${PHONE_TEL}`}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-none border border-line px-5 text-base font-medium text-gold"
          >
            <Phone className="size-4" aria-hidden="true" />
            {PHONE_DISPLAY}
          </a>
        </div>
        <p className="mt-3 text-sm text-mist">{t.trust}</p>
        <figure className="mt-6 overflow-hidden rounded-3xl border border-line">
          <img
            src={pagePhoto[page.slug] ?? "/fleet/seaside.jpg"}
            alt={`${h1} — Mercedes taxi`}
            className="aspect-[16/9] w-full object-cover"
            loading="eager"
            decoding="async"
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
                    <a href={localizedPath(lang, item.slug)} className="font-semibold hover:text-gold">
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
              <a href={`${homePath}#prices`} className="font-medium text-gold">
                {priceCopy[lang].title}
              </a>
            </p>
          </div>
        )}
        <p className="mt-6 text-base leading-relaxed text-mist">{extra}</p>
        {page.distance ? (
          <p className="mt-4 text-sm leading-relaxed text-cream">
            {h1}. {t.about} {page.distance}.
          </p>
        ) : null}
        <p className="mt-4 text-sm leading-relaxed text-cream">{t.confirm}</p>
        <p className="mt-3 text-sm leading-relaxed text-mist">{t.back}</p>
        {content ? (
          <>
            <h2 className="mt-10 text-2xl font-semibold">{content.journeyTitle}</h2>
            {content.journey.map((para) => (
              <p key={para.slice(0, 32)} className="mt-3 text-sm leading-relaxed text-mist">
                {para}
              </p>
            ))}
            <h2 className="mt-10 text-2xl font-semibold">{content.areasTitle}</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {content.areas.map((area) => (
                <li key={area} className="rounded-full border border-line bg-panel px-3 py-1.5 text-sm text-mist">
                  {area}
                </li>
              ))}
            </ul>
          </>
        ) : null}
        <h2 className="mt-10 text-2xl font-semibold">{t.included}</h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {t.includedItems.map((item) => (
            <li key={item} className="flex items-center gap-2 rounded-2xl border border-line bg-panel px-4 py-3 text-sm">
              <Check className="size-4 shrink-0 text-gold" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
        <h2 className="mt-10 text-2xl font-semibold">{t.how}</h2>
        <ol className="mt-4 space-y-3">
          {t.steps.map((step, i) => (
            <li key={step} className="flex gap-3 rounded-2xl border border-line bg-panel px-4 py-3 text-sm leading-relaxed">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-gold text-xs font-bold text-ink">{i + 1}</span>
              {step}
            </li>
          ))}
        </ol>
        <p className="mt-3 text-sm">
          <a href={`${homePath}#fare`} className="font-medium text-gold">
            {t.form}
          </a>
        </p>
        {returnTitle ? (
          <>
            <h2 className="mt-10 text-2xl font-semibold">{returnTitle}</h2>
            <p className="mt-3 text-sm leading-relaxed text-mist">{returnBody}</p>
          </>
        ) : null}
        <a
          href={wa}
          className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 bg-gold text-base font-semibold text-ink sm:w-auto sm:px-6"
        >
          <MessageCircle className="size-4" aria-hidden="true" />
          {t.book}
        </a>
        <p className="mt-3 text-sm text-mist">{t.trust}</p>
        <p className="mt-4 text-sm">
          <a href={`tel:${PHONE_TEL}`} className="inline-flex items-center gap-2 font-medium text-gold">
            <Phone className="size-4" aria-hidden="true" />
            {PHONE_DISPLAY}
          </a>
        </p>
        {content ? (
          <>
            <h2 className="mt-12 text-2xl font-semibold">{t.faq}</h2>
            <div className="mt-4 space-y-3">
              {content.faqs.map((faq) => (
                <details key={faq.q} className="rounded-2xl border border-line bg-panel px-4 py-3">
                  <summary className="cursor-pointer text-sm font-semibold">{faq.q}</summary>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{faq.a}</p>
                </details>
              ))}
            </div>
          </>
        ) : null}
        <h2 className="mt-12 text-2xl font-semibold">{t.related}</h2>
        <ul className="mt-4 grid gap-3">
          {related.map((item) => (
            <li key={item.slug}>
              <a href={localizedPath(lang, item.slug)} className="block rounded-2xl border border-line bg-panel px-4 py-4 text-sm font-medium hover:text-gold">
                {routeLabel(item.slug, lang, item.h1)}
                {item.prices ? (
                  <span className="mt-1 block text-sm font-normal text-mist">
                    {item.distance} · {priceCopy[lang].taxi} {priceCopy[lang].from} €{item.prices.taxi} · {priceCopy[lang].bigTaxi}{" "}
                    {priceCopy[lang].from} €{item.prices.bigTaxi}
                  </span>
                ) : null}
              </a>
            </li>
          ))}
          <li>
            <a href={`${homePath}#prices`} className="block rounded-2xl border border-line bg-panel px-4 py-4 text-sm font-medium hover:text-gold">
              {priceCopy[lang].title}
            </a>
          </li>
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
                inLanguage: lang,
                name: loc ? loc.serviceName : page.h1 + " private taxi",
                serviceType: "Airport transfer",
                url,
                provider: { "@id": "https://napaprotransfer.com/#business" },
                areaServed: page.to,
                description: loc ? loc.description : page.description,
                ...(page.prices
                  ? {
                      offers: [
                        {
                          "@type": "Offer",
                          name: loc ? loc.offerTaxiName : page.h1 + " — Taxi",
                          priceCurrency: "EUR",
                          priceSpecification: {
                            "@type": "PriceSpecification",
                            priceCurrency: "EUR",
                            minPrice: page.prices.taxi,
                            description: loc ? loc.priceNote : "Starting price (from). Exact fixed price confirmed on WhatsApp before travel.",
                          },
                        },
                        {
                          "@type": "Offer",
                          name: loc ? loc.offerBigName : page.h1 + " — Big taxi",
                          priceCurrency: "EUR",
                          priceSpecification: {
                            "@type": "PriceSpecification",
                            priceCurrency: "EUR",
                            minPrice: page.prices.bigTaxi,
                            description: loc ? loc.priceNote : "Starting price (from). Exact fixed price confirmed on WhatsApp before travel.",
                          },
                        },
                      ],
                    }
                  : {}),
              },
              ...(content
                ? [
                    {
                      "@type": "FAQPage",
                      inLanguage: lang,
                      "@id": url + "#faq",
                      mainEntity: content.faqs.map((faq) => ({
                        "@type": "Question",
                        name: faq.q,
                        acceptedAnswer: { "@type": "Answer", text: faq.a },
                      })),
                    },
                  ]
                : []),
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: loc ? loc.homeLabel : "Home", item: `https://napaprotransfer.com${homePath}` },
                  { "@type": "ListItem", position: 2, name: h1, item: url },
                ],
              },
            ],
          }),
        }}
      />
    </div>
  );
}
