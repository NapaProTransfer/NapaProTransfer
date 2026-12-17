export type TransferPage = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  from: string;
  to: string;
  distance: string;
  extra: string;
  extraEl: string;
  returnTitle: string;
  returnBody: string;
  /** Starting prices in EUR. Taxi / Big taxi only — V-Class is quoted separately. */
  prices?: { taxi: number; bigTaxi: number };
};

export type PriceLang = "en" | "el" | "pl" | "fr" | "he" | "de";

export const priceCopy: Record<
  PriceLang,
  { title: string; route: string; taxi: string; bigTaxi: string; from: string; note: string; prices: string }
> = {
  en: {
    title: "Airport transfer prices",
    route: "Route",
    taxi: "Taxi",
    bigTaxi: "Big taxi",
    from: "from",
    note: "Exact fixed price confirmed on WhatsApp before you travel. No payment is taken on this website.",
    prices: "Prices",
  },
  el: {
    title: "Τιμές μεταφοράς από αεροδρόμιο",
    route: "Διαδρομή",
    taxi: "Ταξί",
    bigTaxi: "Μεγάλο ταξί",
    from: "από",
    note: "Η ακριβής σταθερή τιμή επιβεβαιώνεται στο WhatsApp πριν το ταξίδι. Δεν γίνεται πληρωμή σε αυτή τη σελίδα.",
    prices: "Τιμές",
  },
  pl: {
    title: "Ceny transferów lotniskowych",
    route: "Trasa",
    taxi: "Taksówka",
    bigTaxi: "Duża taksówka",
    from: "od",
    note: "Dokładną stałą cenę potwierdzamy na WhatsApp przed podróżą. Na tej stronie nie pobieramy płatności.",
    prices: "Ceny",
  },
  fr: {
    title: "Prix des transferts aéroport",
    route: "Trajet",
    taxi: "Taxi",
    bigTaxi: "Grand taxi",
    from: "dès",
    note: "Le prix fixe exact est confirmé sur WhatsApp avant le trajet. Aucun paiement n'est pris sur ce site.",
    prices: "Prix",
  },
  he: {
    title: "מחירי הסעות משדה התעופה",
    route: "מסלול",
    taxi: "מונית",
    bigTaxi: "מונית גדולה",
    from: "החל מ־",
    note: "המחיר הקבוע המדויק מאושר ב-WhatsApp לפני הנסיעה. אין תשלום באתר הזה.",
    prices: "מחירים",
  },
  de: {
    title: "Preise für Flughafentransfers",
    route: "Strecke",
    taxi: "Taxi",
    bigTaxi: "Großes Taxi",
    from: "ab",
    note: "Der genaue Festpreis wird vor der Fahrt per WhatsApp bestätigt. Auf dieser Seite wird nicht bezahlt.",
    prices: "Preise",
  },
};

export const transferPages: TransferPage[] = [
  {
    slug: "larnaca-airport-to-ayia-napa",
    title: "Larnaca Airport to Ayia Napa Taxi | Private Transfer",
    description:
      "Private taxi from Larnaca Airport (LCA) to Ayia Napa from €65, big taxi from €80. Mercedes fleet, flight monitoring and meet and greet. Exact price confirmed on WhatsApp +357 99 963259.",
    h1: "Larnaca Airport to Ayia Napa",
    from: "Larnaca Airport (LCA)",
    to: "Ayia Napa",
    distance: "60 km",
    prices: { taxi: 65, bigTaxi: 80 },
    extra:
      "Private taxi from Larnaca Airport to Ayia Napa, not a shared shuttle. The driver tracks the flight and meets you at arrivals, then drops you at any hotel, villa or address in Ayia Napa.",
    extraEl:
      "Ιδιωτικό ταξί από το αεροδρόμιο Λάρνακας προς Αγία Νάπα, όχι κοινό λεωφορείο. Ο οδηγός παρακολουθεί την πτήση και σας παραλαμβάνει στις αφίξεις.",
    returnTitle: "Ayia Napa to Larnaca Airport",
    returnBody:
      "The same private taxi collects you from Ayia Napa for your flight back to Larnaca Airport. Send the flight time on WhatsApp.",
  },
  {
    slug: "larnaca-airport-to-protaras",
    title: "Larnaca Airport to Protaras Taxi | Private Transfer",
    description:
      "Private taxi from Larnaca Airport (LCA) to Protaras from €75, big taxi from €90. Mercedes fleet, flight monitoring and meet and greet. Exact price confirmed on WhatsApp +357 99 963259.",
    h1: "Larnaca Airport to Protaras",
    from: "Larnaca Airport (LCA)",
    to: "Protaras",
    distance: "75 km",
    prices: { taxi: 75, bigTaxi: 90 },
    extra:
      "Private taxi from Larnaca Airport to Protaras, including Fig Tree Bay and the hotels along the coast. One car for your group, with flight monitoring and meet and greet.",
    extraEl:
      "Ιδιωτικό ταξί από το αεροδρόμιο Λάρνακας προς Πρωταρά, σε ξενοδοχείο ή διεύθυνση. Ένα αυτοκίνητο για την παρέα σας, με παρακολούθηση πτήσης.",
    returnTitle: "Protaras to Larnaca Airport",
    returnBody:
      "Going home? Book the return from Protaras to Larnaca Airport the same way and send your flight time on WhatsApp.",
  },
  {
    slug: "paphos-airport-to-ayia-napa",
    title: "Paphos Airport to Ayia Napa Taxi | Private Transfer",
    description:
      "Private taxi from Paphos Airport (PFO) to Ayia Napa from €180, big taxi from €240. Mercedes fleet, flight monitoring and meet and greet. Exact price confirmed on WhatsApp +357 99 963259.",
    h1: "Paphos Airport to Ayia Napa",
    from: "Paphos Airport (PFO)",
    to: "Ayia Napa",
    distance: "165 km",
    prices: { taxi: 180, bigTaxi: 240 },
    extra:
      "Private long-distance taxi from Paphos Airport to Ayia Napa. You stay in one car for the whole journey, with space for luggage and child seats on request.",
    extraEl:
      "Ιδιωτικό ταξί μεγάλης απόστασης από το αεροδρόμιο Πάφου προς Αγία Νάπα. Ένα αυτοκίνητο για όλη τη διαδρομή, με χώρο για αποσκευές.",
    returnTitle: "Ayia Napa to Paphos Airport",
    returnBody:
      "The return from Ayia Napa to Paphos Airport is booked the same way. Send the flight time so the pickup is on time.",
  },
  {
    slug: "paphos-airport-to-protaras",
    title: "Paphos Airport to Protaras Taxi | Private Transfer",
    description:
      "Private taxi from Paphos Airport (PFO) to Protaras from €200, big taxi from €260. Mercedes fleet, flight monitoring and meet and greet. Exact price confirmed on WhatsApp +357 99 963259.",
    h1: "Paphos Airport to Protaras",
    from: "Paphos Airport (PFO)",
    to: "Protaras",
    distance: "175 km",
    prices: { taxi: 200, bigTaxi: 260 },
    extra:
      "Private long-distance taxi from Paphos Airport to Protaras. Direct to your hotel or address, without a shared coach or extra stops.",
    extraEl:
      "Ιδιωτικό ταξί μεγάλης απόστασης από το αεροδρόμιο Πάφου προς Πρωταρά. Απευθείας στο ξενοδοχείο ή στη διεύθυνσή σας.",
    returnTitle: "Protaras to Paphos Airport",
    returnBody: "Book Protaras to Paphos Airport on WhatsApp and include the flight time.",
  },
];

export const localPages: TransferPage[] = [
  {
    slug: "taxi-ayia-napa",
    title: "Taxi Ayia Napa | Private Transfers",
    description:
      "Taxi Ayia Napa for hotels, nights out, Protaras and private airport transfers. Larnaca Airport taxi from €65, big taxi from €80. Book on WhatsApp +357 99 963259.",
    h1: "Taxi Ayia Napa",
    from: "Ayia Napa",
    to: "your destination",
    distance: "",
    extra:
      "Private taxi based in Ayia Napa for airport pickups, hotel transfers, the marina and trips across Cyprus. Pre-book on WhatsApp for a Mercedes and a driver who meets you on time.",
    extraEl:
      "Ιδιωτικό ταξί με βάση την Αγία Νάπα για αεροδρόμιο, ξενοδοχεία, μαρίνα και διαδρομές σε όλη την Κύπρο. Κράτηση στο WhatsApp.",
    returnTitle: "",
    returnBody: "",
  },
  {
    slug: "taxi-protaras",
    title: "Taxi Protaras | Private Transfers",
    description:
      "Taxi Protaras for hotels, Ayia Napa and private airport transfers. Larnaca Airport taxi from €75, big taxi from €90. Book on WhatsApp +357 99 963259.",
    h1: "Taxi Protaras",
    from: "Protaras",
    to: "your destination",
    distance: "",
    extra:
      "Private taxi for Protaras hotels and villas, including transfers to Ayia Napa, Larnaca Airport and Paphos Airport. Tell us the time on WhatsApp and the price is confirmed before you travel.",
    extraEl:
      "Ιδιωτικό ταξί για ξενοδοχεία και βίλες στον Πρωταρά, και για Αγία Νάπα, αεροδρόμιο Λάρνακας και Πάφου. Η τιμή επιβεβαιώνεται στο WhatsApp.",
    returnTitle: "",
    returnBody: "",
  },
];

export const allPages = [...transferPages, ...localPages];

export function transferBySlug(slug: string) {
  const page = allPages.find((item) => item.slug === slug);
  if (!page) throw new Error(`Unknown transfer page: ${slug}`);
  return page;
}

export function transferUrl(slug: string) {
  return `https://napaprotransfer.com/${slug}`;
}
