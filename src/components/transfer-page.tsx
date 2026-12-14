import { useEffect, useState } from "react";
import { Car, MessageCircle } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL, WA_BASE } from "@/content";
import { transferPages, localPages, transferUrl, type TransferPage } from "@/transfer-pages";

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
  { home: string; book: string; others: string; confirm: string; back: string; about: string; included: string; late: string; lateA: string }
> = {
  en: {
    home: "Home",
    book: "Check availability & price",
    others: "Other airport routes",
    confirm: "Availability and the exact price are confirmed on WhatsApp.",
    back: "Private transfer both ways. Flight monitoring and child seats on request. Cash or card.",
    about: "About",
    included: "What is included",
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
    late: "Was passiert bei Flugverspätung?",
    lateA: "Der Fahrer verfolgt den Flug und holt Sie bei der Ankunft ab.",
  },
};

function isLang(value: string | null): value is Lang {
  return LANGS.some((item) => item.id === value);
}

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

  function chooseLang(next: Lang) {
    setLang(next);
    localStorage.setItem(LANG_KEY, next);
  }

  return (
    <div className="min-h-svh bg-ink text-cream" dir={lang === "he" ? "rtl" : "ltr"}>
      <header className="sticky top-0 z-30 border-b border-line bg-ink/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4">
          <a href="/" className="flex min-w-0 items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gold text-ink">
              <Car className="size-5" aria-hidden="true" />
            </span>
            <span className="truncate text-sm font-semibold tracking-wide">
              NapaPro<span className="text-gold">Transfers</span>
            </span>
          </a>
          <select
            value={lang}
            aria-label="Language"
            onChange={(e) => chooseLang(e.target.value as Lang)}
            className="h-10 shrink-0 rounded-lg bg-gold px-2 text-sm font-semibold text-ink"
          >
            {LANGS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-8">
        <p className="text-sm text-mist">
          <a href="/" className="text-gold">
            {t.home}
          </a>
          <span> / {page.h1}</span>
        </p>
        <h1 className="mt-4 text-4xl font-semibold leading-tight">{page.h1}</h1>
        <p className="mt-4 text-base leading-relaxed text-mist">{page.extra}</p>
        <p className="mt-3 text-base leading-relaxed text-mist">{page.extraEl}</p>
        {page.distance ? (
          <p className="mt-4 text-sm leading-relaxed text-cream">
            {page.from} — {page.to}. {t.about} {page.distance}.
          </p>
        ) : null}
        <p className="mt-4 text-sm leading-relaxed text-cream">{t.confirm}</p>
        <p className="mt-3 text-sm leading-relaxed text-mist">{t.back}</p>
        {page.returnTitle ? (
          <>
            <h2 className="mt-10 text-2xl font-semibold">{page.returnTitle}</h2>
            <p className="mt-3 text-sm leading-relaxed text-mist">{page.returnBody}</p>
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
          <a href={`tel:${PHONE_TEL}`} className="text-gold">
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
                  {item.h1}
                </a>
              </li>
            ))}
        </ul>
      </main>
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
