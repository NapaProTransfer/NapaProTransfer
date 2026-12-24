import { useEffect, useState } from "react";
import {
  ArrowLeftRight,
  Baby,
  Calendar,
  Car,
  CreditCard,
  Gem,
  MapPin,
  MessageCircle,
  Minus,
  Plane,
  Plus,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { GOOGLE_REVIEW, WA_BASE } from "@/content";
import { localPages, priceCopy, routeContent, transferPages } from "@/transfer-pages";
import { SiteFooter, SiteHeader, StickyContact, routeLabel } from "@/components/site-chrome";
import { localizedPath, type Lang as SiteLang } from "@/localized-pages";
import { getGoogleRating, type GoogleRating } from "@/lib/google-rating";

const LANG_KEY = "npt-lang";

type Lang = "en" | "el" | "pl" | "fr" | "he" | "de";

const LANGS: { id: Lang; label: string }[] = [
  { id: "en", label: "English" },
  { id: "el", label: "Ελληνικά" },
  { id: "pl", label: "Polski" },
  { id: "fr", label: "Français" },
  { id: "he", label: "עברית" },
  { id: "de", label: "Deutsch" },
];

const localHeading: Record<Lang, string> = {
  en: "Taxi Ayia Napa and Protaras",
  el: "Ταξί Αγία Νάπα και Πρωταράς",
  pl: "Taxi Ayia Napa i Protaras",
  fr: "Taxi Ayia Napa et Protaras",
  he: "מונית איה נאפה ופרוטארס",
  de: "Taxi Ayia Napa und Protaras",
};
const routeHeading: Record<Lang, string> = {
  en: "Airport routes",
  el: "Διαδρομές αεροδρομίου",
  pl: "Trasy lotniskowe",
  fr: "Trajets aéroport",
  he: "מסלולי שדה תעופה",
  de: "Flughafenstrecken",
};
const photos = [
  "/fleet/hero-sedan.jpg",
  "/fleet/hotel-sedan.jpg",
  "/fleet/lineup.jpg",
  "/fleet/vans-night.jpg",
  "/fleet/seaside.jpg",
  "/fleet/black-van.jpg",
  "/fleet/luggage.jpg",
  "/fleet/child-seat.jpg",
];

const photoAlts: Record<Lang, string[]> = {
  en: [
    "White Mercedes E-Class taxi parked by the sea in Ayia Napa",
    "White Mercedes E-Class taxi waiting at a hotel entrance at dusk",
    "Mercedes taxis lined up at a hotel entrance in Ayia Napa",
    "White and black Mercedes V-Class taxis at night",
    "Two white Mercedes taxis parked above the sea",
    "Black Mercedes V-Class taxi under a hotel canopy",
    "Luggage space in the boot of a Mercedes transfer van",
    "Child seat fitted in the back of a Mercedes taxi",
  ],
  el: [
    "Λευκό Mercedes E-Class ταξί δίπλα στη θάλασσα στην Αγία Νάπα",
    "Λευκό Mercedes E-Class ταξί σε είσοδο ξενοδοχείου το σούρουπο",
    "Mercedes ταξί σε σειρά στην είσοδο ξενοδοχείου",
    "Λευκό και μαύρο Mercedes V-Class τη νύχτα",
    "Δύο λευκά Mercedes ταξί πάνω από τη θάλασσα",
    "Μαύρο Mercedes V-Class κάτω από στέγαστρο ξενοδοχείου",
    "Χώρος αποσκευών σε Mercedes van μεταφοράς",
    "Παιδικό κάθισμα στο πίσω κάθισμα Mercedes ταξί",
  ],
  pl: [
    "Biała taksówka Mercedes E-Class nad morzem w Ayia Napa",
    "Biała taksówka Mercedes E-Class przy hotelu o zmierzchu",
    "Taksówki Mercedes przed wejściem do hotelu w Ayia Napa",
    "Biały i czarny Mercedes V-Class nocą",
    "Dwie białe taksówki Mercedes nad morzem",
    "Czarny Mercedes V-Class pod zadaszeniem hotelu",
    "Miejsce na bagaż w Mercedesie do transferów",
    "Fotelik dziecięcy w taksówce Mercedes",
  ],
  fr: [
    "Taxi Mercedes E-Class blanc au bord de la mer à Ayia Napa",
    "Taxi Mercedes E-Class blanc devant un hôtel au crépuscule",
    "Taxis Mercedes alignés devant un hôtel à Ayia Napa",
    "Mercedes V-Class blanc et noir la nuit",
    "Deux taxis Mercedes blancs au-dessus de la mer",
    "Mercedes V-Class noir sous l'auvent d'un hôtel",
    "Espace bagages dans un van Mercedes de transfert",
    "Siège enfant installé dans un taxi Mercedes",
  ],
  he: [
    "מונית מרצדס E-Class לבנה ליד הים באיה נאפה",
    "מונית מרצדס E-Class לבנה בכניסה למלון בשקיעה",
    "מוניות מרצדס בכניסה למלון באיה נאפה",
    "מרצדס V-Class לבן ושחור בלילה",
    "שתי מוניות מרצדס לבנות מעל הים",
    "מרצדס V-Class שחור מתחת לגגון מלון",
    "מקום למזוודות בוואן מרצדס להסעות",
    "מושב בטיחות לילד במונית מרצדס",
  ],
  de: [
    "Weißes Mercedes E-Class Taxi am Meer in Ayia Napa",
    "Weißes Mercedes E-Class Taxi abends vor einem Hotel",
    "Mercedes-Taxis vor einem Hoteleingang in Ayia Napa",
    "Weißer und schwarzer Mercedes V-Class bei Nacht",
    "Zwei weiße Mercedes-Taxis über dem Meer",
    "Schwarzer Mercedes V-Class unter einem Hoteldach",
    "Gepäckraum in einem Mercedes-Transfervan",
    "Kindersitz in einem Mercedes-Taxi",
  ],
};

const whyIcons = [ShieldCheck, Sparkles, Car, Gem, Plane] as const;

const spots: Record<Lang, string[]> = {
  en: ["Larnaca Airport", "Paphos Airport", "Ayia Napa", "Protaras", "Nicosia"],
  el: ["Αεροδρόμιο Λάρνακας", "Αεροδρόμιο Πάφου", "Αγία Νάπα", "Πρωταράς", "Λευκωσία"],
  pl: ["Lotnisko Larnaka", "Lotnisko Pafos", "Ayia Napa", "Protaras", "Nikozja"],
  fr: ["Aéroport de Larnaca", "Aéroport de Paphos", "Ayia Napa", "Protaras", "Nicosie"],
  he: ["נמל התעופה לרנקה", "נמל התעופה פאפוס", "איה נאפה", "פרוטארס", "ניקוסיה"],
  de: ["Flughafen Larnaca", "Flughafen Paphos", "Ayia Napa", "Protaras", "Nikosia"],
};

const ui = {
  en: {
    skip: "Skip to content",
    region: "Famagusta Region & Cyprus 24/7",
    pill: "Famagusta Region  |  24/7 Service",
    titleA: "Premium Transfers in",
    titleB: "Ayia Napa, Protaras & Airports",
    lead: "Taxi Ayia Napa and Protaras transfers with a luxury Mercedes fleet. Private airport transfers in Cyprus, including Larnaca Airport to Ayia Napa.",
    routes: "Taxi Ayia Napa · Protaras transfers · Larnaca Airport to Ayia Napa · Private airport transfers Cyprus",
    chipSeat: "Free child seats",
    chipFlight: "Flight monitoring",
    chipPay: "Card or cash",
    book: "Book via WhatsApp",
    review: "Review us",
    calcKicker: "Check availability & price",
    pickup: "Pickup location",
    drop: "Destination",
    pickupPh: "Hotel, airport or address",
    dropPh: "Where you want to go",
    vehicle: "Vehicle",
    pax: "Passengers",
    bags: "Luggage",
    flight: "Flight number (optional)",
    returnTrip: "Add a return trip",
    flightPh: "Flight number, if you have one",
    seats: "Baby seats",
    priceAsk: "The fixed price is confirmed on WhatsApp.",
    popular: "Popular places",
    trip: "Your trip",
    when: "Date",
    timeLabel: "Time",
    pay: "Payment",
    cash: "Cash",
    card: "Card",
    swap: "Swap pickup and destination",
    name: "Name",
    namePh: "Your name",
    schedule: "Check availability & price",
    bookBig: "Book on WhatsApp",
    fleetKicker: "Our fleet",
    fleetTitle: "Mercedes fleet",
    vehicles: { standard: "Standard taxi", comfort: "Comfort", big: "Big taxi", minivan: "Minivan" },
    whyTitle: "Why us",
    why: ["Reliable company", "New vehicles", "Mercedes fleet", "Premium transfer", "Flight monitoring"],
    whyBody: [
      "Pre-booked transfers, confirmed before you travel.",
      "Clean, late-model cars, ready for airport runs.",
      "E-Class sedans and V-Class vans for groups.",
      "Private car, meet & greet, no shared shuttle.",
      "We track your flight and adjust the pickup.",
    ],
    galleryKicker: "Gallery",
    galleryTitle: "Photos",
    photo: "Fleet photo",
    videoTitle: "See the fleet",
    videoLead: "Mercedes taxis, luggage space and child seats.",
    legalKicker: "Official taxi",
    legalTitle: "Travel safe, travel legal",
    legalBody: "Licensed taxi service. Look for the taxi sign on the roof and the yellow plates.",
    rateTitle: "Rate NapaPro Transfers on Google",
    rateBody: "Your feedback helps other travellers find a reliable transfer in Cyprus.",
    rateCta: "Leave a 5-star review",
    faqTitle: "Questions",
    faq: [
      {
        q: "How much does a private taxi from Larnaca Airport to Ayia Napa or Protaras cost?",
        a: "Larnaca Airport to Ayia Napa: taxi from €65, big taxi from €80. Larnaca Airport to Protaras: taxi from €75, big taxi from €90. Paphos Airport to Ayia Napa: taxi from €180, big taxi from €240. Paphos Airport to Protaras: taxi from €200, big taxi from €260. The exact fixed price is confirmed on WhatsApp before you travel, depending on the address, passengers and luggage. No payment is taken on this website.",
      },
      {
        q: "How can I book a transfer with NapaPro Transfers?",
        a: "You can book directly via WhatsApp or phone at +357 99 963259. Pre-booked transfers operate 24/7.",
      },
      {
        q: "What payment methods are accepted?",
        a: "NapaPro Transfers accepts both cash and card payments.",
      },
      {
        q: "Do you offer transfers to Paphos Airport and long-distance destinations in Cyprus?",
        a: "Yes, NapaPro Transfers specializes in pre-booked private transfers between Ayia Napa, Protaras, Larnaca Airport (LCA), Paphos Airport (PFO), and long-distance intercity routes across Cyprus.",
      },
    ],
    footName: "NapaPro Transfers",
    footBase: "Base: Famagusta Region (Ayia Napa, Protaras, Liopetri, Paralimni). Larnaca & Paphos Airport transfers 24/7.",
    footPhone: "Phone & WhatsApp:",
    rights: "© 2026 NapaPro Transfers. All rights reserved.",
    quoteHead: "NapaPro Transfers booking",
    enlarge: "Enlarge photo",
    close: "Close",
    metaTitle: "Taxi Ayia Napa & Protaras Transfers | Larnaca Airport",
    metaDesc:
      "Private airport transfers in Cyprus. Taxi Ayia Napa and Protaras transfers, including Larnaca Airport to Ayia Napa. Mercedes fleet. Book on WhatsApp.",
  },
  el: {
    skip: "Μετάβαση στο περιεχόμενο",
    region: "Επαρχία Αμμοχώστου & Κύπρος 24/7",
    pill: "Επαρχία Αμμοχώστου  |  24/7",
    titleA: "Premium μεταφορές σε",
    titleB: "Αγία Νάπα, Πρωταρά & αεροδρόμια",
    lead: "Ταξί Αγία Νάπα και μεταφορές Πρωταρά με στόλο Mercedes. Ιδιωτικές μεταφορές αεροδρομίου στην Κύπρο, και από Λάρνακα προς Αγία Νάπα.",
    routes: "Ταξί Αγία Νάπα · Μεταφορές Πρωταρά · Αεροδρόμιο Λάρνακας προς Αγία Νάπα",
    chipSeat: "Δωρεάν παιδικά καθίσματα",
    chipFlight: "Παρακολούθηση πτήσης",
    chipPay: "Κάρτα ή μετρητά",
    book: "Κράτηση στο WhatsApp",
    review: "Κριτική",
    calcKicker: "Έλεγξε διαθεσιμότητα & τιμή",
    pickup: "Παραλαβή",
    drop: "Προορισμός",
    pickupPh: "Ξενοδοχείο, αεροδρόμιο ή διεύθυνση",
    dropPh: "Πού θέλεις να πας",
    vehicle: "Όχημα",
    pax: "Άτομα",
    bags: "Αποσκευές",
    flight: "Αριθμός πτήσης (προαιρετικό)",
    returnTrip: "Προσθήκη επιστροφής",
    flightPh: "Αριθμός πτήσης, αν έχεις",
    seats: "Παιδικά καθίσματα",
    priceAsk: "Η σταθερή τιμή επιβεβαιώνεται στο WhatsApp.",
    popular: "Δημοφιλείς προορισμοί",
    trip: "Το ταξίδι σας",
    when: "Ημερομηνία",
    timeLabel: "Ώρα",
    pay: "Πληρωμή",
    cash: "Μετρητά",
    card: "Κάρτα",
    swap: "Αντιστροφή διαδρομής",
    name: "Όνομα",
    namePh: "Το όνομά σου",
    schedule: "Έλεγξε διαθεσιμότητα & τιμή",
    bookBig: "Κράτηση στο WhatsApp",
    fleetKicker: "Ο στόλος μας",
    fleetTitle: "Στόλος Mercedes",
    vehicles: { standard: "Standard taxi", comfort: "Comfort", big: "Big taxi", minivan: "Minivan" },
    whyTitle: "Γιατί εμείς",
    why: ["Αξιόπιστη εταιρεία", "Καινούργια οχήματα", "Στόλος Mercedes", "Premium μεταφορά", "Παρακολούθηση πτήσης"],
    whyBody: [
      "Προκρατημένες μεταφορές, επιβεβαιωμένες πριν ταξιδέψετε.",
      "Καθαρά, καινούργια αυτοκίνητα για το αεροδρόμιο.",
      "E-Class και V-Class για παρέες και οικογένειες.",
      "Ιδιωτικό αυτοκίνητο και παραλαβή στις αφίξεις.",
      "Παρακολουθούμε την πτήση και προσαρμόζουμε την παραλαβή.",
    ],
    galleryKicker: "Γκαλερί",
    galleryTitle: "Φωτογραφίες",
    photo: "Φωτογραφία στόλου",
    videoTitle: "Δείτε τον στόλο",
    videoLead: "Mercedes, χώρος αποσκευών και παιδικά καθίσματα.",
    legalKicker: "Επίσημο ταξί",
    legalTitle: "Ταξιδέψτε με ασφάλεια, νόμιμα",
    legalBody: "Αδειοδοτημένη υπηρεσία ταξί. Ψάξτε το σήμα TAXI στην οροφή και τις κίτρινες πινακίδες.",
    rateTitle: "Βαθμολόγησε το NapaPro στο Google",
    rateBody: "Η γνώμη σου βοηθάει άλλους να βρουν αξιόπιστη μεταφορά στην Κύπρο.",
    rateCta: "Κριτική 5 αστέρων",
    faqTitle: "Συχνές ερωτήσεις",
    faq: [
      {
        q: "Πόσο κοστίζει ιδιωτικό ταξί από το αεροδρόμιο Λάρνακας προς Αγία Νάπα ή Πρωταρά;",
        a: "Αεροδρόμιο Λάρνακας προς Αγία Νάπα: ταξί από €65, μεγάλο ταξί από €80. Αεροδρόμιο Λάρνακας προς Πρωταρά: ταξί από €75, μεγάλο ταξί από €90. Αεροδρόμιο Πάφου προς Αγία Νάπα: ταξί από €180, μεγάλο ταξί από €240. Αεροδρόμιο Πάφου προς Πρωταρά: ταξί από €200, μεγάλο ταξί από €260. Η ακριβής σταθερή τιμή επιβεβαιώνεται στο WhatsApp πριν το ταξίδι, ανάλογα με διεύθυνση, άτομα και αποσκευές. Δεν γίνεται πληρωμή σε αυτή τη σελίδα.",
      },
      {
        q: "Πώς κλείνω μεταφορά με το NapaPro Transfers;",
        a: "Απευθείας μέσω WhatsApp ή τηλεφώνου στο +357 99 963259. Οι προκρατημένες μεταφορές λειτουργούν 24/7.",
      },
      {
        q: "Ποιοι τρόποι πληρωμής γίνονται δεκτοί;",
        a: "Το NapaPro Transfers δέχεται μετρητά και κάρτα.",
      },
      {
        q: "Κάνετε μεταφορές προς το αεροδρόμιο Πάφου και μεγάλες αποστάσεις στην Κύπρο;",
        a: "Ναι. Κάνουμε προκρατημένες ιδιωτικές μεταφορές μεταξύ Αγίας Νάπας, Πρωταρά, αεροδρομίου Λάρνακας (LCA), αεροδρομίου Πάφου (PFO) και υπεραστικών διαδρομών σε όλη την Κύπρο.",
      },
    ],
    footName: "NapaPro Transfers",
    footBase: "Βάση: Επαρχία Αμμοχώστου (Αγία Νάπα, Πρωταράς, Λιοπέτρι, Παραλίμνι). Αεροδρόμια Λάρνακας & Πάφου, 24/7.",
    footPhone: "Τηλέφωνο & WhatsApp:",
    rights: "© 2026 NapaPro Transfers. Με επιφύλαξη κάθε δικαιώματος.",
    quoteHead: "Κράτηση NapaPro Transfers",
    enlarge: "Μεγέθυνση",
    close: "Κλείσιμο",
    metaTitle: "NapaPro Transfers — Αγία Νάπα, Πρωταράς & αεροδρόμια",
    metaDesc: "Ταξί Αγία Νάπα και μεταφορές Πρωταρά. Ιδιωτική μεταφορά από το αεροδρόμιο Λάρνακας προς Αγία Νάπα. Στόλος Mercedes. Κράτηση στο WhatsApp.",
  },
  pl: {
    skip: "Przejdź do treści",
    region: "Region Famagusta i Cypr 24/7",
    pill: "Region Famagusta  |  Serwis 24/7",
    titleA: "Prywatne transfery w",
    titleB: "Ayia Napa, Protaras i na lotniska",
    lead: "Profesjonalne transfery flotą Mercedes. Odbiór z lotnisk Larnaka i Pafos, stała cena, bez ukrytych opłat.",
    routes: "Taxi Ayia Napa · Transfery Protaras · Lotnisko Larnaka do Ayia Napa",
    chipSeat: "Foteliki dla dzieci",
    chipFlight: "Monitoring lotu",
    chipPay: "Karta lub gotówka",
    book: "Rezerwacja przez WhatsApp",
    review: "Opinie",
    calcKicker: "Sprawdź dostępność i cenę",
    pickup: "Miejsce odbioru",
    drop: "Cel podróży",
    pickupPh: "Hotel, lotnisko lub adres",
    dropPh: "Dokąd chcesz jechać",
    vehicle: "Pojazd",
    pax: "Pasażerowie",
    bags: "Bagaż",
    flight: "Numer lotu (opcjonalnie)",
    returnTrip: "Dodaj podróż powrotną",
    flightPh: "Numer lotu, jeśli go masz",
    seats: "Foteliki",
    priceAsk: "Stałą cenę potwierdzamy na WhatsApp.",
    popular: "Popularne miejsca",
    trip: "Twoja trasa",
    when: "Data",
    timeLabel: "Godzina",
    pay: "Płatność",
    cash: "Gotówka",
    card: "Karta",
    swap: "Zamień odbiór i cel",
    name: "Imię",
    namePh: "Twoje imię",
    schedule: "Sprawdź dostępność i cenę",
    bookBig: "Rezerwuj przez WhatsApp",
    fleetKicker: "Nasza flota",
    fleetTitle: "Flota Mercedes",
    vehicles: { standard: "Taksówka standard", comfort: "Comfort", big: "Duża taksówka", minivan: "Minivan" },
    whyTitle: "Dlaczego my",
    why: ["Niezawodna firma", "Nowe pojazdy", "Flota Mercedes", "Transfer premium", "Monitoring lotu"],
    whyBody: [
      "Transfery potwierdzone przed podróżą.",
      "Czyste, nowe auta gotowe na lotnisko.",
      "Sedany E-Class i vany V-Class dla grup.",
      "Prywatne auto i odbiór przy przylocie.",
      "Śledzimy lot i dopasowujemy odbiór.",
    ],
    galleryKicker: "Galeria",
    galleryTitle: "Zdjęcia",
    photo: "Zdjęcie floty",
    videoTitle: "Zobacz flotę",
    videoLead: "Mercedesy, miejsce na bagaż i foteliki.",
    legalKicker: "Oficjalna taksówka",
    legalTitle: "Podróżuj bezpiecznie i legalnie",
    legalBody: "Licencjonowana usługa taksówkowa. Szukaj znaku TAXI na dachu i żółtych tablic.",
    rateTitle: "Oceń NapaPro Transfers w Google",
    rateBody: "Twoja opinia pomaga innym znaleźć pewny transfer na Cyprze.",
    rateCta: "Zostaw opinię 5 gwiazdek",
    faqTitle: "Pytania",
    faq: [
      {
        q: "Ile kosztuje prywatna taksówka z lotniska Larnaka do Ayia Napa lub Protaras?",
        a: "Lotnisko Larnaka do Ayia Napa: taksówka od €65, duża taksówka od €80. Lotnisko Larnaka do Protaras: taksówka od €75, duża taksówka od €90. Lotnisko Pafos do Ayia Napa: taksówka od €180, duża taksówka od €240. Lotnisko Pafos do Protaras: taksówka od €200, duża taksówka od €260. Dokładną stałą cenę potwierdzamy na WhatsApp przed podróżą, zależnie od adresu, liczby osób i bagażu. Na tej stronie nie pobieramy płatności.",
      },
      {
        q: "Jak zarezerwować transfer z NapaPro Transfers?",
        a: "Bezpośrednio przez WhatsApp lub telefon +357 99 963259. Wcześniejsze transfery działają 24/7.",
      },
      {
        q: "Jakie płatności są akceptowane?",
        a: "NapaPro Transfers przyjmuje gotówkę i kartę.",
      },
      {
        q: "Czy robicie transfery na lotnisko Pafos i dalekie trasy na Cyprze?",
        a: "Tak. Specjalizujemy się we wcześniejszych prywatnych transferach między Ayia Napa, Protaras, lotniskiem Larnaka (LCA), lotniskiem Pafos (PFO) i trasami międzymiastowymi na Cyprze.",
      },
    ],
    footName: "NapaPro Transfers",
    footBase: "Baza: region Famagusta (Ayia Napa, Protaras, Liopetri, Paralimni). Transfery z lotnisk Larnaka i Pafos, 24/7.",
    footPhone: "Telefon i WhatsApp:",
    rights: "© 2026 NapaPro Transfers. Wszelkie prawa zastrzeżone.",
    quoteHead: "Rezerwacja NapaPro Transfers",
    enlarge: "Powiększ",
    close: "Zamknij",
    metaTitle: "NapaPro Transfers — Ayia Napa, Protaras i lotniska",
    metaDesc: "Taxi Ayia Napa i transfery Protaras. Prywatny transfer z lotniska Larnaka do Ayia Napa. Flota Mercedes. Rezerwacja WhatsApp.",
  },
  fr: {
    skip: "Aller au contenu",
    region: "Région de Famagouste et Chypre 24/7",
    pill: "Région de Famagouste  |  Service 24/7",
    titleA: "Transferts privés à",
    titleB: "Ayia Napa, Protaras et aéroports",
    lead: "Transferts professionnels avec une flotte Mercedes. Prise en charge depuis Larnaca et Paphos, prix fixe, sans frais cachés.",
    routes: "Taxi Ayia Napa · Transferts Protaras · Aéroport de Larnaca vers Ayia Napa",
    chipSeat: "Sièges enfants",
    chipFlight: "Suivi de vol",
    chipPay: "Carte ou espèces",
    book: "Réserver sur WhatsApp",
    review: "Avis",
    calcKicker: "Vérifier disponibilité et prix",
    pickup: "Prise en charge",
    drop: "Destination",
    pickupPh: "Hôtel, aéroport ou adresse",
    dropPh: "Où voulez-vous aller",
    vehicle: "Véhicule",
    pax: "Passagers",
    bags: "Bagages",
    flight: "Numéro de vol (optionnel)",
    returnTrip: "Ajouter un retour",
    flightPh: "Numéro de vol, si vous l'avez",
    seats: "Sièges bébé",
    priceAsk: "Le prix fixe est confirmé sur WhatsApp.",
    popular: "Destinations populaires",
    trip: "Votre trajet",
    when: "Date",
    timeLabel: "Heure",
    pay: "Paiement",
    cash: "Espèces",
    card: "Carte",
    swap: "Inverser le trajet",
    name: "Nom",
    namePh: "Votre nom",
    schedule: "Vérifier disponibilité et prix",
    bookBig: "Réserver sur WhatsApp",
    fleetKicker: "Notre flotte",
    fleetTitle: "Flotte Mercedes",
    vehicles: { standard: "Taxi standard", comfort: "Comfort", big: "Grand taxi", minivan: "Minivan" },
    whyTitle: "Pourquoi nous",
    why: ["Entreprise fiable", "Véhicules récents", "Flotte Mercedes", "Transfert premium", "Suivi de vol"],
    whyBody: [
      "Transferts confirmés avant votre départ.",
      "Voitures récentes et propres pour l'aéroport.",
      "Berlines E-Class et vans V-Class pour les groupes.",
      "Voiture privée et accueil aux arrivées.",
      "Nous suivons votre vol et ajustons la prise en charge.",
    ],
    galleryKicker: "Galerie",
    galleryTitle: "Photos",
    photo: "Photo de la flotte",
    videoTitle: "Voir la flotte",
    videoLead: "Mercedes, espace bagages et sièges enfants.",
    legalKicker: "Taxi officiel",
    legalTitle: "Voyagez en sécurité, voyagez légal",
    legalBody: "Service de taxi agréé. Cherchez le signe TAXI sur le toit et les plaques jaunes.",
    rateTitle: "Notez NapaPro Transfers sur Google",
    rateBody: "Votre avis aide d'autres voyageurs à trouver un transfert fiable à Chypre.",
    rateCta: "Laisser un avis 5 étoiles",
    faqTitle: "Questions",
    faq: [
      {
        q: "Quel est le prix d'un taxi privé de l'aéroport de Larnaca vers Ayia Napa ou Protaras ?",
        a: "Aéroport de Larnaca vers Ayia Napa : taxi dès €65, grand taxi dès €80. Aéroport de Larnaca vers Protaras : taxi dès €75, grand taxi dès €90. Aéroport de Paphos vers Ayia Napa : taxi dès €180, grand taxi dès €240. Aéroport de Paphos vers Protaras : taxi dès €200, grand taxi dès €260. Le prix fixe exact est confirmé sur WhatsApp avant le trajet, selon l'adresse, les passagers et les bagages. Aucun paiement n'est pris sur ce site.",
      },
      {
        q: "Comment réserver un transfert avec NapaPro Transfers ?",
        a: "Directement par WhatsApp ou téléphone au +357 99 963259. Les transferts réservés fonctionnent 24h/24.",
      },
      {
        q: "Quels moyens de paiement acceptez-vous ?",
        a: "NapaPro Transfers accepte les espèces et la carte.",
      },
      {
        q: "Proposez-vous l'aéroport de Paphos et les longues distances à Chypre ?",
        a: "Oui. Nous faisons des transferts privés réservés entre Ayia Napa, Protaras, l'aéroport de Larnaca (LCA), l'aéroport de Paphos (PFO) et les trajets interurbains à Chypre.",
      },
    ],
    footName: "NapaPro Transfers",
    footBase: "Base : région de Famagouste (Ayia Napa, Protaras, Liopetri, Paralimni). Aéroports Larnaca et Paphos, 24/7.",
    footPhone: "Téléphone et WhatsApp :",
    rights: "© 2026 NapaPro Transfers. Tous droits réservés.",
    quoteHead: "Réservation NapaPro Transfers",
    enlarge: "Agrandir",
    close: "Fermer",
    metaTitle: "NapaPro Transfers — Ayia Napa, Protaras et aéroports",
    metaDesc: "Taxi Ayia Napa et transferts Protaras. Transfert privé de l'aéroport de Larnaca vers Ayia Napa. Flotte Mercedes. Réservation WhatsApp.",
  },
  he: {
    skip: "דלג לתוכן",
    region: "מחוז פמגוסטה וקפריסין 24/7",
    pill: "מחוז פמגוסטה  |  שירות 24/7",
    titleA: "הסעות פרטיות ב",
    titleB: "איה נאפה, פרוטארס ושדות תעופה",
    lead: "הסעות מקצועיות עם צי מרצדס. איסוף מלרנקה ומפאפוס, מחיר קבוע, בלי עמלות נסתרות.",
    routes: "מונית איה נאפה · הסעות פרוטארס · משדה התעופה לרנקה לאיה נאפה",
    chipSeat: "מושבי תינוק",
    chipFlight: "מעקב טיסה",
    chipPay: "כרטיס או מזומן",
    book: "הזמנה ב-WhatsApp",
    review: "ביקורת",
    calcKicker: "בדקו זמינות ומחיר",
    pickup: "נקודת איסוף",
    drop: "יעד",
    pickupPh: "מלון, שדה תעופה או כתובת",
    dropPh: "לאן תרצו לנסוע",
    vehicle: "רכב",
    pax: "נוסעים",
    bags: "מזוודות",
    flight: "מספר טיסה (אופציונלי)",
    returnTrip: "הוסף נסיעת חזור",
    flightPh: "מספר טיסה, אם יש",
    seats: "מושבי תינוק",
    priceAsk: "המחיר הקבוע מאושר ב-WhatsApp.",
    popular: "יעדים פופולריים",
    trip: "הנסיעה שלכם",
    when: "תאריך",
    timeLabel: "שעה",
    pay: "תשלום",
    cash: "מזומן",
    card: "כרטיס",
    swap: "החלף איסוף ויעד",
    name: "שם",
    namePh: "השם שלך",
    schedule: "בדקו זמינות ומחיר",
    bookBig: "הזמנה ב-WhatsApp",
    fleetKicker: "הצי שלנו",
    fleetTitle: "צי מרצדס",
    vehicles: { standard: "מונית סטנדרט", comfort: "Comfort", big: "מונית גדולה", minivan: "מיניוואן" },
    whyTitle: "למה אנחנו",
    why: ["חברה אמינה", "רכבים חדשים", "צי מרצדס", "הסעה פרימיום", "מעקב טיסה"],
    whyBody: [
      "הסעות בהזמנה מראש, מאושרות לפני הנסיעה.",
      "רכבים חדשים ונקיים לשדה התעופה.",
      "סדאן E-Class וואנים V-Class לקבוצות.",
      "רכב פרטי ומפגש בהגעה.",
      "אנחנו עוקבים אחרי הטיסה ומתאימים את האיסוף.",
    ],
    galleryKicker: "גלריה",
    galleryTitle: "תמונות",
    photo: "תמונת צי",
    videoTitle: "ראו את הצי",
    videoLead: "מרצדס, מקום למזוודות וכיסאות בטיחות.",
    legalKicker: "מונית רשמית",
    legalTitle: "סעו בטוח, סעו חוקי",
    legalBody: "שירות מונית מורשה. חפשו שלט TAXI על הגג ולוחיות צהובות.",
    rateTitle: "דרגו את NapaPro Transfers בגוגל",
    rateBody: "המשוב שלכם עוזר לנוסעים אחרים למצוא הסעה אמינה בקפריסין.",
    rateCta: "ביקורת 5 כוכבים",
    faqTitle: "שאלות",
    faq: [
      {
        q: "כמה עולה מונית פרטית משדה התעופה לרנקה לאיה נאפה או לפרוטארס?",
        a: "משדה התעופה לרנקה לאיה נאפה: מונית החל מ־€65, מונית גדולה החל מ־€80. משדה התעופה לרנקה לפרוטארס: מונית החל מ־€75, מונית גדולה החל מ־€90. משדה התעופה פאפוס לאיה נאפה: מונית החל מ־€180, מונית גדולה החל מ־€240. משדה התעופה פאפוס לפרוטארס: מונית החל מ־€200, מונית גדולה החל מ־€260. המחיר הקבוע המדויק מאושר ב-WhatsApp לפני הנסיעה, לפי הכתובת, הנוסעים והמזוודות. אין תשלום באתר הזה.",
      },
      {
        q: "איך מזמינים הסעה ב-NapaPro Transfers?",
        a: "ישירות ב-WhatsApp או בטלפון +357 99 963259. הסעות בהזמנה מראש פועלות 24/7.",
      },
      {
        q: "אילו אמצעי תשלום מתקבלים?",
        a: "NapaPro Transfers מקבל מזומן וכרטיס.",
      },
      {
        q: "האם יש הסעות לשדה התעופה פאפוס וליעדים רחוקים בקפריסין?",
        a: "כן. אנחנו מתמחים בהסעות פרטיות בהזמנה מראש בין איה נאפה, פרוטארס, שדה התעופה לרנקה (LCA), שדה התעופה פאפוס (PFO) ונסיעות בין-עירוניות בכל קפריסין.",
      },
    ],
    footName: "NapaPro Transfers",
    footBase: "בסיס: מחוז פמגוסטה (איה נאפה, פרוטארס, ליופטרי, פרלימני). הסעות מלרנקה ומפאפוס, 24/7.",
    footPhone: "טלפון ו-WhatsApp:",
    rights: "© 2026 NapaPro Transfers. כל הזכויות שמורות.",
    quoteHead: "הזמנת NapaPro Transfers",
    enlarge: "הגדלה",
    close: "סגירה",
    metaTitle: "NapaPro Transfers — איה נאפה, פרוטארס ושדות תעופה",
    metaDesc: "מונית באיה נאפה והסעות לפרוטארס. הסעה פרטית משדה התעופה לרנקה לאיה נאפה. צי מרצדס. הזמנה ב-WhatsApp.",
  },
  de: {
    skip: "Zum Inhalt",
    region: "Region Famagusta & Zypern 24/7",
    pill: "Region Famagusta  |  Service 24/7",
    titleA: "Premium-Transfers in",
    titleB: "Ayia Napa, Protaras und an den Flughäfen",
    lead: "Professionelle Transfers mit Mercedes-Flotte. Abholung von Larnaca und Paphos, Festpreis, keine versteckten Kosten.",
    routes: "Taxi Ayia Napa · Protaras Transfers · Flughafen Larnaca nach Ayia Napa",
    chipSeat: "Kindersitze",
    chipFlight: "Flugüberwachung",
    chipPay: "Karte oder bar",
    book: "Per WhatsApp buchen",
    review: "Bewertung",
    calcKicker: "Verfügbarkeit & Preis prüfen",
    pickup: "Abholung",
    drop: "Ziel",
    pickupPh: "Hotel, Flughafen oder Adresse",
    dropPh: "Wohin möchten Sie",
    vehicle: "Fahrzeug",
    pax: "Personen",
    bags: "Gepäck",
    flight: "Flugnummer (optional)",
    returnTrip: "Rückfahrt hinzufügen",
    flightPh: "Flugnummer, falls vorhanden",
    seats: "Kindersitze",
    priceAsk: "Der Festpreis wird per WhatsApp bestätigt.",
    popular: "Beliebte Ziele",
    trip: "Ihre Fahrt",
    when: "Datum",
    timeLabel: "Uhrzeit",
    pay: "Zahlung",
    cash: "Bar",
    card: "Karte",
    swap: "Abholung und Ziel tauschen",
    name: "Name",
    namePh: "Ihr Name",
    schedule: "Verfügbarkeit & Preis prüfen",
    bookBig: "Per WhatsApp buchen",
    fleetKicker: "Unsere Flotte",
    fleetTitle: "Mercedes-Flotte",
    vehicles: { standard: "Standard-Taxi", comfort: "Comfort", big: "Großes Taxi", minivan: "Minivan" },
    whyTitle: "Warum wir",
    why: ["Zuverlässiges Unternehmen", "Neue Fahrzeuge", "Mercedes-Flotte", "Premium-Transfer", "Flugüberwachung"],
    whyBody: [
      "Vorgebuchte Transfers, vor der Fahrt bestätigt.",
      "Saubere, neue Autos für den Flughafen.",
      "E-Class Limousinen und V-Class Vans für Gruppen.",
      "Privates Auto und Abholung bei der Ankunft.",
      "Wir verfolgen Ihren Flug und passen die Abholung an.",
    ],
    galleryKicker: "Galerie",
    galleryTitle: "Fotos",
    photo: "Flottenfoto",
    videoTitle: "Die Flotte ansehen",
    videoLead: "Mercedes, Gepäckraum und Kindersitze.",
    legalKicker: "Offizielles Taxi",
    legalTitle: "Sicher und legal unterwegs",
    legalBody: "Lizenzierter Taxi-Service. Achten Sie auf das TAXI-Schild und die gelben Kennzeichen.",
    rateTitle: "NapaPro Transfers bei Google bewerten",
    rateBody: "Ihre Bewertung hilft anderen, einen zuverlässigen Transfer auf Zypern zu finden.",
    rateCta: "5-Sterne-Bewertung",
    faqTitle: "Fragen",
    faq: [
      {
        q: "Was kostet ein privates Taxi vom Flughafen Larnaca nach Ayia Napa oder Protaras?",
        a: "Flughafen Larnaca nach Ayia Napa: Taxi ab €65, großes Taxi ab €80. Flughafen Larnaca nach Protaras: Taxi ab €75, großes Taxi ab €90. Flughafen Paphos nach Ayia Napa: Taxi ab €180, großes Taxi ab €240. Flughafen Paphos nach Protaras: Taxi ab €200, großes Taxi ab €260. Der genaue Festpreis wird vor der Fahrt per WhatsApp bestätigt, je nach Adresse, Personen und Gepäck. Auf dieser Seite wird nicht bezahlt.",
      },
      {
        q: "Wie buche ich einen Transfer bei NapaPro Transfers?",
        a: "Direkt per WhatsApp oder Telefon unter +357 99 963259. Vorgebuchte Transfers laufen rund um die Uhr.",
      },
      {
        q: "Welche Zahlungsarten werden akzeptiert?",
        a: "NapaPro Transfers akzeptiert Barzahlung und Karte.",
      },
      {
        q: "Gibt es Transfers zum Flughafen Paphos und Langstrecken auf Zypern?",
        a: "Ja. Wir sind auf vorgebuchte Privattransfers zwischen Ayia Napa, Protaras, Flughafen Larnaca (LCA), Flughafen Paphos (PFO) und Fernstrecken auf Zypern spezialisiert.",
      },
    ],
    footName: "NapaPro Transfers",
    footBase: "Basis: Region Famagusta (Ayia Napa, Protaras, Liopetri, Paralimni). Flughäfen Larnaca & Paphos, 24/7.",
    footPhone: "Telefon & WhatsApp:",
    rights: "© 2026 NapaPro Transfers. Alle Rechte vorbehalten.",
    quoteHead: "Buchung NapaPro Transfers",
    enlarge: "Vergrößern",
    close: "Schließen",
    metaTitle: "NapaPro Transfers — Ayia Napa, Protaras & Flughäfen",
    metaDesc: "Taxi Ayia Napa und Protaras Transfers. Privater Transfer vom Flughafen Larnaca nach Ayia Napa. Mercedes-Flotte. Buchung per WhatsApp.",
  },
} as const;

const reviewLine: Record<Lang, (n: number) => string> = {
  en: (n) => (n === 1 ? "1 Google review" : `${n} Google reviews`),
  el: (n) => (n === 1 ? "1 κριτική στο Google" : `${n} κριτικές στο Google`),
  pl: (n) => (n === 1 ? "1 opinia w Google" : `${n} opinii w Google`),
  fr: (n) => (n === 1 ? "1 avis Google" : `${n} avis Google`),
  he: (n) => (n === 1 ? "ביקורת אחת בגוגל" : `${n} ביקורות בגוגל`),
  de: (n) => (n === 1 ? "1 Google-Bewertung" : `${n} Google-Bewertungen`),
};


const estimateLabel: Record<Lang, string> = {
  en: "Estimated price for your route",
  el: "Εκτιμώμενη τιμή για τη διαδρομή σας",
  pl: "Szacunkowa cena za Twoją trasę",
  fr: "Prix estimé pour votre trajet",
  he: "מחיר משוער למסלול שלך",
  de: "Geschätzter Preis für Ihre Strecke",
};

// Every Ayia Napa / Protaras area, beach, street and hotel name we can list,
// so a customer typing only "Alion Hotel" or "Nissi Beach" still gets a price.
const AYIA_PLACES = [
  "ayia napa", "agia napa", "αγια ναπ", "איה נאפה", "5330", "5340", "5341", "5343",
  // areas, beaches, streets
  "nissi", "makronissos", "macronissos", "makronisos", "kryo nero", "kryou nerou",
  "grecian bay", "grecian sands", "sandy bay", "ayia napa marina", "napa marina",
  "ayia thekla", "agia thekla", "konnos", "cape greco", "cavo greco", "kavo greko",
  "limanaki", "pernera beach ayia", "vathia gonia", "glyki nero", "pantachou",
  "bar street", "ayia napa harbour", "ayia napa harbor", "ayia napa square",
  "archbishop makarios", "makariou avenue ayia", "1st october street",
  // hotels and apartments
  "adams beach", "alion", "amanti", "amarande", "aeneas", "mare village ayia",
  "chrysomare", "grecian bay hotel", "nissiblu", "olympic lagoon", "vassos nissi",
  "asterias beach", "dome beach", "faros hotel", "florida hotel", "freij", "ramada ayia",
  "melissi", "napa plaza", "nelia", "nestor", "nissiana", "okeanos", "pavlonapa",
  "pavlo napa", "sancta napa", "sungarden", "the nines", "tofinis", "amethyst napa",
  "anesis", "anonymous beach", "christofinia", "corfu hotel", "eleana", "limanaki beach",
  "margadina", "marina hotel ayia", "napa jay", "napa mermaid", "new famagusta",
  "nicolas color", "nicholas color", "piere anne", "piere-anne", "seasons hotel ayia",
  "stamatia", "sun n blue", "tasia maris", "chrysland", "cornelia hotel", "fedrania",
  "kkaras", "olympic bay", "pambos napa", "napasol", "blue harbour boutique",
  "marenapa", "river rock hotel", "euronapa", "evabelle", "loutsiana", "melpo",
  "mon repos", "sunwing sandy", "a. maos", "alexia hotel", "androthea", "anthea hotel",
  "aphelandra", "christabelle", "cosmelenia", "eligonia", "florence apartments ayia",
  "green bungalows", "kaos hotel", "konnos bay hotel", "lantiana napa", "liquid hotel",
  "macronissos village", "napa prince", "paul marie", "pavlinia", "petrosana",
  "philippiana", "senator hotel", "tsokkos holiday", "agrino", "carina hotel ayia",
  "rio napa", "aya resort", "so nice beach", "aketea", "aktea beach", "nissilant",
  "napa suites", "sunprime ayia", "sunprime napa",
];

const PROTARAS_PLACES = [
  "protaras", "protara avenue", "protara ave", "paralimni", "παραλιμν", "πρωταρ", "פרוטארס", "5296", "5311", "5312", "5313", "5314",
  // areas and beaches
  "fig tree bay", "pernera", "kapparis", "agia triada", "ayia triada", "konnos bay protaras",
  "green bay", "sandy bay protaras", "vrissoudia", "kalamies", "louma beach",
  "ellines beach", "minas beach", "glyfades", "nissia beach protaras",
  // hotels and apartments
  "capo bay", "sunrise pearl", "sunrise jade", "sunrise beach", "sunrise gardens",
  "sunrise emerald", "vrissiana", "vrissaki", "constantinos the great", "king jason protaras",
  "iliada beach", "vangelis hotel", "odessa beach", "silver sands", "flamingo paradise",
  "blue ivy", "protaras plaza", "chrystalla", "andreotis", "happy days protaras",
  "lantiana gardens", "melini hotel", "nausicaa", "astreas", "alva hotel",
  "adelais bay", "amore protaras", "anais bay", "anastasia beach", "antigoni hotel",
  "aqua blue", "bohemian gardens", "cavo maris", "cavo zoe", "crystal springs",
  "golden coast", "kapetanios bay", "kokkinos boutique", "leonardo crystal cove",
  "livas hotel", "louis althea", "st. elias resort", "st elias resort", "malama beach",
  "mandalena", "mandali hotel", "maris grand", "marlita beach", "myroandrou",
  "narcissos waterpark", "papantonia", "pernera beach hotel", "seagull hotel",
  "smartline protaras", "sun palace protaras", "sunprime protaras", "tetyk",
  "toxotis", "tsokkos gardens", "tsokkos protaras", "windmills hotel",
  "captain pier", "captain karas", "papouis protaras", "infinity blu",
  "anastasia hotel pernera", "maricosta", "adelais", "golden star protaras",
  "evalena beach", "althea beach", "crystal cove",
];

function placeKind(text: string): "larnaca" | "paphos" | "ayia" | "protaras" | null {
  const t = text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  if (/larnaca|larnaka|λαρνακ|לרנקה/.test(t)) return "larnaca";
  if (/paphos|pafos|παφ|פאפוס/.test(t)) return "paphos";
  if (AYIA_PLACES.some((p) => t.includes(p))) return "ayia";
  if (PROTARAS_PLACES.some((p) => t.includes(p))) return "protaras";
  return null;
}

function routePrice(pickup: string, dest: string): { taxi: number; bigTaxi: number } | null {
  const a = placeKind(pickup);
  const b = placeKind(dest);
  if (!a || !b || a === b) return null;
  const key = [a, b].sort().join("-");
  const prices: Record<string, { taxi: number; bigTaxi: number }> = {
    "ayia-larnaca": { taxi: 65, bigTaxi: 80 },
    "larnaca-protaras": { taxi: 75, bigTaxi: 90 },
    "ayia-paphos": { taxi: 180, bigTaxi: 240 },
    "paphos-protaras": { taxi: 200, bigTaxi: 260 },
  };
  return prices[key] ?? null;
}

type GeoPlace = { label: string; kind: "ayia" | "protaras" | null };

function classifyGeo(item: {
  lat?: string;
  lon?: string;
  display_name?: string;
  address?: Record<string, string>;
}): "ayia" | "protaras" | null {
  const a = item.address ?? {};
  const text = [a.town, a.city, a.municipality, a.county, a.village, a.suburb, item.display_name]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  if (/αγια ναπ|αγία νάπ|ayia napa|agia napa/.test(text)) return "ayia";
  if (/παραλιμν|paralimni|protaras|πρωταρ/.test(text)) return "protaras";
  const pc = a.postcode ?? "";
  if (["5330", "5340", "5341", "5343"].includes(pc)) return "ayia";
  if (["5296", "5311", "5312", "5313", "5314"].includes(pc)) return "protaras";
  const lat = Number(item.lat);
  const lon = Number(item.lon);
  if (lat >= 34.94 && lat <= 35.09 && lon >= 33.93 && lon <= 34.1) {
    return lat >= 35.005 ? "protaras" : "ayia";
  }
  return null;
}

async function searchPlaces(query: string): Promise<GeoPlace[]> {
  const url =
    "https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=5" +
    "&countrycodes=cy&viewbox=33.9,35.15,34.15,34.9&q=" +
    encodeURIComponent(query);
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (!res.ok) return [];
  const data = (await res.json()) as Array<{
    name?: string;
    display_name?: string;
    lat?: string;
    lon?: string;
    address?: Record<string, string>;
  }>;
  return data.map((item) => ({
    label: (item.display_name ?? item.name ?? query).split(",").slice(0, 3).join(","),
    kind: classifyGeo(item),
  }));
}

function waLink(text: string) {
  return `${WA_BASE}?text=${encodeURIComponent(text)}`;
}

function openWhatsApp(text: string) {
  const url = waLink(text);
  const mobile = window.matchMedia("(pointer: coarse)").matches;
  if (mobile) {
    window.location.assign(url);
    return;
  }
  const opened = window.open(url, "_blank", "noopener,noreferrer");
  if (!opened) window.location.assign(url);
}

export function Site({ initialLang = "en" }: { initialLang?: SiteLang } = {}) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const [pickup, setPickup] = useState("");
  const [dest, setDest] = useState("");
  const [name, setName] = useState("");
  const [whenDate, setWhenDate] = useState("");
  const [whenTime, setWhenTime] = useState("");
  const [pay, setPay] = useState<"cash" | "card">("cash");
  const [pax, setPax] = useState(1);
  const [bags, setBags] = useState(0);
  const [flight, setFlight] = useState("");
  const [seats, setSeats] = useState(0);
  const [returnTrip, setReturnTrip] = useState(false);
  const [returnDate, setReturnDate] = useState("");
  const [returnTime, setReturnTime] = useState("");
  const [shot, setShot] = useState<number | "legal" | null>(null);
  const [google, setGoogle] = useState<GoogleRating | null>(null);
  const [mapSrc, setMapSrc] = useState("");
  const [suggest, setSuggest] = useState<{ field: "pickup" | "dest"; items: GeoPlace[] } | null>(null);
  const [geoKind, setGeoKind] = useState<{ text: string; kind: "ayia" | "protaras" } | null>(null);
  const t = ui[lang];


  useEffect(() => {
    let active = true;
    getGoogleRating()
      .then((data) => {
        if (active) setGoogle(data);
      })
      .catch(() => {
        if (active) setGoogle(null);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "he" ? "he" : lang;
    document.documentElement.dir = lang === "he" ? "rtl" : "ltr";
  }, [lang]);

  useEffect(() => {
    const from = pickup.trim();
    const to = dest.trim();
    if (from.length < 3 || to.length < 3) {
      setMapSrc("");
      return;
    }
    const timer = window.setTimeout(() => {
      const hl = lang === "el" ? "el" : lang === "he" ? "iw" : lang;
      setMapSrc(
        `https://maps.google.com/maps?saddr=${encodeURIComponent(from)}&daddr=${encodeURIComponent(to)}&dirflg=d&output=embed&hl=${hl}`,
      );
    }, 700);
    return () => window.clearTimeout(timer);
  }, [pickup, dest, lang]);

  // Live place search: any address, villa or hotel in Cyprus can be found,
  // so the price shows even for places that are not in the built-in lists.
  useEffect(() => {
    const known = routePrice(pickup, dest);
    if (known) return;
    const a = placeKind(pickup);
    const b = placeKind(dest);
    const unknown =
      (a === "larnaca" || a === "paphos") && !b && dest.trim().length >= 4
        ? dest.trim()
        : (b === "larnaca" || b === "paphos") && !a && pickup.trim().length >= 4
          ? pickup.trim()
          : null;
    if (!unknown) return;
    let active = true;
    const timer = window.setTimeout(() => {
      searchPlaces(unknown)
        .then((items) => {
          const hit = items.find((i) => i.kind);
          if (active && hit?.kind) setGeoKind({ text: unknown, kind: hit.kind });
        })
        .catch(() => {});
    }, 600);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [pickup, dest]);

  function onPlaceInput(field: "pickup" | "dest", value: string) {
    if (field === "pickup") setPickup(value);
    else setDest(value);
    if (value.trim().length < 3 || placeKind(value)) {
      setSuggest(null);
      return;
    }
    window.setTimeout(() => {
      searchPlaces(value.trim())
        .then((items) => {
          if (items.length) setSuggest({ field, items });
        })
        .catch(() => {});
    }, 450);
  }

  function pickSuggestion(field: "pickup" | "dest", item: GeoPlace) {
    if (field === "pickup") setPickup(item.label);
    else setDest(item.label);
    if (item.kind) setGeoKind({ text: item.label, kind: item.kind });
    setSuggest(null);
  }

  function chooseLang(next: Lang) {
    localStorage.setItem(LANG_KEY, next);
    window.location.assign(localizedPath(next, null));
  }

  function bump(kind: "pax" | "bags" | "seats", dir: -1 | 1) {
    if (kind === "pax") setPax((n) => Math.min(8, Math.max(1, n + dir)));
    else if (kind === "bags") setBags((n) => Math.min(12, Math.max(0, n + dir)));
    else setSeats((n) => Math.min(3, Math.max(0, n + dir)));
  }

  function swapEnds() {
    setPickup(dest);
    setDest(pickup);
  }

  const estimate =
    routePrice(pickup, dest) ??
    (geoKind && (geoKind.text === pickup.trim() || geoKind.text === dest.trim())
      ? routePrice(
          placeKind(pickup) ? pickup : geoKind.kind === "ayia" ? "Ayia Napa" : "Protaras",
          placeKind(dest) ? dest : geoKind.kind === "ayia" ? "Ayia Napa" : "Protaras",
        )
      : null);

  const message = [
    "NapaPro Transfers booking",
    `Name: ${name.trim()}`,
    `Pickup: ${pickup.trim()}`,
    `Destination: ${dest.trim()}`,
    `Date: ${whenDate}`,
    `Time: ${whenTime}`,
    `Passengers: ${pax}`,
    `Luggage: ${bags}`,
    `Baby seats: ${seats}`,
    `Flight: ${flight.trim() || "-"}`,
    `Payment: ${pay === "card" ? "Card" : "Cash"}`,
    ...(estimate ? [`Estimated price: taxi from €${estimate.taxi}, big taxi from €${estimate.bigTaxi}`] : []),
    ...(returnTrip ? [`Return date: ${returnDate}`, `Return time: ${returnTime}`] : []),
  ].join("\n");

  const field =
    "mt-1 w-full min-w-0 rounded-xl border border-line bg-ink px-3 py-3 text-base font-normal normal-case tracking-normal text-cream outline-none [color-scheme:dark] placeholder:text-inksoft";

  return (
    <div className="min-h-svh bg-ink text-cream" dir={lang === "he" ? "rtl" : "ltr"}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-gold focus:px-4 focus:py-2 focus:text-ink"
      >
        {t.skip}
      </a>

      <SiteHeader lang={lang} onLang={chooseLang} home />

      <main id="main">
        <section id="top" className="mx-auto max-w-5xl px-4 py-6 md:py-10">
          <figure className="overflow-hidden rounded-3xl border border-line">
            <img
              src="/fleet/seaside.jpg"
              alt="Mercedes taxi Ayia Napa and Protaras, private airport transfers in Cyprus"
              width="1600"
              height="1067"
              fetchPriority="high"
              decoding="async"
              className="aspect-[4/3] w-full object-cover object-[32%_center] md:aspect-[21/9]"
            />
          </figure>
          <div className="mt-8 grid gap-8 md:grid-cols-2 md:items-start">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1.5 text-xs text-mist">
              <MapPin className="size-3.5 text-gold" aria-hidden="true" />
              {t.pill}
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              {t.titleA}{" "}
              <span className="text-gold">{t.titleB}</span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-mist md:text-base">{t.lead}</p>
            <ul className="mt-5 flex flex-wrap gap-2 text-sm">
              <li className="inline-flex items-center gap-2 rounded-xl border border-line bg-panel px-3 py-2">
                <Baby className="size-4 text-gold" aria-hidden="true" />
                {t.chipSeat}
              </li>
              <li className="inline-flex items-center gap-2 rounded-xl border border-line bg-panel px-3 py-2">
                <Plane className="size-4 text-gold" aria-hidden="true" />
                {t.chipFlight}
              </li>
              <li className="inline-flex items-center gap-2 rounded-xl border border-line bg-panel px-3 py-2">
                <CreditCard className="size-4 text-gold" aria-hidden="true" />
                {t.chipPay}
              </li>
            </ul>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href="#fare"
                className="inline-flex h-12 items-center justify-center gap-2 bg-gold px-5 text-sm font-semibold text-ink"
              >
                <Calendar className="size-4" aria-hidden="true" />
                {t.schedule}
              </a>
              <a
                href={GOOGLE_REVIEW}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 border border-line bg-panel px-5 text-sm"
              >
                <Star className="size-4 text-gold" aria-hidden="true" />
                {t.review}
              </a>
            </div>
          </div>

          <form
            id="fare"
            className="min-w-0 scroll-mt-24 rounded-3xl border border-line bg-panel p-4 sm:p-5"
            onSubmit={(e) => {
              e.preventDefault();
              const form = e.currentTarget;
              if (!form.checkValidity()) {
                form.reportValidity();
                const bad = form.querySelector(":invalid");
                if (bad instanceof HTMLElement) bad.scrollIntoView({ block: "center", behavior: "smooth" });
                return;
              }
              openWhatsApp(message);
            }}
          >
            <h2 className="text-lg font-semibold">{t.calcKicker}</h2>
            {mapSrc ? (
              <div className="mt-4 overflow-hidden rounded-2xl border border-line">
                <iframe title={t.trip} src={mapSrc} className="h-44 w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </div>
            ) : null}
            <div className="mt-4 rounded-2xl border border-line p-3">
              <p className="text-[11px] font-medium uppercase tracking-widest text-gold">{t.trip}</p>
              <label className="mt-3 block text-[11px] font-medium uppercase tracking-widest text-mist">
                {t.pickup}
                <input
                  className={field}
                  required
                  autoComplete="off"
                  enterKeyHint="next"
                  value={pickup}
                  placeholder={t.pickupPh}
                  onChange={(e) => onPlaceInput("pickup", e.target.value)}
                />
              </label>
              {suggest?.field === "pickup" ? (
                <div className="mt-2 overflow-hidden rounded-xl border border-line">
                  {suggest.items.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      className="block w-full bg-ink px-3 py-2.5 text-left text-sm text-cream"
                      onClick={() => pickSuggestion("pickup", item)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              ) : null}
              <button
                type="button"
                className="mx-auto mt-3 flex size-11 items-center justify-center rounded-full border border-gold text-gold"
                aria-label={t.swap}
                onClick={swapEnds}
              >
                <ArrowLeftRight className="size-4" aria-hidden="true" />
              </button>
              <label className="mt-3 block text-[11px] font-medium uppercase tracking-widest text-mist">
                {t.drop}
                <input
                  className={field}
                  required
                  autoComplete="off"
                  enterKeyHint="next"
                  value={dest}
                  placeholder={t.dropPh}
                  onChange={(e) => onPlaceInput("dest", e.target.value)}
                />
              </label>
              {suggest?.field === "dest" ? (
                <div className="mt-2 overflow-hidden rounded-xl border border-line">
                  {suggest.items.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      className="block w-full bg-ink px-3 py-2.5 text-left text-sm text-cream"
                      onClick={() => pickSuggestion("dest", item)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              ) : null}
              <div className="mt-3 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
                <label className="block text-[11px] font-medium uppercase tracking-widest text-mist">
                  {t.when}
                  <input className={field} required type="date" value={whenDate} onChange={(e) => setWhenDate(e.target.value)} />
                </label>
                <label className="block text-[11px] font-medium uppercase tracking-widest text-mist">
                  {t.timeLabel}
                  <input className={field} required type="time" value={whenTime} onChange={(e) => setWhenTime(e.target.value)} />
                </label>
              </div>
            </div>
            <label className="mt-4 flex cursor-pointer items-center gap-3 text-sm">
              <input
                type="checkbox"
                className="size-5 accent-[#f5c400]"
                checked={returnTrip}
                onChange={(e) => setReturnTrip(e.target.checked)}
              />
              {t.returnTrip}
            </label>
            {returnTrip ? (
              <div className="mt-3 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
                <label className="block text-[11px] font-medium uppercase tracking-widest text-mist">
                  {t.when}
                  <input className={field} required type="date" value={returnDate} onChange={(e) => setReturnDate(e.target.value)} />
                </label>
                <label className="block text-[11px] font-medium uppercase tracking-widest text-mist">
                  {t.timeLabel}
                  <input className={field} required type="time" value={returnTime} onChange={(e) => setReturnTime(e.target.value)} />
                </label>
              </div>
            ) : null}
            <p className="mt-4 text-[11px] font-medium uppercase tracking-widest text-mist">{t.popular}</p>
            <div className="mt-2 flex min-w-0 flex-wrap gap-2 pb-1">
              {spots[lang].map((place) => (
                <button
                  key={place}
                  type="button"
                  className={
                    dest === place
                      ? "h-10 rounded-full bg-gold px-3 text-sm font-semibold text-ink"
                      : "h-10 rounded-full border border-line px-3 text-sm"
                  }
                  onClick={() => setDest(place)}
                >
                  {place}
                </button>
              ))}
            </div>
            <label className="mt-4 block text-[11px] font-medium uppercase tracking-widest text-mist">
              {t.name}
              <input className={field} required autoComplete="name" enterKeyHint="next" value={name} placeholder={t.namePh} onChange={(e) => setName(e.target.value)} />
            </label>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <Counter label={t.pax} value={pax} onChange={(dir) => bump("pax", dir)} />
              <Counter label={t.bags} value={bags} onChange={(dir) => bump("bags", dir)} />
            </div>
            <label className="mt-4 block border-t border-line pt-4 text-[11px] font-medium uppercase tracking-widest text-mist">
              {t.flight}
              <input className={field} value={flight} placeholder={t.flightPh} onChange={(e) => setFlight(e.target.value)} />
            </label>
            <div className="mt-3">
              <Counter label={t.seats} value={seats} onChange={(dir) => bump("seats", dir)} />
            </div>
            <p className="mt-4 text-[11px] font-medium uppercase tracking-widest text-mist">{t.pay}</p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {(["cash", "card"] as const).map((id) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={pay === id}
                  className={pay === id ? "h-11 rounded-xl bg-gold text-sm font-semibold text-ink" : "h-11 rounded-xl border border-line text-sm"}
                  onClick={() => setPay(id)}
                >
                  {id === "cash" ? t.cash : t.card}
                </button>
              ))}
            </div>
            {estimate ? (
              <div className="mt-4 rounded-2xl border border-gold/50 bg-ink p-4" aria-live="polite">
                <p className="text-[11px] font-medium uppercase tracking-widest text-gold">{estimateLabel[lang]}</p>
                <p className="mt-2 text-base">
                  {priceCopy[lang].taxi} {priceCopy[lang].from} <span className="font-semibold text-gold">€{estimate.taxi}</span>
                  {" · "}
                  {priceCopy[lang].bigTaxi} {priceCopy[lang].from} <span className="font-semibold text-gold">€{estimate.bigTaxi}</span>
                </p>
              </div>
            ) : null}
            <p className="mt-3 text-xs leading-relaxed text-inksoft">{t.priceAsk}</p>
            <button type="submit" className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 bg-gold text-base font-semibold text-ink">
              <MessageCircle className="size-4" aria-hidden="true" />
              {t.bookBig}
            </button>
          </form>
          </div>
        </section>

        <section id="prices" className="scroll-mt-24 border-t border-line">
          <div className="mx-auto max-w-5xl px-4 py-14">
            <h2 className="text-center text-3xl font-semibold">{priceCopy[lang].title}</h2>
            <div className="mt-8 overflow-x-auto rounded-3xl border border-line bg-panel">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead>
                  <tr className="border-b border-line text-xs uppercase tracking-widest text-mist">
                    <th scope="col" className="px-5 py-4 font-medium">{priceCopy[lang].route}</th>
                    <th scope="col" className="px-5 py-4 font-medium">{priceCopy[lang].taxi}</th>
                    <th scope="col" className="px-5 py-4 font-medium">{priceCopy[lang].bigTaxi}</th>
                  </tr>
                </thead>
                <tbody>
                  {transferPages
                    .filter((item) => item.prices)
                    .map((item) => (
                      <tr key={item.slug} className="border-b border-line last:border-b-0">
                        <th scope="row" className="px-5 py-4 font-semibold">
                          <a href={localizedPath(lang, item.slug)} className="hover:text-gold">
                            {routeLabel(item.slug, lang, item.h1)}
                          </a>
                          <span className="mt-0.5 block text-xs font-normal text-mist">{item.distance}</span>
                        </th>
                        <td className="px-5 py-4">
                          {priceCopy[lang].from} <span className="text-base font-semibold text-gold">€{item.prices?.taxi}</span>
                        </td>
                        <td className="px-5 py-4">
                          {priceCopy[lang].from} <span className="text-base font-semibold text-gold">€{item.prices?.bigTaxi}</span>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
            <p className="mx-auto mt-4 max-w-xl text-center text-sm leading-relaxed text-mist">{priceCopy[lang].note}</p>
          </div>
        </section>

        <section id="routes" className="border-t border-line">
          <div className="mx-auto max-w-5xl px-4 py-14">
            <h2 className="text-center text-3xl font-semibold">{localHeading[lang]}</h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {localPages.map((item) => (
                <li key={item.slug}>
                  <a href={localizedPath(lang, item.slug)} className="block rounded-3xl border border-line bg-panel px-5 py-5">
                    <span className="block text-base font-semibold">{routeLabel(item.slug, lang, item.h1)}</span>
                    <span className="mt-1 block text-sm text-mist">
                      {item.slug === "taxi-ayia-napa"
                        ? `${priceCopy[lang].taxi} Larnaca Airport ${priceCopy[lang].from} €65 · Paphos Airport ${priceCopy[lang].from} €180`
                        : `${priceCopy[lang].taxi} Larnaca Airport ${priceCopy[lang].from} €75 · Paphos Airport ${priceCopy[lang].from} €200`}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <h2 className="mt-12 text-center text-3xl font-semibold">{routeHeading[lang]}</h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {transferPages.map((item) => (
                <li key={item.slug}>
                  <a href={localizedPath(lang, item.slug)} className="block rounded-3xl border border-line bg-panel px-5 py-5">
                    <span className="block text-base font-semibold">{routeLabel(item.slug, lang, item.h1)}</span>
                    <span className="mt-1 block text-sm text-mist">
                      {item.distance}
                      {routeContent[item.slug] ? ` · ${routeContent[item.slug].duration}` : ""}
                      {item.prices
                        ? ` · ${priceCopy[lang].taxi} ${priceCopy[lang].from} €${item.prices.taxi} · ${priceCopy[lang].bigTaxi} ${priceCopy[lang].from} €${item.prices.bigTaxi}`
                        : ""}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="why" className="border-t border-line">
          <div className="mx-auto max-w-5xl px-4 py-14">
            <h2 className="text-center text-3xl font-semibold">{t.whyTitle}</h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {t.why.map((label, i) => {
                const Icon = whyIcons[i] ?? ShieldCheck;
                return (
                  <li key={label} className="rounded-3xl border border-line bg-panel p-4">
                    <Icon className="size-5 text-gold" aria-hidden="true" />
                    <h3 className="mt-3 text-base font-semibold leading-snug">{label}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-mist">{t.whyBody[i]}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section id="fleet" className="border-t border-line">
          <div className="mx-auto max-w-5xl px-4 py-14">
            <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-gold">{t.fleetKicker}</p>
            <h2 className="mt-2 text-center text-3xl font-semibold md:text-4xl">{t.videoTitle}</h2>
            <p className="mx-auto mt-3 max-w-md text-center text-sm text-mist">{t.videoLead}</p>
            <video
              className="mx-auto mt-8 aspect-[9/16] w-full max-w-sm rounded-3xl bg-black object-cover"
              controls
              playsInline
              preload="metadata"
              poster="/fleet/havana.jpg"
            >
              <source src="/fleet/promo.mp4" type="video/mp4" />
            </video>
            <h2 className="mt-14 text-center text-3xl font-semibold md:text-4xl">{t.fleetTitle}</h2>
            <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
              {photos.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  className="overflow-hidden rounded-2xl"
                  onClick={() => setShot(i)}
                  aria-label={t.enlarge}
                >
                  <img src={src} alt={photoAlts[lang][i]} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="official" className="border-t border-line">
          <div className="mx-auto grid max-w-5xl items-center gap-8 px-4 py-14 md:grid-cols-[1fr_280px]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{t.legalKicker}</p>
              <h2 className="mt-2 text-3xl font-semibold md:text-4xl">{t.legalTitle}</h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-mist">{t.legalBody}</p>
            </div>
            <button type="button" className="overflow-hidden rounded-2xl" onClick={() => setShot("legal")} aria-label={t.enlarge}>
              <img src="/fleet/official-taxi.jpg" alt={t.legalTitle} loading="lazy" decoding="async" className="w-full object-cover" />
            </button>
          </div>
        </section>

        <section className="border-t border-line">
          <div className="mx-auto max-w-xl px-4 py-14 text-center">
            <div className="rounded-3xl border border-line bg-panel px-6 py-10">
              <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-gold text-2xl font-semibold text-ink">G</span>
              {google ? (
                <>
                  <p className="mt-4 text-4xl font-semibold">{google.rating.toFixed(1)}</p>
                  <p className="mt-2 flex justify-center gap-1 text-gold" aria-hidden="true">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="size-5" fill={star <= Math.round(google.rating) ? "currentColor" : "none"} />
                    ))}
                  </p>
                  <p className="mt-2 text-sm text-mist">{reviewLine[lang](google.count)}</p>
                </>
              ) : (
                <p className="mt-4 text-sm text-mist">Google</p>
              )}
              <h2 className="mt-2 text-2xl font-semibold">{t.rateTitle}</h2>
              <p className="mt-3 text-sm leading-relaxed text-mist">{t.rateBody}</p>
              <a
                href={GOOGLE_REVIEW}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex h-12 items-center justify-center gap-2 bg-gold px-5 text-sm font-semibold text-ink"
              >
                <Star className="size-4" aria-hidden="true" />
                {t.rateCta}
              </a>
            </div>
          </div>
        </section>
      </main>

      <section id="faq" className="border-t border-line">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-center text-3xl font-semibold">{t.faqTitle}</h2>
          <div className="mt-8 space-y-3">
            {t.faq.map((item) => (
              <details key={item.q} className="group rounded-3xl border border-line bg-panel">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 p-5 text-base font-semibold [&::-webkit-details-marker]:hidden">
                  <span>{item.q}</span>
                  <Plus className="size-5 shrink-0 text-gold group-open:hidden" aria-hidden="true" />
                  <Minus className="hidden size-5 shrink-0 text-gold group-open:block" aria-hidden="true" />
                </summary>
                <p className="px-5 pb-5 text-sm leading-relaxed text-mist">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter lang={lang} home />
      <StickyContact lang={lang} />

      {shot !== null ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setShot(null)}
          role="dialog"
          aria-modal="true"
          aria-label={t.photo}
        >
          <button type="button" className="absolute right-4 top-4 h-11 rounded-lg border border-line px-4 text-sm" onClick={() => setShot(null)}>
            {t.close}
          </button>
          <img
            src={shot === "legal" ? "/fleet/official-taxi.jpg" : photos[shot]}
            alt={shot === "legal" ? t.legalTitle : photoAlts[lang][shot]}
            className="max-h-[85svh] max-w-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      ) : null}
    </div>
  );
}

function Counter({ label, value, onChange }: { label: string; value: number; onChange: (dir: -1 | 1) => void }) {
  return (
    <div>
      <p className="text-[11px] font-medium uppercase tracking-widest text-mist">{label}</p>
      <div className="mt-1 flex h-12 items-center justify-between rounded-xl border border-line bg-ink px-2">
        <button type="button" className="flex size-11 items-center justify-center" aria-label="-1" onClick={() => onChange(-1)}>
          <Minus className="size-4" />
        </button>
        <span className="text-base font-semibold">{value}</span>
        <button type="button" className="flex size-11 items-center justify-center" aria-label="+1" onClick={() => onChange(1)}>
          <Plus className="size-4" />
        </button>
      </div>
    </div>
  );
}
