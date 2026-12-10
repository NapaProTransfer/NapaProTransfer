export type TransferPage = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  from: string;
  to: string;
  distance: string;
};

export const transferPages: TransferPage[] = [
  {
    slug: "larnaca-airport-to-ayia-napa",
    title: "Larnaca Airport to Ayia Napa Taxi | Private Transfer",
    description:
      "Private taxi from Larnaca Airport (LCA) to Ayia Napa. Mercedes fleet, flight monitoring and meet and greet. Availability and price confirmed on WhatsApp +357 99963259.",
    h1: "Larnaca Airport to Ayia Napa",
    from: "Larnaca Airport (LCA)",
    to: "Ayia Napa",
    distance: "60 km",
  },
  {
    slug: "larnaca-airport-to-protaras",
    title: "Larnaca Airport to Protaras Taxi | Private Transfer",
    description:
      "Private taxi from Larnaca Airport (LCA) to Protaras. Mercedes fleet, flight monitoring and meet and greet. Availability and price confirmed on WhatsApp +357 99963259.",
    h1: "Larnaca Airport to Protaras",
    from: "Larnaca Airport (LCA)",
    to: "Protaras",
    distance: "75 km",
  },
  {
    slug: "paphos-airport-to-ayia-napa",
    title: "Paphos Airport to Ayia Napa Taxi | Private Transfer",
    description:
      "Private taxi from Paphos Airport (PFO) to Ayia Napa. Mercedes fleet, flight monitoring and meet and greet. Availability and price confirmed on WhatsApp +357 99963259.",
    h1: "Paphos Airport to Ayia Napa",
    from: "Paphos Airport (PFO)",
    to: "Ayia Napa",
    distance: "165 km",
  },
  {
    slug: "paphos-airport-to-protaras",
    title: "Paphos Airport to Protaras Taxi | Private Transfer",
    description:
      "Private taxi from Paphos Airport (PFO) to Protaras. Mercedes fleet, flight monitoring and meet and greet. Availability and price confirmed on WhatsApp +357 99963259.",
    h1: "Paphos Airport to Protaras",
    from: "Paphos Airport (PFO)",
    to: "Protaras",
    distance: "175 km",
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
