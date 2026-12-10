export type TransferPage = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  from: string;
  to: string;
  distance: string;
  time: string;
  prices: boolean;
};

export const transferPages: TransferPage[] = [
  {
    slug: "larnaca-airport-to-ayia-napa",
    title: "Larnaca Airport to Ayia Napa Taxi | Private Transfer",
    description:
      "Private taxi from Larnaca Airport (LCA) to Ayia Napa. About 45 km, usually 40–50 minutes. Mercedes fleet. Price confirmed on WhatsApp +357 99963259.",
    h1: "Larnaca Airport to Ayia Napa",
    from: "Larnaca Airport (LCA)",
    to: "Ayia Napa",
    distance: "about 45 km",
    time: "usually 40–50 minutes",
    prices: true,
  },
  {
    slug: "larnaca-airport-to-protaras",
    title: "Larnaca Airport to Protaras Taxi | Private Transfer",
    description:
      "Private taxi from Larnaca Airport (LCA) to Protaras. About 60 km, usually 50–60 minutes. Mercedes fleet. Price confirmed on WhatsApp +357 99963259.",
    h1: "Larnaca Airport to Protaras",
    from: "Larnaca Airport (LCA)",
    to: "Protaras",
    distance: "about 60 km",
    time: "usually 50–60 minutes",
    prices: true,
  },
  {
    slug: "paphos-airport-to-ayia-napa",
    title: "Paphos Airport to Ayia Napa Taxi | Private Transfer",
    description:
      "Private long-distance taxi from Paphos Airport (PFO) to Ayia Napa. About 150 km, usually 1 hour 45 minutes to 2 hours. Book on WhatsApp +357 99963259.",
    h1: "Paphos Airport to Ayia Napa",
    from: "Paphos Airport (PFO)",
    to: "Ayia Napa",
    distance: "about 150 km",
    time: "usually 1 hour 45 minutes to 2 hours",
    prices: false,
  },
  {
    slug: "paphos-airport-to-protaras",
    title: "Paphos Airport to Protaras Taxi | Private Transfer",
    description:
      "Private long-distance taxi from Paphos Airport (PFO) to Protaras. About 160 km, usually around 2 hours. Book on WhatsApp +357 99963259.",
    h1: "Paphos Airport to Protaras",
    from: "Paphos Airport (PFO)",
    to: "Protaras",
    distance: "about 160 km",
    time: "usually around 2 hours",
    prices: false,
  },
];

export function transferBySlug(slug: string) {
  const page = transferPages.find((item) => item.slug === slug);
  if (!page) throw new Error(`Unknown transfer page: ${slug}`);
  return page;
}

export function transferUrl(slug: string) {
  return `https://napaprotransfer.com/${slug}`;
}
