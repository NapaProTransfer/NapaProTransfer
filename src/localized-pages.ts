import { allPages, type PriceLang, type TransferPage } from "./transfer-pages";

export type Lang = PriceLang;
export const LOCALIZED_LANGS = ["el", "pl", "fr", "he", "de"] as const;
export type LocalizedLang = (typeof LOCALIZED_LANGS)[number];

export function isLocalizedLang(value: string): value is LocalizedLang {
  return (LOCALIZED_LANGS as readonly string[]).includes(value);
}

export const OG_LOCALE: Record<Lang, string> = {
  en: "en_GB",
  el: "el_GR",
  pl: "pl_PL",
  fr: "fr_FR",
  he: "he_IL",
  de: "de_DE",
};

/** URL path for a page in a language. English lives at the root. */
export function localizedPath(lang: Lang, slug: string | null): string {
  if (lang === "en") return slug ? `/${slug}` : "/";
  return slug ? `/${lang}/${slug}` : `/${lang}`;
}

export function localizedUrl(lang: Lang, slug: string | null): string {
  return `https://napaprotransfer.com${localizedPath(lang, slug)}`;
}

const ALL_LANGS: Lang[] = ["en", "el", "pl", "fr", "he", "de"];

/** hreflang alternate links for a page (slug) or the homepage (null). */
export function hreflangLinks(slug: string | null) {
  return [
    ...ALL_LANGS.map((lang) => ({
      rel: "alternate",
      hreflang: lang,
      href: localizedUrl(lang, slug),
    })),
    { rel: "alternate", hreflang: "x-default", href: localizedUrl("en", slug) },
  ];
}

/** Full head() payload for a page version: meta + canonical + hreflang. */
export function pageHead(lang: Lang, slug: string | null, title: string, description: string) {
  const url = localizedUrl(lang, slug);
  const image = "https://napaprotransfer.com/fleet/seaside.jpg";
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { property: "og:image", content: image },
      { property: "og:locale", content: OG_LOCALE[lang] },
      ...ALL_LANGS.filter((l) => l !== lang).map((l) => ({
        property: "og:locale:alternate",
        content: OG_LOCALE[l],
      })),
      { name: "robots", content: "index, follow" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }, ...hreflangLinks(slug)],
  };
}

export const homeMeta: Record<LocalizedLang, { title: string; description: string }> = {
  el: {
    title: "Ταξί Αγία Νάπα & Πρωταράς | Αεροδρόμιο από €65",
    description:
      "Αδειούχο ταξί Mercedes σε Αγία Νάπα και Πρωταρά, 24/7. Αεροδρόμιο Λάρνακας από €65, Πάφου από €180. Παρακολούθηση πτήσης, δωρεάν παιδικά καθίσματα. Κράτηση WhatsApp.",
  },
  pl: {
    title: "Taxi Ayia Napa i Protaras | Lotnisko od €65",
    description:
      "Licencjonowana taksówka Mercedes w Ayia Napa i Protaras, 24/7. Lotnisko Larnaka od €65, Pafos od €180. Monitoring lotu, darmowe foteliki. Rezerwacja WhatsApp.",
  },
  fr: {
    title: "Taxi Ayia Napa & Protaras | Aéroport dès €65",
    description:
      "Taxi Mercedes licencié à Ayia Napa et Protaras, 24/7. Aéroport de Larnaca dès €65, Paphos dès €180. Suivi de vol, sièges enfants gratuits. Réservation WhatsApp.",
  },
  he: {
    title: "מונית איה נאפה ופרוטארס | שדה תעופה החל מ־€65",
    description:
      "מונית מרצדס מורשית באיה נאפה ובפרוטארס, 24/7. שדה התעופה לרנקה החל מ־€65, פאפוס החל מ־€180. מעקב טיסה, מושבי בטיחות חינם. הזמנה ב-WhatsApp.",
  },
  de: {
    title: "Taxi Ayia Napa & Protaras | Flughafen ab €65",
    description:
      "Lizenziertes Mercedes-Taxi in Ayia Napa und Protaras, 24/7. Flughafen Larnaca ab €65, Paphos ab €180. Flugüberwachung, kostenlose Kindersitze. Buchung per WhatsApp.",
  },
};

type Dest = "ayia" | "protaras";
type Airport = "larnaca" | "paphos";

type Facts = {
  slug: string;
  airport: Airport | null;
  dest: Dest;
  distanceKm: number | null;
  taxi: number;
  big: number;
  /** prices of the two airport routes for local pages */
  larnacaTaxi: number;
  paphosTaxi: number;
};

const FACTS: Record<string, Facts> = {
  "larnaca-airport-to-ayia-napa": { slug: "larnaca-airport-to-ayia-napa", airport: "larnaca", dest: "ayia", distanceKm: 60, taxi: 65, big: 80, larnacaTaxi: 65, paphosTaxi: 180 },
  "larnaca-airport-to-protaras": { slug: "larnaca-airport-to-protaras", airport: "larnaca", dest: "protaras", distanceKm: 75, taxi: 75, big: 90, larnacaTaxi: 75, paphosTaxi: 200 },
  "paphos-airport-to-ayia-napa": { slug: "paphos-airport-to-ayia-napa", airport: "paphos", dest: "ayia", distanceKm: 170, taxi: 180, big: 240, larnacaTaxi: 65, paphosTaxi: 180 },
  "paphos-airport-to-protaras": { slug: "paphos-airport-to-protaras", airport: "paphos", dest: "protaras", distanceKm: 180, taxi: 200, big: 260, larnacaTaxi: 75, paphosTaxi: 200 },
  "taxi-ayia-napa": { slug: "taxi-ayia-napa", airport: null, dest: "ayia", distanceKm: null, taxi: 65, big: 80, larnacaTaxi: 65, paphosTaxi: 180 },
  "taxi-protaras": { slug: "taxi-protaras", airport: null, dest: "protaras", distanceKm: null, taxi: 75, big: 90, larnacaTaxi: 75, paphosTaxi: 200 },
};

export type LocalizedContent = {
  title: string;
  description: string;
  h1: string;
  extra: string;
  returnTitle: string;
  returnBody: string;
  duration: string;
  journeyTitle: string;
  journey: string[];
  areasTitle: string;
  areas: string[];
  faqs: { q: string; a: string }[];
  serviceName: string;
  offerTaxiName: string;
  offerBigName: string;
  priceNote: string;
  homeLabel: string;
};

type Names = {
  airport: Record<Airport, string>;
  dest: Record<Dest, string>;
  destTo: Record<Dest, string>;
  areas: Record<Dest, string[]>;
  duration: Record<string, string>;
  durationShort: Record<string, string>;
};

const NAMES: Record<LocalizedLang, Names> = {
  el: {
    airport: { larnaca: "αεροδρόμιο Λάρνακας", paphos: "αεροδρόμιο Πάφου" },
    dest: { ayia: "Αγία Νάπα", protaras: "Πρωταράς" },
    destTo: { ayia: "Αγία Νάπα", protaras: "Πρωταρά" },
    areas: {
      ayia: ["Κέντρο Αγίας Νάπας", "Nissi Beach", "Makronissos", "Μαρίνα Αγίας Νάπας", "Grecian Bay", "Konnos Bay", "Sandy Bay", "Βίλες και διαμερίσματα σε όλη την Αγία Νάπα"],
      protaras: ["Κέντρο Πρωταρά", "Fig Tree Bay", "Pernera", "Kapparis", "Παραλίμνι", "Konnos", "Green Bay", "Ξενοδοχεία και βίλες στην ακτή του Πρωταρά"],
    },
    duration: {
      "larnaca-airport-to-ayia-napa": "περίπου 45 λεπτά",
      "larnaca-airport-to-protaras": "περίπου 55 λεπτά",
      "paphos-airport-to-ayia-napa": "περίπου 1 ώρα 50 λεπτά",
      "paphos-airport-to-protaras": "περίπου 2 ώρες",
    },
    durationShort: {
      "larnaca-airport-to-ayia-napa": "45 λεπτά",
      "larnaca-airport-to-protaras": "55 λεπτά",
      "paphos-airport-to-ayia-napa": "1 ώρα 50 λεπτά",
      "paphos-airport-to-protaras": "2 ώρες",
    },
  },
  pl: {
    airport: { larnaca: "lotnisko Larnaka", paphos: "lotnisko Pafos" },
    dest: { ayia: "Ayia Napa", protaras: "Protaras" },
    destTo: { ayia: "Ayia Napa", protaras: "Protaras" },
    areas: {
      ayia: ["Centrum Ayia Napa", "Nissi Beach", "Makronissos", "Marina Ayia Napa", "Grecian Bay", "Konnos Bay", "Sandy Bay", "Wille i apartamenty w całej Ayia Napa"],
      protaras: ["Centrum Protaras", "Fig Tree Bay", "Pernera", "Kapparis", "Paralimni", "Konnos", "Green Bay", "Hotele i wille na wybrzeżu Protaras"],
    },
    duration: {
      "larnaca-airport-to-ayia-napa": "ok. 45 minut",
      "larnaca-airport-to-protaras": "ok. 55 minut",
      "paphos-airport-to-ayia-napa": "ok. 1 godz. 50 min",
      "paphos-airport-to-protaras": "ok. 2 godziny",
    },
    durationShort: {
      "larnaca-airport-to-ayia-napa": "45 min",
      "larnaca-airport-to-protaras": "55 min",
      "paphos-airport-to-ayia-napa": "1 godz. 50 min",
      "paphos-airport-to-protaras": "2 godz.",
    },
  },
  fr: {
    airport: { larnaca: "aéroport de Larnaca", paphos: "aéroport de Paphos" },
    dest: { ayia: "Ayia Napa", protaras: "Protaras" },
    destTo: { ayia: "Ayia Napa", protaras: "Protaras" },
    areas: {
      ayia: ["Centre d'Ayia Napa", "Nissi Beach", "Makronissos", "Marina d'Ayia Napa", "Grecian Bay", "Konnos Bay", "Sandy Bay", "Villas et appartements dans tout Ayia Napa"],
      protaras: ["Centre de Protaras", "Fig Tree Bay", "Pernera", "Kapparis", "Paralimni", "Konnos", "Green Bay", "Hôtels et villas sur la côte de Protaras"],
    },
    duration: {
      "larnaca-airport-to-ayia-napa": "environ 45 minutes",
      "larnaca-airport-to-protaras": "environ 55 minutes",
      "paphos-airport-to-ayia-napa": "environ 1 h 50",
      "paphos-airport-to-protaras": "environ 2 heures",
    },
    durationShort: {
      "larnaca-airport-to-ayia-napa": "45 min",
      "larnaca-airport-to-protaras": "55 min",
      "paphos-airport-to-ayia-napa": "1 h 50",
      "paphos-airport-to-protaras": "2 h",
    },
  },
  he: {
    airport: { larnaca: "שדה התעופה לרנקה", paphos: "שדה התעופה פאפוס" },
    dest: { ayia: "איה נאפה", protaras: "פרוטארס" },
    destTo: { ayia: "איה נאפה", protaras: "פרוטארס" },
    areas: {
      ayia: ["מרכז איה נאפה", "חוף ניסי", "מקרוניסוס", "מרינה איה נאפה", "מפרץ גרסיאן", "מפרץ קונוס", "סנדי ביי", "וילות ודירות בכל איה נאפה"],
      protaras: ["מרכז פרוטארס", "מפרץ פיג טרי", "פרנרה", "קפאריס", "פרלימני", "קונוס", "גרין ביי", "מלונות ווילות לאורך חוף פרוטארס"],
    },
    duration: {
      "larnaca-airport-to-ayia-napa": "כ־45 דקות",
      "larnaca-airport-to-protaras": "כ־55 דקות",
      "paphos-airport-to-ayia-napa": "כשעה ו־50 דקות",
      "paphos-airport-to-protaras": "כשעתיים",
    },
    durationShort: {
      "larnaca-airport-to-ayia-napa": "45 דקות",
      "larnaca-airport-to-protaras": "55 דקות",
      "paphos-airport-to-ayia-napa": "1:50 שעות",
      "paphos-airport-to-protaras": "2 שעות",
    },
  },
  de: {
    airport: { larnaca: "Flughafen Larnaca", paphos: "Flughafen Paphos" },
    dest: { ayia: "Ayia Napa", protaras: "Protaras" },
    destTo: { ayia: "Ayia Napa", protaras: "Protaras" },
    areas: {
      ayia: ["Zentrum Ayia Napa", "Nissi Beach", "Makronissos", "Marina Ayia Napa", "Grecian Bay", "Konnos Bay", "Sandy Bay", "Villen und Apartments in ganz Ayia Napa"],
      protaras: ["Zentrum Protaras", "Fig Tree Bay", "Pernera", "Kapparis", "Paralimni", "Konnos", "Green Bay", "Hotels und Villen an der Küste von Protaras"],
    },
    duration: {
      "larnaca-airport-to-ayia-napa": "ca. 45 Minuten",
      "larnaca-airport-to-protaras": "ca. 55 Minuten",
      "paphos-airport-to-ayia-napa": "ca. 1 Std. 50 Min.",
      "paphos-airport-to-protaras": "ca. 2 Stunden",
    },
    durationShort: {
      "larnaca-airport-to-ayia-napa": "45 Min.",
      "larnaca-airport-to-protaras": "55 Min.",
      "paphos-airport-to-ayia-napa": "1 Std. 50 Min.",
      "paphos-airport-to-protaras": "2 Std.",
    },
  },
};

type Tpl = (f: Facts, n: Names) => LocalizedContent;

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const TEMPLATES: Record<LocalizedLang, { airport: Tpl; local: Tpl }> = {
  el: {
    airport: (f, n) => {
      const ap = n.airport[f.airport!];
      const dest = n.dest[f.dest];
      const destTo = n.destTo[f.dest];
      const dur = n.duration[f.slug];
      const durShort = n.durationShort[f.slug];
      const long = f.airport === "paphos";
      const destIn = f.dest === "ayia" ? "στην Αγία Νάπα" : "στον Πρωταρά";
      const destFrom = f.dest === "ayia" ? "από την Αγία Νάπα" : "από τον Πρωταρά";
      return {
        title: `Ταξί ${cap(ap)} → ${destTo} από €${f.taxi} | ${durShort}`,
        description: `Ιδιωτικό ταξί από το ${ap} προς ${destTo} από €${f.taxi} (μεγάλο ταξί €${f.big}), ${dur}. Παρακολούθηση πτήσης, παραλαβή στις αφίξεις, δωρεάν παιδικά καθίσματα. Κράτηση WhatsApp.`,
        h1: `${cap(ap)} → ${destTo}`,
        extra: `Ιδιωτικό ταξί από το ${ap} προς ${destTo}, όχι κοινό λεωφορείο. Ο οδηγός παρακολουθεί την πτήση, σας παραλαμβάνει στις αφίξεις και σας αφήνει σε οποιοδήποτε ξενοδοχείο, βίλα ή διεύθυνση ${destIn}.`,
        returnTitle: `${dest} → ${ap}`,
        returnBody: `Το ίδιο ιδιωτικό ταξί σας παραλαμβάνει ${destFrom} για την πτήση επιστροφής. Στείλτε την ώρα πτήσης στο WhatsApp για έγκαιρη παραλαβή.`,
        duration: dur,
        journeyTitle: `${cap(ap)} προς ${destTo}: η διαδρομή`,
        journey: [
          `Η διαδρομή από το ${ap} προς ${destTo} είναι περίπου ${f.distanceKm} χλμ. και διαρκεί ${dur} σε κανονική κίνηση${long ? ", μέσω αυτοκινητοδρόμου κατά μήκος της νότιας ακτής της Κύπρου" : ", μέσω αυτοκινητοδρόμου προς την ακτή της Αμμοχώστου"}. Είναι ιδιωτικό ταξί Mercedes μόνο για εσάς — χωρίς στάσεις σε άλλα ξενοδοχεία και χωρίς άλλους επιβάτες.`,
          `Ο οδηγός παρακολουθεί τον αριθμό πτήσης σας, οπότε μια καθυστέρηση δεν είναι πρόβλημα, και σας περιμένει στις αφίξεις με meet & greet. Σας βοηθά με τις αποσκευές και σας πηγαίνει απευθείας στο ξενοδοχείο, τη βίλα ή το διαμέρισμά σας ${destIn}. Παιδικά καθίσματα τοποθετούνται δωρεάν κατόπιν αιτήματος${long ? ", και σύντομη στάση στη διαδρομή μπορεί να κανονιστεί αν το ζητήσετε" : ""}.`,
          `Στείλτε μας στο WhatsApp το όνομα του ξενοδοχείου ή τη διεύθυνση και η ακριβής σταθερή τιμή επιβεβαιώνεται πριν ταξιδέψετε — ταξί από €${f.taxi}, μεγάλο ταξί από €${f.big}. Χωρίς προπληρωμή· πληρώνετε τον οδηγό με μετρητά ή κάρτα.`,
        ],
        areasTitle: `Περιοχές που εξυπηρετούμε: ${dest}`,
        areas: n.areas[f.dest],
        faqs: [
          { q: `Πόσο κοστίζει ταξί από το ${ap} προς ${destTo};`, a: `Το ιδιωτικό ταξί ξεκινά από €${f.taxi} και το μεγάλο ταξί από €${f.big} για διαδρομή περίπου ${f.distanceKm} χλμ. Η ακριβής σταθερή τιμή εξαρτάται από διεύθυνση, επιβάτες και αποσκευές και επιβεβαιώνεται στο WhatsApp πριν ταξιδέψετε. Χωρίς προπληρωμή.` },
          { q: `Πόσο διαρκεί η διαδρομή ${ap} – ${dest};`, a: `${cap(dur)} μέσω αυτοκινητοδρόμου, περίπου ${f.distanceKm} χλμ., ανάλογα με την κίνηση και το ακριβές ξενοδοχείο.` },
          { q: `Πού θα με περιμένει ο οδηγός στο ${ap};`, a: `Στις αφίξεις, με meet & greet. Παρακολουθούμε την πτήση σας, οπότε αν προσγειωθείτε νωρίτερα ή αργότερα η παραλαβή προσαρμόζεται αυτόματα.` },
          { q: `Τι γίνεται αν καθυστερήσει η πτήση μου;`, a: `Τίποτα δεν αλλάζει για εσάς: παρακολουθούμε την πτήση και σας παραλαμβάνουμε όταν προσγειωθείτε. Κρατήστε απλώς το τηλέφωνό σας ανοιχτό μετά την προσγείωση για επικοινωνία στο WhatsApp.` },
          { q: `Έχετε παιδικά καθίσματα και πώς πληρώνω;`, a: `Τα παιδικά καθίσματα είναι δωρεάν κατόπιν αιτήματος — πείτε μας τις ηλικίες των παιδιών στην κράτηση. Πληρώνετε τον οδηγό με μετρητά ή κάρτα στο τέλος της διαδρομής.` },
        ],
        serviceName: `Ιδιωτικό ταξί ${ap} → ${destTo}`,
        offerTaxiName: `${cap(ap)} → ${destTo} — Ταξί`,
        offerBigName: `${cap(ap)} → ${destTo} — Μεγάλο ταξί`,
        priceNote: "Τιμή εκκίνησης (από). Η ακριβής σταθερή τιμή επιβεβαιώνεται στο WhatsApp πριν το ταξίδι.",
        homeLabel: "Αρχική",
      };
    },
    local: (f, n) => {
      const dest = n.dest[f.dest];
      const other = f.dest === "ayia" ? "Πρωταρά" : "Αγία Νάπα";
      const destIn = f.dest === "ayia" ? "στην Αγία Νάπα" : "στον Πρωταρά";
      return {
        title: `Ταξί ${dest} — Αεροδρόμιο από €${f.larnacaTaxi} | 24/7`,
        description: `Αδειούχο ταξί ${destIn}, 24/7. Αεροδρόμιο Λάρνακας από €${f.larnacaTaxi}, Πάφου από €${f.paphosTaxi}. Στόλος Mercedes, δωρεάν παιδικά καθίσματα. Κράτηση WhatsApp.`,
        h1: `Ταξί ${dest}`,
        extra: `Ιδιωτικό ταξί με βάση ${destIn} — για αεροδρόμιο, ξενοδοχεία, μαρίνα, βραδινές εξόδους και διαδρομές σε όλη την Κύπρο. Κλείστε στο WhatsApp για Mercedes και οδηγό στην ώρα του.`,
        returnTitle: "",
        returnBody: "",
        duration: "24/7, με προκράτηση",
        journeyTitle: `Το αδειούχο ταξί σας ${destIn}`,
        journey: [
          `Η NapaPro Transfers είναι αδειούχος υπηρεσία ταξί Mercedes στην επαρχία Αμμοχώστου, με εξυπηρέτηση ${destIn} όλο το 24ωρο για προκρατημένες διαδρομές. Παραλαβές από αεροδρόμιο Λάρνακας (από €${f.larnacaTaxi}) και Πάφου (από €${f.paphosTaxi}), μεταφορές ξενοδοχείων, διαδρομές προς ${other} και οπουδήποτε στην Κύπρο.`,
          `Η κράτηση είναι απλή: στείλτε μας στο WhatsApp σημείο παραλαβής, προορισμό, ημερομηνία και ώρα, και η ακριβής σταθερή τιμή επιβεβαιώνεται στη συνομιλία πριν ταξιδέψετε. Χωρίς προπληρωμή, μετρητά ή κάρτα, και δωρεάν παιδικά καθίσματα κατόπιν αιτήματος.`,
          `Ψάξτε το επίσημο σήμα ταξί στην οροφή και τις κίτρινες πινακίδες — νόμιμο, ασφαλισμένο κυπριακό ταξί με οδηγό που γνωρίζει τα ξενοδοχεία και τις περιοχές με βίλες ${destIn}.`,
        ],
        areasTitle: `Δημοφιλείς παραλαβές: ${dest}`,
        areas: [...n.areas[f.dest].slice(0, 7), "Αεροδρόμια Λάρνακας & Πάφου"],
        faqs: [
          { q: `Πόσο κοστίζει ταξί ${dest} – αεροδρόμιο Λάρνακας;`, a: `Από €${f.larnacaTaxi} για ταξί, περίπου ${f.dest === "ayia" ? "45" : "55"} λεπτά. Η ακριβής σταθερή τιμή επιβεβαιώνεται στο WhatsApp στην κράτηση.` },
          { q: `Μπορώ να κλείσω ταξί ${dest} για απόψε ή νωρίς το πρωί;`, a: `Ναι, οι προκρατημένες μεταφορές λειτουργούν 24/7, και για πρώιμες πτήσεις. Στείλτε ώρα και σημείο παραλαβής στο WhatsApp και επιβεβαιώνουμε διαθεσιμότητα και τιμή.` },
          { q: `Κάνετε διαδρομές ${dest} – ${other};`, a: `Ναι, τακτικά — ξενοδοχεία και παραλίες περιλαμβάνονται. Στείλτε τις λεπτομέρειες στο WhatsApp για την ακριβή τιμή.` },
          { q: `Υπάρχουν παιδικά καθίσματα;`, a: `Ναι, δωρεάν κατόπιν αιτήματος. Πείτε μας τις ηλικίες των παιδιών στην κράτηση για τα σωστά καθίσματα.` },
          { q: `Πώς πληρώνω;`, a: `Με μετρητά ή κάρτα στον οδηγό. Χωρίς προπληρωμή και χωρίς πληρωμή σε αυτή τη σελίδα.` },
        ],
        serviceName: `Ταξί ${dest}`,
        offerTaxiName: `Ταξί ${dest}`,
        offerBigName: `Μεγάλο ταξί ${dest}`,
        priceNote: "Τιμή εκκίνησης (από). Η ακριβής σταθερή τιμή επιβεβαιώνεται στο WhatsApp πριν το ταξίδι.",
        homeLabel: "Αρχική",
      };
    },
  },
  pl: {
    airport: (f, n) => {
      const ap = n.airport[f.airport!];
      const dest = n.dest[f.dest];
      const dur = n.duration[f.slug];
      const durShort = n.durationShort[f.slug];
      const long = f.airport === "paphos";
      return {
        title: `Taxi z lotniska ${f.airport === "larnaca" ? "Larnaka" : "Pafos"} do ${dest} od €${f.taxi} | ${durShort}`,
        description: `Prywatna taksówka z lotniska ${f.airport === "larnaca" ? "Larnaka" : "Pafos"} do ${dest} od €${f.taxi} (duża taksówka €${f.big}), ${dur}. Monitoring lotu, odbiór przy przylocie, darmowe foteliki. Rezerwacja WhatsApp.`,
        h1: `${cap(ap)} → ${dest}`,
        extra: `Prywatna taksówka: ${ap} → ${dest}, nie wspólny bus. Kierowca śledzi lot, odbiera przy przylocie i zawozi pod dowolny hotel, willę lub adres w ${dest}.`,
        returnTitle: `${dest} → ${ap}`,
        returnBody: `Ta sama prywatna taksówka odbierze Cię z ${dest} na lot powrotny. Podaj godzinę lotu na WhatsApp, aby odbiór był na czas.`,
        duration: dur,
        journeyTitle: `${cap(ap)} do ${dest}: podróż`,
        journey: [
          `Trasa z lotniska ${f.airport === "larnaca" ? "Larnaka" : "Pafos"} do ${dest} to ok. ${f.distanceKm} km i zajmuje ${dur} przy normalnym ruchu${long ? ", autostradą wzdłuż południowego wybrzeża Cypru" : ", autostradą w stronę wybrzeża Famagusty"}. To prywatna taksówka Mercedes tylko dla Ciebie — bez przystanków przy innych hotelach i bez innych pasażerów.`,
          `Kierowca śledzi numer Twojego lotu, więc opóźnienie nie jest problemem, i czeka przy przylocie (meet & greet). Pomoże z bagażem i zawiezie prosto do hotelu, willi lub apartamentu w ${dest}. Foteliki dziecięce montujemy gratis na życzenie${long ? ", a krótki postój po drodze można ustalić przy rezerwacji" : ""}.`,
          `Napisz na WhatsApp nazwę hotelu lub adres, a dokładną stałą cenę potwierdzimy przed podróżą — taksówka od €${f.taxi}, duża taksówka od €${f.big}. Bez przedpłaty; płacisz kierowcy gotówką lub kartą.`,
        ],
        areasTitle: `Obsługiwane obszary: ${dest}`,
        areas: n.areas[f.dest],
        faqs: [
          { q: `Ile kosztuje taksówka z lotniska ${f.airport === "larnaca" ? "Larnaka" : "Pafos"} do ${dest}?`, a: `Prywatna taksówka od €${f.taxi}, duża taksówka od €${f.big} za trasę ok. ${f.distanceKm} km. Dokładna stała cena zależy od adresu, liczby pasażerów i bagażu i jest potwierdzana na WhatsApp przed podróżą. Bez przedpłaty.` },
          { q: `Ile trwa przejazd z lotniska do ${dest}?`, a: `${cap(dur)} autostradą, ok. ${f.distanceKm} km, zależnie od ruchu i dokładnego hotelu.` },
          { q: `Gdzie kierowca będzie czekał na lotnisku?`, a: `Przy przylocie, z odbiorem meet & greet. Śledzimy Twój lot, więc wcześniejsze lub późniejsze lądowanie automatycznie zmienia godzinę odbioru.` },
          { q: `Co jeśli mój lot się opóźni?`, a: `Nic się dla Ciebie nie zmienia: śledzimy lot i odbieramy po faktycznym lądowaniu. Po lądowaniu miej włączony telefon, aby kierowca mógł napisać na WhatsApp.` },
          { q: `Czy są foteliki dziecięce i jak płacę?`, a: `Foteliki są darmowe na życzenie — podaj wiek dzieci przy rezerwacji. Płacisz kierowcy gotówką lub kartą na koniec przejazdu.` },
        ],
        serviceName: `Prywatna taksówka ${ap} → ${dest}`,
        offerTaxiName: `${cap(ap)} → ${dest} — Taksówka`,
        offerBigName: `${cap(ap)} → ${dest} — Duża taksówka`,
        priceNote: "Cena początkowa (od). Dokładną stałą cenę potwierdzamy na WhatsApp przed podróżą.",
        homeLabel: "Start",
      };
    },
    local: (f, n) => {
      const dest = n.dest[f.dest];
      const other = f.dest === "ayia" ? "Protaras" : "Ayia Napa";
      return {
        title: `Taxi ${dest} — Lotnisko od €${f.larnacaTaxi} | 24/7`,
        description: `Licencjonowana taksówka w ${dest}, 24/7. Lotnisko Larnaka od €${f.larnacaTaxi}, Pafos od €${f.paphosTaxi}. Flota Mercedes, darmowe foteliki. Rezerwacja WhatsApp.`,
        h1: `Taxi ${dest}`,
        extra: `Prywatna taksówka z bazą w regionie ${dest} — lotnisko, hotele, marina, wieczorne wyjścia i trasy po całym Cyprze. Zarezerwuj na WhatsApp Mercedesa z kierowcą na czas.`,
        returnTitle: "",
        returnBody: "",
        duration: "24/7, rezerwacja z wyprzedzeniem",
        journeyTitle: `Twoja licencjonowana taksówka w ${dest}`,
        journey: [
          `NapaPro Transfers to licencjonowana taksówka Mercedes w regionie Famagusta, obsługująca ${dest} przez całą dobę w ramach rezerwacji z wyprzedzeniem. Odbiory z lotniska Larnaka (od €${f.larnacaTaxi}) i Pafos (od €${f.paphosTaxi}), transfery hotelowe, trasy do ${other} i wszędzie na Cyprze.`,
          `Rezerwacja jest prosta: napisz na WhatsApp miejsce odbioru, cel, datę i godzinę, a dokładną stałą cenę potwierdzimy na czacie przed podróżą. Bez przedpłaty, gotówka lub karta, darmowe foteliki na życzenie.`,
          `Szukaj oficjalnego znaku taxi na dachu i żółtych tablic — legalna, ubezpieczona cypryjska taksówka z kierowcą znającym hotele i wille w ${dest}.`,
        ],
        areasTitle: `Popularne odbiory: ${dest}`,
        areas: [...n.areas[f.dest].slice(0, 7), "Lotniska Larnaka i Pafos"],
        faqs: [
          { q: `Ile kosztuje taksówka ${dest} – lotnisko Larnaka?`, a: `Od €${f.larnacaTaxi} za taksówkę, ok. ${f.dest === "ayia" ? "45" : "55"} minut. Dokładną stałą cenę potwierdzamy na WhatsApp przy rezerwacji.` },
          { q: `Czy mogę zamówić taksówkę w ${dest} na dziś wieczór lub wcześnie rano?`, a: `Tak, transfery z rezerwacją działają 24/7, także na wczesne loty. Napisz godzinę i miejsce odbioru na WhatsApp, potwierdzimy dostępność i cenę.` },
          { q: `Czy jeździcie ${dest} – ${other}?`, a: `Tak, regularnie — hotele i plaże włącznie. Wyślij szczegóły na WhatsApp po dokładną cenę.` },
          { q: `Czy są foteliki dziecięce?`, a: `Tak, darmowe na życzenie. Podaj wiek dzieci przy rezerwacji, aby dobrać właściwe foteliki.` },
          { q: `Jak płacę?`, a: `Gotówką lub kartą kierowcy. Bez przedpłaty i bez płatności na tej stronie.` },
        ],
        serviceName: `Taxi ${dest}`,
        offerTaxiName: `Taxi ${dest}`,
        offerBigName: `Duża taksówka ${dest}`,
        priceNote: "Cena początkowa (od). Dokładną stałą cenę potwierdzamy na WhatsApp przed podróżą.",
        homeLabel: "Start",
      };
    },
  },
  fr: {
    airport: (f, n) => {
      const ap = n.airport[f.airport!];
      const dest = n.dest[f.dest];
      const dur = n.duration[f.slug];
      const durShort = n.durationShort[f.slug];
      const long = f.airport === "paphos";
      return {
        title: `Taxi ${ap} → ${dest} dès €${f.taxi} | ${durShort}`,
        description: `Taxi privé de l'${ap} à ${dest} dès €${f.taxi} (grand taxi €${f.big}), ${dur}. Suivi de vol, accueil aux arrivées, sièges enfants gratuits. Réservation WhatsApp.`,
        h1: `${cap(ap)} → ${dest}`,
        extra: `Taxi privé de l'${ap} à ${dest}, pas une navette partagée. Le chauffeur suit votre vol, vous attend aux arrivées et vous dépose à tout hôtel, villa ou adresse à ${dest}.`,
        returnTitle: `${dest} → ${ap}`,
        returnBody: `Le même taxi privé vient vous chercher à ${dest} pour votre vol retour. Envoyez l'heure de vol sur WhatsApp pour une prise en charge à l'heure.`,
        duration: dur,
        journeyTitle: `${cap(ap)} à ${dest} : le trajet`,
        journey: [
          `Le trajet de l'${ap} à ${dest} fait environ ${f.distanceKm} km et prend ${dur} en circulation normale${long ? ", par l'autoroute le long de la côte sud de Chypre" : ", par l'autoroute vers la côte de Famagouste"}. C'est un taxi Mercedes privé rien que pour vous — sans arrêts à d'autres hôtels et sans autres passagers.`,
          `Le chauffeur suit votre numéro de vol, donc un retard n'est pas un problème, et vous attend aux arrivées avec accueil personnalisé. Il aide avec les bagages et vous conduit directement à votre hôtel, villa ou appartement à ${dest}. Sièges enfants installés gratuitement sur demande${long ? ", et une courte pause en route peut être organisée si vous le demandez" : ""}.`,
          `Envoyez-nous sur WhatsApp le nom de l'hôtel ou l'adresse et le prix fixe exact est confirmé avant le voyage — taxi dès €${f.taxi}, grand taxi dès €${f.big}. Sans prépaiement ; vous payez le chauffeur en espèces ou par carte.`,
        ],
        areasTitle: `Zones desservies : ${dest}`,
        areas: n.areas[f.dest],
        faqs: [
          { q: `Combien coûte un taxi de l'${ap} à ${dest} ?`, a: `Un taxi privé dès €${f.taxi} et un grand taxi dès €${f.big} pour environ ${f.distanceKm} km. Le prix fixe exact dépend de l'adresse, des passagers et des bagages, confirmé sur WhatsApp avant le voyage. Sans prépaiement.` },
          { q: `Combien de temps dure le trajet ${ap} – ${dest} ?`, a: `${cap(dur)} par l'autoroute, environ ${f.distanceKm} km, selon la circulation et votre hôtel exact.` },
          { q: `Où le chauffeur m'attendra-t-il à l'aéroport ?`, a: `Aux arrivées, avec accueil personnalisé. Nous suivons votre vol, donc une arrivée tôt ou tardive ajuste automatiquement la prise en charge.` },
          { q: `Et si mon vol est retardé ?`, a: `Rien ne change pour vous : nous suivons le vol et vous récupérons à l'atterrissage réel. Gardez simplement votre téléphone allumé après l'atterrissage pour le WhatsApp du chauffeur.` },
          { q: `Avez-vous des sièges enfants et comment payer ?`, a: `Les sièges enfants sont gratuits sur demande — indiquez l'âge des enfants à la réservation. Vous payez le chauffeur en espèces ou par carte à la fin du trajet.` },
        ],
        serviceName: `Taxi privé ${ap} → ${dest}`,
        offerTaxiName: `${cap(ap)} → ${dest} — Taxi`,
        offerBigName: `${cap(ap)} → ${dest} — Grand taxi`,
        priceNote: "Prix de départ (dès). Le prix fixe exact est confirmé sur WhatsApp avant le trajet.",
        homeLabel: "Accueil",
      };
    },
    local: (f, n) => {
      const dest = n.dest[f.dest];
      const other = f.dest === "ayia" ? "Protaras" : "Ayia Napa";
      return {
        title: `Taxi ${dest} — Aéroport dès €${f.larnacaTaxi} | 24/7`,
        description: `Taxi licencié à ${dest}, 24/7. Aéroport de Larnaca dès €${f.larnacaTaxi}, Paphos dès €${f.paphosTaxi}. Flotte Mercedes, sièges enfants gratuits. Réservation WhatsApp.`,
        h1: `Taxi ${dest}`,
        extra: `Taxi privé basé dans la région de ${dest} — aéroport, hôtels, marina, soirées et trajets dans tout Chypre. Réservez sur WhatsApp une Mercedes avec chauffeur à l'heure.`,
        returnTitle: "",
        returnBody: "",
        duration: "24/7, sur réservation",
        journeyTitle: `Votre taxi licencié à ${dest}`,
        journey: [
          `NapaPro Transfers est un service de taxi Mercedes licencié dans la région de Famagouste, desservant ${dest} 24h/24 sur réservation. Prises en charge à l'aéroport de Larnaca (dès €${f.larnacaTaxi}) et de Paphos (dès €${f.paphosTaxi}), transferts d'hôtels, trajets vers ${other} et partout à Chypre.`,
          `La réservation est simple : écrivez-nous sur WhatsApp le lieu de prise en charge, la destination, la date et l'heure, et le prix fixe exact est confirmé dans la conversation avant le voyage. Sans prépaiement, espèces ou carte, sièges enfants gratuits sur demande.`,
          `Cherchez le panneau taxi officiel sur le toit et les plaques jaunes — un taxi chypriote légal et assuré, avec un chauffeur qui connaît les hôtels et villas de ${dest}.`,
        ],
        areasTitle: `Prises en charge populaires : ${dest}`,
        areas: [...n.areas[f.dest].slice(0, 7), "Aéroports de Larnaca et Paphos"],
        faqs: [
          { q: `Combien coûte un taxi ${dest} – aéroport de Larnaca ?`, a: `Dès €${f.larnacaTaxi} pour un taxi, environ ${f.dest === "ayia" ? "45" : "55"} minutes. Le prix fixe exact est confirmé sur WhatsApp à la réservation.` },
          { q: `Puis-je réserver un taxi à ${dest} pour ce soir ou tôt le matin ?`, a: `Oui, les transferts sur réservation fonctionnent 24/7, y compris pour les vols tôt. Envoyez l'heure et le lieu sur WhatsApp, nous confirmons disponibilité et prix.` },
          { q: `Faites-vous les trajets ${dest} – ${other} ?`, a: `Oui, régulièrement — hôtels et plages inclus. Envoyez les détails sur WhatsApp pour le prix exact.` },
          { q: `Les sièges enfants sont-ils disponibles ?`, a: `Oui, gratuits sur demande. Indiquez l'âge des enfants à la réservation pour les bons sièges.` },
          { q: `Comment payer ?`, a: `En espèces ou par carte au chauffeur. Sans prépaiement et sans paiement sur ce site.` },
        ],
        serviceName: `Taxi ${dest}`,
        offerTaxiName: `Taxi ${dest}`,
        offerBigName: `Grand taxi ${dest}`,
        priceNote: "Prix de départ (dès). Le prix fixe exact est confirmé sur WhatsApp avant le trajet.",
        homeLabel: "Accueil",
      };
    },
  },
  he: {
    airport: (f, n) => {
      const ap = n.airport[f.airport!];
      const dest = n.dest[f.dest];
      const dur = n.duration[f.slug];
      const durShort = n.durationShort[f.slug];
      const long = f.airport === "paphos";
      return {
        title: `מונית מ${ap} ל${dest} החל מ־€${f.taxi} | ${durShort}`,
        description: `מונית פרטית מ${ap} ל${dest} החל מ־€${f.taxi} (מונית גדולה €${f.big}), ${dur}. מעקב טיסה, מפגש בהגעה, מושבי בטיחות חינם. הזמנה ב-WhatsApp.`,
        h1: `${ap} ← ${dest}`,
        extra: `מונית פרטית מ${ap} ל${dest}, לא שאטל משותף. הנהג עוקב אחרי הטיסה, פוגש אתכם בהגעה ומסיע לכל מלון, וילה או כתובת ב${dest}.`,
        returnTitle: `${dest} ← ${ap}`,
        returnBody: `אותה מונית פרטית תאסוף אתכם מ${dest} לטיסת החזור. שלחו את שעת הטיסה ב-WhatsApp כדי שהאיסוף יהיה בזמן.`,
        duration: dur,
        journeyTitle: `מ${ap} ל${dest}: הנסיעה`,
        journey: [
          `הנסיעה מ${ap} ל${dest} היא כ־${f.distanceKm} ק"מ ונמשכת ${dur} בתנועה רגילה${long ? ", בכביש מהיר לאורך החוף הדרומי של קפריסין" : ", בכביש מהיר לכיוון חוף פמגוסטה"}. זו מונית מרצדס פרטית רק בשבילכם — בלי עצירות במלונות אחרים ובלי נוסעים נוספים.`,
          `הנהג עוקב אחרי מספר הטיסה שלכם, כך שעיכוב אינו בעיה, ומחכה בהגעה עם מפגש אישי. הוא עוזר עם המזוודות ומסיע ישירות למלון, לווילה או לדירה שלכם ב${dest}. מושבי בטיחות מותקנים חינם לפי בקשה${long ? ", ועצירה קצרה בדרך אפשר לתאם אם תבקשו" : ""}.`,
          `שלחו לנו ב-WhatsApp את שם המלון או הכתובת, והמחיר הקבוע המדויק יאושר לפני הנסיעה — מונית החל מ־€${f.taxi}, מונית גדולה החל מ־€${f.big}. ללא תשלום מראש; משלמים לנהג במזומן או בכרטיס.`,
        ],
        areasTitle: `אזורים שאנו משרתים: ${dest}`,
        areas: n.areas[f.dest],
        faqs: [
          { q: `כמה עולה מונית מ${ap} ל${dest}?`, a: `מונית פרטית החל מ־€${f.taxi} ומונית גדולה החל מ־€${f.big} לנסיעה של כ־${f.distanceKm} ק"מ. המחיר הקבוע המדויק תלוי בכתובת, בנוסעים ובמזוודות ומאושר ב-WhatsApp לפני הנסיעה. ללא תשלום מראש.` },
          { q: `כמה זמן הנסיעה מ${ap} ל${dest}?`, a: `${dur} בכביש מהיר, כ־${f.distanceKm} ק"מ, תלוי בתנועה ובמלון המדויק.` },
          { q: `איפה הנהג יחכה לי בשדה התעופה?`, a: `בהגעה, עם מפגש אישי. אנו עוקבים אחרי הטיסה שלכם, כך שנחיתה מוקדמת או מאוחרת משנה את האיסוף אוטומטית.` },
          { q: `מה קורה אם הטיסה שלי מתעכבת?`, a: `שום דבר לא משתנה בשבילכם: אנו עוקבים אחרי הטיסה ואוספים אתכם בנחיתה בפועל. רק השאירו את הטלפון דלוק אחרי הנחיתה להודעת WhatsApp מהנהג.` },
          { q: `יש מושבי בטיחות ואיך משלמים?`, a: `מושבי בטיחות חינם לפי בקשה — ציינו את גיל הילדים בהזמנה. משלמים לנהג במזומן או בכרטיס בסוף הנסיעה.` },
        ],
        serviceName: `מונית פרטית ${ap} ← ${dest}`,
        offerTaxiName: `${ap} ← ${dest} — מונית`,
        offerBigName: `${ap} ← ${dest} — מונית גדולה`,
        priceNote: "מחיר התחלתי (החל מ־). המחיר הקבוע המדויק מאושר ב-WhatsApp לפני הנסיעה.",
        homeLabel: "דף הבית",
      };
    },
    local: (f, n) => {
      const dest = n.dest[f.dest];
      const other = f.dest === "ayia" ? "פרוטארס" : "איה נאפה";
      return {
        title: `מונית ${dest} — שדה תעופה החל מ־€${f.larnacaTaxi} | 24/7`,
        description: `מונית מורשית ב${dest}, 24/7. שדה התעופה לרנקה החל מ־€${f.larnacaTaxi}, פאפוס החל מ־€${f.paphosTaxi}. צי מרצדס, מושבי בטיחות חינם. הזמנה ב-WhatsApp.`,
        h1: `מונית ${dest}`,
        extra: `מונית פרטית עם בסיס באזור ${dest} — שדה תעופה, מלונות, מרינה, בילויים ונסיעות בכל קפריסין. הזמינו ב-WhatsApp מרצדס עם נהג בזמן.`,
        returnTitle: "",
        returnBody: "",
        duration: "24/7, בהזמנה מראש",
        journeyTitle: `המונית המורשית שלכם ב${dest}`,
        journey: [
          `NapaPro Transfers היא שירות מוניות מרצדס מורשה במחוז פמגוסטה, המשרת את ${dest} מסביב לשעון בהזמנה מראש. איסופים משדה התעופה לרנקה (החל מ־€${f.larnacaTaxi}) ומפאפוס (החל מ־€${f.paphosTaxi}), הסעות מלונות, נסיעות ל${other} ולכל מקום בקפריסין.`,
          `ההזמנה פשוטה: שלחו לנו ב-WhatsApp נקודת איסוף, יעד, תאריך ושעה, והמחיר הקבוע המדויק יאושר בצ'אט לפני הנסיעה. ללא תשלום מראש, מזומן או כרטיס, ומושבי בטיחות חינם לפי בקשה.`,
          `חפשו את שלט המונית הרשמי על הגג ואת הלוחיות הצהובות — מונית קפריסאית חוקית ומבוטחת עם נהג שמכיר את המלונות והווילות ב${dest}.`,
        ],
        areasTitle: `איסופים פופולריים: ${dest}`,
        areas: [...n.areas[f.dest].slice(0, 7), "שדות התעופה לרנקה ופאפוס"],
        faqs: [
          { q: `כמה עולה מונית ${dest} – שדה התעופה לרנקה?`, a: `החל מ־€${f.larnacaTaxi} למונית, כ־${f.dest === "ayia" ? "45" : "55"} דקות. המחיר הקבוע המדויק מאושר ב-WhatsApp בהזמנה.` },
          { q: `אפשר להזמין מונית ב${dest} להערב או לבוקר מוקדם?`, a: `כן, הסעות בהזמנה מראש פועלות 24/7, גם לטיסות מוקדמות. שלחו שעה ונקודת איסוף ב-WhatsApp ונאשר זמינות ומחיר.` },
          { q: `אתם נוסעים ${dest} – ${other}?`, a: `כן, באופן קבוע — כולל מלונות וחופים. שלחו פרטים ב-WhatsApp למחיר מדויק.` },
          { q: `יש מושבי בטיחות?`, a: `כן, חינם לפי בקשה. ציינו את גיל הילדים בהזמנה למושבים המתאימים.` },
          { q: `איך משלמים?`, a: `במזומן או בכרטיס לנהג. ללא תשלום מראש וללא תשלום באתר הזה.` },
        ],
        serviceName: `מונית ${dest}`,
        offerTaxiName: `מונית ${dest}`,
        offerBigName: `מונית גדולה ${dest}`,
        priceNote: "מחיר התחלתי (החל מ־). המחיר הקבוע המדויק מאושר ב-WhatsApp לפני הנסיעה.",
        homeLabel: "דף הבית",
      };
    },
  },
  de: {
    airport: (f, n) => {
      const ap = n.airport[f.airport!];
      const dest = n.dest[f.dest];
      const dur = n.duration[f.slug];
      const durShort = n.durationShort[f.slug];
      const long = f.airport === "paphos";
      return {
        title: `Taxi ${ap} → ${dest} ab €${f.taxi} | ${durShort}`,
        description: `Privates Taxi vom ${ap} nach ${dest} ab €${f.taxi} (großes Taxi €${f.big}), ${dur}. Flugüberwachung, Abholung bei Ankunft, kostenlose Kindersitze. Buchung per WhatsApp.`,
        h1: `${ap} → ${dest}`,
        extra: `Privates Taxi vom ${ap} nach ${dest}, kein Sammelshuttle. Der Fahrer verfolgt Ihren Flug, holt Sie bei der Ankunft ab und bringt Sie zu jedem Hotel, jeder Villa oder Adresse in ${dest}.`,
        returnTitle: `${dest} → ${ap}`,
        returnBody: `Dasselbe private Taxi holt Sie in ${dest} für Ihren Rückflug ab. Senden Sie Ihre Flugzeit per WhatsApp, damit die Abholung pünktlich ist.`,
        duration: dur,
        journeyTitle: `${ap} nach ${dest}: die Fahrt`,
        journey: [
          `Die Strecke vom ${ap} nach ${dest} ist ca. ${f.distanceKm} km lang und dauert bei normalem Verkehr ${dur}${long ? ", über die Autobahn entlang der Südküste Zyperns" : ", über die Autobahn zur Küste von Famagusta"}. Es ist ein privates Mercedes-Taxi nur für Sie — ohne Stopps an anderen Hotels und ohne andere Fahrgäste.`,
          `Der Fahrer verfolgt Ihre Flugnummer, sodass eine Verspätung kein Problem ist, und wartet bei der Ankunft mit Meet & Greet. Er hilft mit dem Gepäck und fährt Sie direkt zu Ihrem Hotel, Ihrer Villa oder Ihrem Apartment in ${dest}. Kindersitze werden auf Anfrage kostenlos eingebaut${long ? ", und ein kurzer Stopp unterwegs kann auf Wunsch eingeplant werden" : ""}.`,
          `Schreiben Sie uns per WhatsApp Hotelname oder Adresse, und der genaue Festpreis wird vor der Fahrt bestätigt — Taxi ab €${f.taxi}, großes Taxi ab €${f.big}. Keine Vorauszahlung; Sie zahlen dem Fahrer bar oder mit Karte.`,
        ],
        areasTitle: `Gebiete, die wir bedienen: ${dest}`,
        areas: n.areas[f.dest],
        faqs: [
          { q: `Was kostet ein Taxi vom ${ap} nach ${dest}?`, a: `Ein privates Taxi ab €${f.taxi} und ein großes Taxi ab €${f.big} für ca. ${f.distanceKm} km. Der genaue Festpreis hängt von Adresse, Fahrgästen und Gepäck ab und wird vor der Fahrt per WhatsApp bestätigt. Keine Vorauszahlung.` },
          { q: `Wie lange dauert die Fahrt ${ap} – ${dest}?`, a: `${cap(dur)} über die Autobahn, ca. ${f.distanceKm} km, je nach Verkehr und genauem Hotel.` },
          { q: `Wo wartet der Fahrer am Flughafen auf mich?`, a: `Bei der Ankunft, mit Meet & Greet. Wir verfolgen Ihren Flug, sodass eine frühe oder späte Landung die Abholung automatisch anpasst.` },
          { q: `Was passiert, wenn mein Flug verspätet ist?`, a: `Für Sie ändert sich nichts: Wir verfolgen den Flug und holen Sie bei der tatsächlichen Landung ab. Lassen Sie nur Ihr Handy nach der Landung für die WhatsApp-Nachricht des Fahrers an.` },
          { q: `Gibt es Kindersitze und wie bezahle ich?`, a: `Kindersitze sind auf Anfrage kostenlos — nennen Sie bei der Buchung das Alter der Kinder. Sie zahlen dem Fahrer am Ende der Fahrt bar oder mit Karte.` },
        ],
        serviceName: `Privates Taxi ${ap} → ${dest}`,
        offerTaxiName: `${ap} → ${dest} — Taxi`,
        offerBigName: `${ap} → ${dest} — Großes Taxi`,
        priceNote: "Startpreis (ab). Der genaue Festpreis wird vor der Fahrt per WhatsApp bestätigt.",
        homeLabel: "Start",
      };
    },
    local: (f, n) => {
      const dest = n.dest[f.dest];
      const other = f.dest === "ayia" ? "Protaras" : "Ayia Napa";
      return {
        title: `Taxi ${dest} — Flughafen ab €${f.larnacaTaxi} | 24/7`,
        description: `Lizenziertes Taxi in ${dest}, 24/7. Flughafen Larnaca ab €${f.larnacaTaxi}, Paphos ab €${f.paphosTaxi}. Mercedes-Flotte, kostenlose Kindersitze. Buchung per WhatsApp.`,
        h1: `Taxi ${dest}`,
        extra: `Privates Taxi mit Basis in der Region ${dest} — Flughafen, Hotels, Marina, Abende und Fahrten in ganz Zypern. Buchen Sie per WhatsApp einen Mercedes mit pünktlichem Fahrer.`,
        returnTitle: "",
        returnBody: "",
        duration: "24/7, vorgebucht",
        journeyTitle: `Ihr lizenziertes Taxi in ${dest}`,
        journey: [
          `NapaPro Transfers ist ein lizenzierter Mercedes-Taxiservice in der Region Famagusta und bedient ${dest} rund um die Uhr für vorgebuchte Fahrten. Abholungen vom Flughafen Larnaca (ab €${f.larnacaTaxi}) und Paphos (ab €${f.paphosTaxi}), Hoteltransfers, Fahrten nach ${other} und überallhin auf Zypern.`,
          `Die Buchung ist einfach: Schreiben Sie uns per WhatsApp Abholort, Ziel, Datum und Uhrzeit, und der genaue Festpreis wird vor der Fahrt im Chat bestätigt. Keine Vorauszahlung, bar oder Karte, kostenlose Kindersitze auf Anfrage.`,
          `Achten Sie auf das offizielle Taxi-Schild auf dem Dach und die gelben Kennzeichen — ein legales, versichertes zypriotisches Taxi mit einem Fahrer, der die Hotels und Villen in ${dest} kennt.`,
        ],
        areasTitle: `Beliebte Abholungen: ${dest}`,
        areas: [...n.areas[f.dest].slice(0, 7), "Flughäfen Larnaca & Paphos"],
        faqs: [
          { q: `Was kostet ein Taxi ${dest} – Flughafen Larnaca?`, a: `Ab €${f.larnacaTaxi} für ein Taxi, ca. ${f.dest === "ayia" ? "45" : "55"} Minuten. Der genaue Festpreis wird bei der Buchung per WhatsApp bestätigt.` },
          { q: `Kann ich in ${dest} ein Taxi für heute Abend oder früh morgens buchen?`, a: `Ja, vorgebuchte Transfers laufen 24/7, auch für frühe Flüge. Senden Sie Uhrzeit und Abholort per WhatsApp, wir bestätigen Verfügbarkeit und Preis.` },
          { q: `Fahren Sie ${dest} – ${other}?`, a: `Ja, regelmäßig — Hotels und Strände inklusive. Senden Sie die Details per WhatsApp für den genauen Preis.` },
          { q: `Gibt es Kindersitze?`, a: `Ja, kostenlos auf Anfrage. Nennen Sie bei der Buchung das Alter der Kinder für die passenden Sitze.` },
          { q: `Wie bezahle ich?`, a: `Bar oder mit Karte an den Fahrer. Keine Vorauszahlung und keine Zahlung auf dieser Website.` },
        ],
        serviceName: `Taxi ${dest}`,
        offerTaxiName: `Taxi ${dest}`,
        offerBigName: `Großes Taxi ${dest}`,
        priceNote: "Startpreis (ab). Der genaue Festpreis wird vor der Fahrt per WhatsApp bestätigt.",
        homeLabel: "Start",
      };
    },
  },
};

export function localizedContent(lang: LocalizedLang, slug: string): LocalizedContent {
  const f = FACTS[slug];
  if (!f) throw new Error(`Unknown slug: ${slug}`);
  const tpl = TEMPLATES[lang];
  return f.airport ? tpl.airport(f, NAMES[lang]) : tpl.local(f, NAMES[lang]);
}

export function isKnownSlug(slug: string): boolean {
  return allPages.some((p) => p.slug === slug);
}

export type { TransferPage };
