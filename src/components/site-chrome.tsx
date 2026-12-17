import { Car, Mail, MessageCircle, Phone } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL, WA_BASE } from "@/content";
import { allPages, priceCopy } from "@/transfer-pages";

export type SiteLang = "en" | "el" | "pl" | "fr" | "he" | "de";

export const SITE_LANGS: { id: SiteLang; label: string }[] = [
  { id: "en", label: "English" },
  { id: "el", label: "Ελληνικά" },
  { id: "pl", label: "Polski" },
  { id: "fr", label: "Français" },
  { id: "he", label: "עברית" },
  { id: "de", label: "Deutsch" },
];

export const EMAIL = "costastaxiservice@gmail.com";

type ChromeCopy = {
  subtitle: string;
  routes: string;
  fleet: string;
  faq: string;
  book: string;
  contact: string;
  call: string;
  whatsapp: string;
  tagline: string;
  base: string;
  rights: string;
  routeLabels: Record<string, string>;
};

const chrome: Record<SiteLang, ChromeCopy> = {
  en: {
    subtitle: "Ayia Napa · Protaras · 24/7",
    routes: "Routes",
    fleet: "Fleet",
    faq: "Questions",
    book: "Book",
    contact: "Contact",
    call: "Call",
    whatsapp: "WhatsApp",
    tagline: "Premium taxi & transfers in Ayia Napa and Protaras, Cyprus.",
    base: "Base: Famagusta Region (Ayia Napa, Protaras, Liopetri, Paralimni). Larnaca & Paphos Airport transfers, 24/7.",
    rights: "© 2026 NapaPro Transfers. All rights reserved.",
    routeLabels: {
      "taxi-ayia-napa": "Taxi Ayia Napa",
      "taxi-protaras": "Taxi Protaras",
      "larnaca-airport-to-ayia-napa": "Larnaca Airport to Ayia Napa",
      "larnaca-airport-to-protaras": "Larnaca Airport to Protaras",
      "paphos-airport-to-ayia-napa": "Paphos Airport to Ayia Napa",
      "paphos-airport-to-protaras": "Paphos Airport to Protaras",
    },
  },
  el: {
    subtitle: "Αγία Νάπα · Πρωταράς · 24/7",
    routes: "Διαδρομές",
    fleet: "Στόλος",
    faq: "Ερωτήσεις",
    book: "Κράτηση",
    contact: "Επικοινωνία",
    call: "Κλήση",
    whatsapp: "WhatsApp",
    tagline: "Premium ταξί & μεταφορές σε Αγία Νάπα και Πρωταρά, Κύπρος.",
    base: "Βάση: Επαρχία Αμμοχώστου (Αγία Νάπα, Πρωταράς, Λιοπέτρι, Παραλίμνι). Αεροδρόμια Λάρνακας & Πάφου, 24/7.",
    rights: "© 2026 NapaPro Transfers. Με επιφύλαξη κάθε δικαιώματος.",
    routeLabels: {
      "taxi-ayia-napa": "Ταξί Αγία Νάπα",
      "taxi-protaras": "Ταξί Πρωταράς",
      "larnaca-airport-to-ayia-napa": "Αεροδρόμιο Λάρνακας → Αγία Νάπα",
      "larnaca-airport-to-protaras": "Αεροδρόμιο Λάρνακας → Πρωταράς",
      "paphos-airport-to-ayia-napa": "Αεροδρόμιο Πάφου → Αγία Νάπα",
      "paphos-airport-to-protaras": "Αεροδρόμιο Πάφου → Πρωταράς",
    },
  },
  pl: {
    subtitle: "Ayia Napa · Protaras · 24/7",
    routes: "Trasy",
    fleet: "Flota",
    faq: "Pytania",
    book: "Rezerwacja",
    contact: "Kontakt",
    call: "Zadzwoń",
    whatsapp: "WhatsApp",
    tagline: "Taksówka i transfery premium w Ayia Napa i Protaras na Cyprze.",
    base: "Baza: region Famagusta (Ayia Napa, Protaras, Liopetri, Paralimni). Transfery z lotnisk Larnaka i Pafos, 24/7.",
    rights: "© 2026 NapaPro Transfers. Wszelkie prawa zastrzeżone.",
    routeLabels: {
      "taxi-ayia-napa": "Taxi Ayia Napa",
      "taxi-protaras": "Taxi Protaras",
      "larnaca-airport-to-ayia-napa": "Lotnisko Larnaka → Ayia Napa",
      "larnaca-airport-to-protaras": "Lotnisko Larnaka → Protaras",
      "paphos-airport-to-ayia-napa": "Lotnisko Pafos → Ayia Napa",
      "paphos-airport-to-protaras": "Lotnisko Pafos → Protaras",
    },
  },
  fr: {
    subtitle: "Ayia Napa · Protaras · 24/7",
    routes: "Trajets",
    fleet: "Flotte",
    faq: "Questions",
    book: "Réserver",
    contact: "Contact",
    call: "Appeler",
    whatsapp: "WhatsApp",
    tagline: "Taxi et transferts premium à Ayia Napa et Protaras, Chypre.",
    base: "Base : région de Famagouste (Ayia Napa, Protaras, Liopetri, Paralimni). Aéroports de Larnaca et Paphos, 24/7.",
    rights: "© 2026 NapaPro Transfers. Tous droits réservés.",
    routeLabels: {
      "taxi-ayia-napa": "Taxi Ayia Napa",
      "taxi-protaras": "Taxi Protaras",
      "larnaca-airport-to-ayia-napa": "Aéroport de Larnaca → Ayia Napa",
      "larnaca-airport-to-protaras": "Aéroport de Larnaca → Protaras",
      "paphos-airport-to-ayia-napa": "Aéroport de Paphos → Ayia Napa",
      "paphos-airport-to-protaras": "Aéroport de Paphos → Protaras",
    },
  },
  he: {
    subtitle: "איה נאפה · פרוטארס · 24/7",
    routes: "מסלולים",
    fleet: "הצי",
    faq: "שאלות",
    book: "הזמנה",
    contact: "צור קשר",
    call: "חיוג",
    whatsapp: "WhatsApp",
    tagline: "מונית והסעות פרימיום באיה נאפה ובפרוטארס, קפריסין.",
    base: "בסיס: מחוז פמגוסטה (איה נאפה, פרוטארס, ליופטרי, פרלימני). הסעות מלרנקה ומפאפוס, 24/7.",
    rights: "© 2026 NapaPro Transfers. כל הזכויות שמורות.",
    routeLabels: {
      "taxi-ayia-napa": "מונית איה נאפה",
      "taxi-protaras": "מונית פרוטארס",
      "larnaca-airport-to-ayia-napa": "שדה התעופה לרנקה ← איה נאפה",
      "larnaca-airport-to-protaras": "שדה התעופה לרנקה ← פרוטארס",
      "paphos-airport-to-ayia-napa": "שדה התעופה פאפוס ← איה נאפה",
      "paphos-airport-to-protaras": "שדה התעופה פאפוס ← פרוטארס",
    },
  },
  de: {
    subtitle: "Ayia Napa · Protaras · 24/7",
    routes: "Strecken",
    fleet: "Flotte",
    faq: "Fragen",
    book: "Buchen",
    contact: "Kontakt",
    call: "Anrufen",
    whatsapp: "WhatsApp",
    tagline: "Premium-Taxi und Transfers in Ayia Napa und Protaras, Zypern.",
    base: "Basis: Region Famagusta (Ayia Napa, Protaras, Liopetri, Paralimni). Flughäfen Larnaca & Paphos, rund um die Uhr.",
    rights: "© 2026 NapaPro Transfers. Alle Rechte vorbehalten.",
    routeLabels: {
      "taxi-ayia-napa": "Taxi Ayia Napa",
      "taxi-protaras": "Taxi Protaras",
      "larnaca-airport-to-ayia-napa": "Flughafen Larnaca → Ayia Napa",
      "larnaca-airport-to-protaras": "Flughafen Larnaca → Protaras",
      "paphos-airport-to-ayia-napa": "Flughafen Paphos → Ayia Napa",
      "paphos-airport-to-protaras": "Flughafen Paphos → Protaras",
    },
  },
};

export function routeLabel(slug: string, lang: SiteLang, fallback: string) {
  return chrome[lang].routeLabels[slug] ?? fallback;
}

export function SiteHeader({
  lang,
  onLang,
  home = false,
}: {
  lang: SiteLang;
  onLang: (lang: SiteLang) => void;
  home?: boolean;
}) {
  const t = chrome[lang];
  const prefix = home ? "" : "/";
  const nav = [
    { href: `${prefix}#prices`, label: priceCopy[lang].prices },
    { href: `${prefix}#routes`, label: t.routes },
    { href: `${prefix}#fleet`, label: t.fleet },
    { href: `${prefix}#faq`, label: t.faq },
    { href: `${prefix}#fare`, label: t.book },
    { href: "#contact", label: t.contact },
  ];
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-ink/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-3">
        <a href={home ? "#top" : "/"} className="flex min-w-0 items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gold text-ink">
            <Car className="size-5" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-semibold tracking-wide">
              NapaPro <span className="text-gold">Transfers</span>
            </span>
            <span className="block text-[10px] uppercase tracking-widest text-mist">{t.subtitle}</span>
          </span>
        </a>
        <nav aria-label={t.routes} className="order-3 flex w-full flex-wrap items-center gap-1 md:order-2 md:w-auto">
          {nav.map((item) => (
            <a
              key={item.href + item.label}
              href={item.href}
              className="rounded-lg px-2.5 py-2 text-sm text-mist hover:bg-panel hover:text-cream"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <label className="sr-only" htmlFor="lang">
          Language
        </label>
        <select
          id="lang"
          value={lang}
          onChange={(e) => onLang(e.target.value as SiteLang)}
          className="order-2 h-10 shrink-0 rounded-lg bg-gold px-2 text-sm font-semibold text-ink md:order-3"
        >
          {SITE_LANGS.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
      </div>
    </header>
  );
}

export function SiteFooter({ lang, home = false }: { lang: SiteLang; home?: boolean }) {
  const t = chrome[lang];
  const prefix = home ? "" : "/";
  return (
    <footer id="contact" className="scroll-mt-24 border-t border-line px-4 pb-28 pt-10 md:pb-10">
      <div className="mx-auto grid max-w-5xl gap-8 text-left sm:grid-cols-3">
        <div>
          <p className="text-sm font-semibold tracking-wide">
            NapaPro <span className="text-gold">Transfers</span>
          </p>
          <p className="mt-3 text-sm leading-relaxed text-mist">{t.tagline}</p>
          <p className="mt-2 text-sm leading-relaxed text-mist">{t.base}</p>
        </div>
        <nav aria-label={t.routes}>
          <p className="text-xs font-semibold uppercase tracking-widest text-gold">{t.routes}</p>
          <ul className="mt-3 space-y-2 text-sm">
            {allPages.map((page) => (
              <li key={page.slug}>
                <a href={`/${page.slug}`} className="text-mist hover:text-cream">
                  {routeLabel(page.slug, lang, page.h1)}
                </a>
              </li>
            ))}
            <li>
              <a href={`${prefix}#prices`} className="text-mist hover:text-cream">
                {priceCopy[lang].title}
              </a>
            </li>
            <li>
              <a href={`${prefix}#faq`} className="text-mist hover:text-cream">
                {t.faq}
              </a>
            </li>
          </ul>
        </nav>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-gold">{t.contact}</p>
          <ul className="mt-3 space-y-3 text-sm">
            <li>
              <a href={`tel:${PHONE_TEL}`} className="inline-flex items-center gap-2 font-medium text-cream">
                <Phone className="size-4 text-gold" aria-hidden="true" />
                {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a href={WA_BASE} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-mist hover:text-cream">
                <MessageCircle className="size-4 text-gold" aria-hidden="true" />
                {t.whatsapp}: {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 break-all text-mist hover:text-cream">
                <Mail className="size-4 shrink-0 text-gold" aria-hidden="true" />
                {EMAIL}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-5xl text-xs text-inksoft">{t.rights}</p>
    </footer>
  );
}

export function StickyContact({ lang }: { lang: SiteLang }) {
  const t = chrome[lang];
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-px border-t border-line bg-line pb-[env(safe-area-inset-bottom)] md:hidden">
      <a
        href={`tel:${PHONE_TEL}`}
        className="flex h-14 items-center justify-center gap-2 bg-panel text-base font-semibold text-cream"
      >
        <Phone className="size-5 text-gold" aria-hidden="true" />
        {t.call}
      </a>
      <a
        href={WA_BASE}
        target="_blank"
        rel="noreferrer"
        className="flex h-14 items-center justify-center gap-2 bg-gold text-base font-semibold text-ink"
      >
        <MessageCircle className="size-5" aria-hidden="true" />
        {t.whatsapp}
      </a>
    </div>
  );
}
