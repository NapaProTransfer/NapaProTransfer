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
    title: "Larnaca Airport to Ayia Napa Taxi from €65 | 45 min",
    description:
      "Larnaca Airport to Ayia Napa private taxi from €65 (big taxi €80), about 45 min. Flight monitoring, meet & greet, free child seats. Book on WhatsApp.",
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
    title: "Larnaca Airport to Protaras Taxi from €75 | 55 min",
    description:
      "Larnaca Airport to Protaras private taxi from €75 (big taxi €90), about 55 min. Flight monitoring, meet & greet, free child seats. Book on WhatsApp.",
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
    title: "Paphos Airport to Ayia Napa Taxi from €180 | 1h 50m",
    description:
      "Paphos Airport to Ayia Napa private taxi from €180 (big taxi €240), about 1h 50m. Flight monitoring, meet & greet, child seats. Book on WhatsApp.",
    h1: "Paphos Airport to Ayia Napa",
    from: "Paphos Airport (PFO)",
    to: "Ayia Napa",
    distance: "170 km",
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
    title: "Paphos Airport to Protaras Taxi from €200 | 2h",
    description:
      "Paphos Airport to Protaras private taxi from €200 (big taxi €260), about 2 hours. Flight monitoring, meet & greet, child seats. Book on WhatsApp.",
    h1: "Paphos Airport to Protaras",
    from: "Paphos Airport (PFO)",
    to: "Protaras",
    distance: "180 km",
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
    title: "Taxi Ayia Napa — Airport Transfers from €65 | 24/7",
    description:
      "Licensed taxi in Ayia Napa, 24/7. Larnaca Airport transfers from €65, Paphos from €180. Mercedes fleet, free child seats. Book on WhatsApp.",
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
    title: "Taxi Protaras — Airport Transfers from €75 | 24/7",
    description:
      "Licensed taxi in Protaras, 24/7. Larnaca Airport transfers from €75, Paphos from €200. Mercedes fleet, free child seats. Book on WhatsApp.",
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

export type RouteContent = {
  duration: string;
  journeyTitle: string;
  journey: string[];
  areasTitle: string;
  areas: string[];
  faqs: { q: string; a: string }[];
};

/** Substantive English body content per route page (SEO). UI labels stay localized. */
export const routeContent: Record<string, RouteContent> = {
  "larnaca-airport-to-ayia-napa": {
    duration: "about 45 minutes",
    journeyTitle: "Larnaca Airport to Ayia Napa: the journey",
    journey: [
      "Larnaca Airport (LCA) is the closest airport to Ayia Napa, about 60 km away by motorway. The drive takes about 45 minutes in normal traffic, straight along the A3 towards the Famagusta coast, with no stops and no other passengers — it is a private taxi, not a shared shuttle.",
      "Your driver monitors your flight, so an early or delayed landing is not a problem, and meets you in the arrivals hall at Larnaca Airport. From there you go directly to your hotel, villa or apartment in Ayia Napa. Luggage goes in the boot, and child seats are fitted free of charge if you ask when booking.",
      "Ayia Napa is famous for Nissi Beach and its nightlife, and most hotels sit within a few minutes of the centre. Tell us the hotel name or address on WhatsApp and the exact fixed price is confirmed before you travel — taxi from €65, big taxi from €80, with no prepayment and no payment on this website.",
    ],
    areasTitle: "Areas we serve in Ayia Napa",
    areas: ["Ayia Napa centre", "Nissi Beach", "Makronissos", "Ayia Napa Marina", "Grecian Bay", "Konnos Bay", "Sandy Bay", "Villas and apartments across Ayia Napa"],
    faqs: [
      { q: "How much is a taxi from Larnaca Airport to Ayia Napa?", a: "A private taxi starts from €65 and a big taxi from €80. The exact fixed price depends on your address, passengers and luggage, and is confirmed on WhatsApp before you travel. There is no prepayment." },
      { q: "How long does Larnaca Airport to Ayia Napa take?", a: "About 45 minutes by motorway, roughly 60 km. Allow a little more at busy summer weekends." },
      { q: "Where does the driver meet me at Larnaca Airport?", a: "In the arrivals hall, with meet & greet. The driver monitors your flight, so if you land early or late the pickup adjusts automatically." },
      { q: "What if my flight to Larnaca is delayed?", a: "Nothing changes for you: we track the flight and meet you when you actually land. Just keep your phone on after landing so the driver can reach you on WhatsApp." },
      { q: "Do you provide child seats, and how do I pay?", a: "Child and baby seats are free on request — tell us the children's ages when booking. You pay the driver by cash or card at the end of the ride." },
    ],
  },
  "larnaca-airport-to-protaras": {
    duration: "about 55 minutes",
    journeyTitle: "Larnaca Airport to Protaras: the journey",
    journey: [
      "Protaras is about 75 km from Larnaca Airport (LCA), and the private drive takes about 55 minutes via the A3 motorway and the coast road past Ayia Napa. One car, your group only, door to door to your hotel or villa — no shuttle stops at other hotels.",
      "The driver follows your flight number and waits in arrivals at Larnaca, even if the flight is delayed. Child seats are available free on request, and there is room for suitcases, pushchairs and beach gear in the boot.",
      "Protaras is built around Fig Tree Bay and a string of family resorts along the coast. Send your hotel name on WhatsApp and we confirm the exact fixed price before you fly: taxi from €75, big taxi from €90, pay by cash or card, no prepayment.",
    ],
    areasTitle: "Areas we serve in Protaras",
    areas: ["Protaras centre", "Fig Tree Bay", "Pernera", "Kapparis", "Paralimni", "Konnos", "Green Bay", "Hotels and villas along the Protaras coast"],
    faqs: [
      { q: "How much is a taxi from Larnaca Airport to Protaras?", a: "A private taxi starts from €75 and a big taxi from €90. The exact fixed price is confirmed on WhatsApp before you travel, based on address, passengers and luggage. No prepayment is needed." },
      { q: "How long is the drive from Larnaca Airport to Protaras?", a: "About 55 minutes for the roughly 75 km journey, depending on traffic and your exact hotel." },
      { q: "Where will the driver wait at Larnaca Airport?", a: "In the arrivals hall with meet & greet. We monitor your flight, so delays are covered automatically." },
      { q: "Can you drop us in Pernera or Kapparis instead of Protaras centre?", a: "Yes — we serve the whole Protaras coast, including Pernera, Kapparis and Paralimni. The exact price for your address is confirmed on WhatsApp." },
      { q: "Are child seats included, and can I pay by card?", a: "Child seats are free on request; tell us the ages when booking. Payment is by cash or card to the driver." },
    ],
  },
  "paphos-airport-to-ayia-napa": {
    duration: "about 1 hour 50 minutes",
    journeyTitle: "Paphos Airport to Ayia Napa: the journey",
    journey: [
      "Paphos Airport (PFO) to Ayia Napa is a long-distance transfer of about 170 km across the south coast of Cyprus, taking about 1 hour 50 minutes by motorway via Limassol and Larnaca. With a private taxi you stay in one comfortable Mercedes for the whole journey, with no coach changes and no waiting for other passengers.",
      "Your driver monitors the flight and meets you in arrivals at Paphos Airport, helps with luggage, and drives you directly to your Ayia Napa hotel, villa or apartment. Child seats are fitted free on request, and a short comfort stop can be arranged on the way if you ask.",
      "Because this is a long route, pre-booking matters: send your flight details on WhatsApp and the exact fixed price is confirmed in advance — taxi from €180, big taxi from €240. No prepayment; pay by cash or card on arrival in Ayia Napa.",
    ],
    areasTitle: "Areas we serve in Ayia Napa",
    areas: ["Ayia Napa centre", "Nissi Beach", "Makronissos", "Ayia Napa Marina", "Grecian Bay", "Konnos Bay", "Sandy Bay", "Villas and apartments across Ayia Napa"],
    faqs: [
      { q: "How much is a taxi from Paphos Airport to Ayia Napa?", a: "A private taxi starts from €180 and a big taxi from €240 for the roughly 170 km journey. The exact fixed price is confirmed on WhatsApp before you travel; no prepayment is taken." },
      { q: "How long does Paphos Airport to Ayia Napa take?", a: "About 1 hour 50 minutes by motorway via Limassol and Larnaca, depending on traffic." },
      { q: "Where does the driver meet me at Paphos Airport?", a: "In the arrivals hall with meet & greet. We monitor your flight, so a delayed landing does not affect your pickup." },
      { q: "Can we stop on the way from Paphos to Ayia Napa?", a: "A short comfort stop can be arranged — just mention it on WhatsApp when booking so the driver can plan the route." },
      { q: "Do you have child seats for the long drive, and how do we pay?", a: "Yes, child and baby seats are free on request. You pay the driver by cash or card at the end of the journey." },
    ],
  },
  "paphos-airport-to-protaras": {
    duration: "about 2 hours",
    journeyTitle: "Paphos Airport to Protaras: the journey",
    journey: [
      "Paphos Airport (PFO) to Protaras is about 180 km — almost the full width of Cyprus — and takes about 2 hours by motorway along the south coast via Limassol, Larnaca and Ayia Napa. A private taxi means one car door to door, instead of a shared coach with multiple hotel stops at the end of a long travel day.",
      "The driver tracks your flight, meets you in arrivals at Paphos Airport and helps with your luggage. Child seats are free on request, and we can plan a short comfort stop on request during the drive.",
      "Pre-book on WhatsApp with your flight number and Protaras hotel, and the exact fixed price is confirmed before you fly: taxi from €200, big taxi from €260. No prepayment — pay by cash or card when you arrive.",
    ],
    areasTitle: "Areas we serve in Protaras",
    areas: ["Protaras centre", "Fig Tree Bay", "Pernera", "Kapparis", "Paralimni", "Konnos", "Green Bay", "Hotels and villas along the Protaras coast"],
    faqs: [
      { q: "How much is a taxi from Paphos Airport to Protaras?", a: "A private taxi starts from €200 and a big taxi from €260 for the roughly 180 km journey. The exact fixed price is confirmed on WhatsApp in advance, with no prepayment." },
      { q: "How long is Paphos Airport to Protaras by taxi?", a: "About 2 hours by motorway via Limassol and Larnaca, depending on traffic and your exact hotel." },
      { q: "What if our flight into Paphos is delayed?", a: "We monitor the flight and adjust the pickup automatically. The driver meets you in arrivals whenever you land." },
      { q: "Can we stop during the drive to Protaras?", a: "Yes, a short comfort stop can be arranged — ask on WhatsApp when you book." },
      { q: "Are child seats available, and can we pay by card?", a: "Child seats are free on request; tell us the children's ages. Payment is by cash or card to the driver." },
    ],
  },
  "taxi-ayia-napa": {
    duration: "24/7, pre-booked",
    journeyTitle: "Your licensed taxi in Ayia Napa",
    journey: [
      "NapaPro Transfers is a licensed Mercedes taxi service based in the Famagusta region, serving Ayia Napa around the clock for pre-booked rides. Airport pickups from Larnaca (from €65) and Paphos (from €180), hotel transfers, Ayia Napa Marina, Nissi Beach, nights out and trips to Protaras, Paralimni or anywhere in Cyprus.",
      "Booking is simple: message us on WhatsApp with the pickup point, destination, date and time, and the exact fixed price is confirmed in the chat before you travel. No prepayment, pay by cash or card, and child seats are free on request.",
      "Look for the official taxi sign on the roof and the yellow plates — a legal, insured Cyprus taxi with a driver who knows Ayia Napa's hotels, beach clubs and villa areas.",
    ],
    areasTitle: "Popular pickups in Ayia Napa",
    areas: ["Ayia Napa centre", "Nissi Beach", "Makronissos", "Ayia Napa Marina", "Grecian Bay", "Konnos Bay", "Hotels, villas and apartments", "Larnaca & Paphos Airports"],
    faqs: [
      { q: "How much is a taxi from Ayia Napa to Larnaca Airport?", a: "From €65 for a taxi and from €80 for a big taxi, about 45 minutes. The exact fixed price is confirmed on WhatsApp when you book." },
      { q: "Can I book a taxi in Ayia Napa for tonight?", a: "Yes, pre-booked transfers operate 24/7. Message us on WhatsApp with the time and pickup point and we confirm availability and price in the chat." },
      { q: "Do you do Ayia Napa to Protaras transfers?", a: "Yes, regularly — hotels, Fig Tree Bay, Pernera and Kapparis included. Send the details on WhatsApp for the exact price." },
      { q: "Are child seats available in Ayia Napa taxis?", a: "Yes, free on request. Tell us the children's ages when booking so the right seats are fitted." },
      { q: "How do I pay for my Ayia Napa taxi?", a: "Cash or card to the driver. No prepayment and no payment on this website." },
    ],
  },
  "taxi-protaras": {
    duration: "24/7, pre-booked",
    journeyTitle: "Your licensed taxi in Protaras",
    journey: [
      "NapaPro Transfers runs a licensed Mercedes taxi service for Protaras and the Famagusta coast, 24/7 for pre-booked rides. Airport transfers from Larnaca (from €75) and Paphos (from €200), plus hotel transfers, Fig Tree Bay, Pernera, Kapparis, Ayia Napa nights out and long-distance trips across Cyprus.",
      "Message us on WhatsApp with pickup, destination, date and time; the exact fixed price is confirmed before you travel. No prepayment, cash or card accepted, and child seats are free on request for family holidays.",
      "An official Cyprus taxi — roof sign and yellow plates — with a local driver who knows the Protaras hotels and villa areas, so pickups are on time even for early flights.",
    ],
    areasTitle: "Popular pickups in Protaras",
    areas: ["Protaras centre", "Fig Tree Bay", "Pernera", "Kapparis", "Paralimni", "Konnos", "Hotels and villas", "Larnaca & Paphos Airports"],
    faqs: [
      { q: "How much is a taxi from Protaras to Larnaca Airport?", a: "From €75 for a taxi and from €90 for a big taxi, about 55 minutes. The exact fixed price is confirmed on WhatsApp when you book." },
      { q: "Can I pre-book an early-morning taxi in Protaras?", a: "Yes, pre-booked transfers run 24/7, including early flights. Send your flight time on WhatsApp and we plan the pickup." },
      { q: "Do you transfer from Protaras to Ayia Napa?", a: "Yes — centre, Nissi Beach, the Marina and hotels. Message us the details on WhatsApp for the exact price." },
      { q: "Are child seats included?", a: "Child and baby seats are free on request; tell us the ages when booking." },
      { q: "How do I pay?", a: "By cash or card to the driver, with no prepayment." },
    ],
  },
};
