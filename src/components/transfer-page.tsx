import { useEffect, useState } from "react";
import { Car, MessageCircle } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL, WA_BASE } from "@/content";
import { transferPages, transferUrl, type TransferPage } from "@/transfer-pages";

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

const ui: Record<Lang, { home: string; book: string; others: string; priceNote: string; ask: string; back: string }> = {
  en: {
    home: "Home",
    book: "Check availability on WhatsApp",
    others: "Other airport routes",
    priceNote: "Standard €63–€75 · Big taxi €80–€100 · V-Class €90–€130. The exact price depends on the address, passengers and luggage.",
    ask: "The exact price is confirmed on WhatsApp before you travel. This is a long-distance transfer, not the short Larnaca fare.",
    back: "Private transfer both ways. Flight monitoring and child seats on request. Cash or card.",
  },
  el: {
    home: "Αρχική",
    book: "Διαθεσιμότητα στο WhatsApp",
    others: "Άλλες διαδρομές",
    priceNote: "Standard €63–€75 · Big taxi €80–€100 · V-Class €90–€130. Η ακριβής τιμή εξαρτάται από τη διεύθυνση, τα άτομα και τις αποσκευές.",
    ask: "Η ακριβής τιμή επιβεβαιώνεται στο WhatsApp. Είναι μεγάλη διαδρομή, όχι η σύντομη από Λάρνακα.",
    back: "Ιδιωτική μεταφορά και προς τις δύο κατευθύνσεις. Παρακολούθηση πτήσης και παιδικά καθίσματα κατόπιν αιτήματος. Μετρητά ή κάρτα.",
  },
  pl: {
    home: "Start",
    book: "Dostępność na WhatsApp",
    others: "Inne trasy",
    priceNote: "Standard 63–75 € · Big taxi 80–100 € · V-Class 90–130 €. Dokładna cena zależy od adresu, osób i bagażu.",
    ask: "Dokładną cenę potwierdzamy na WhatsApp. To długa trasa, nie krótki transfer z Larnaki.",
    back: "Prywatny transfer w obie strony. Śledzenie lotu i foteliki na życzenie. Gotówka lub karta.",
  },
  fr: {
    home: "Accueil",
    book: "Disponibilité sur WhatsApp",
    others: "Autres trajets",
    priceNote: "Standard 63–75 € · Big taxi 80–100 € · V-Class 90–130 €. Le prix exact dépend de l'adresse, des passagers et des bagages.",
    ask: "Le prix exact est confirmé sur WhatsApp. C'est un long trajet, pas le tarif court depuis Larnaca.",
    back: "Transfert privé dans les deux sens. Suivi de vol et sièges enfants sur demande. Espèces ou carte.",
  },
  he: {
    home: "דף הבית",
    book: "זמינות ב-WhatsApp",
    others: "מסלולים נוספים",
    priceNote: "סטנדרט 63–75€ · Big taxi 80–100€ · V-Class 90–130€. המחיר המדויק תלוי בכתובת, בנוסעים ובמזוודות.",
    ask: "המחיר המדויק מאושר ב-WhatsApp. זו נסיעה ארוכה, לא התעריף הקצר מלרנקה.",
    back: "הסעה פרטית לשני הכיוונים. מעקב טיסה ומושבי תינוק לפי בקשה. מזומן או כרטיס.",
  },
  de: {
    home: "Start",
    book: "Verfügbarkeit per WhatsApp",
    others: "Weitere Strecken",
    priceNote: "Standard 63–75 € · Big Taxi 80–100 € · V-Class 90–130 €. Der genaue Preis hängt von Adresse, Personen und Gepäck ab.",
    ask: "Der genaue Preis wird per WhatsApp bestätigt. Das ist eine lange Strecke, nicht der kurze Tarif ab Larnaca.",
    back: "Privater Transfer in beide Richtungen. Flugüberwachung und Kindersitze auf Anfrage. Bar oder Karte.",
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
        <p className="mt-4 text-base leading-relaxed text-mist">
          Private taxi from {page.from} to any hotel, villa or address in {page.to}. The drive is {page.distance} and takes {page.time}, depending on traffic. The driver monitors the flight and meets you at arrivals.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-cream">{page.prices ? t.priceNote : t.ask}</p>
        <p className="mt-3 text-sm leading-relaxed text-mist">{t.back}</p>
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
        <h2 className="mt-12 text-2xl font-semibold">{t.others}</h2>
        <ul className="mt-4 grid gap-3">
          {transferPages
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
