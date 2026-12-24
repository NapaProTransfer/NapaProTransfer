import { transferPages } from "./transfer-pages";

export const SEO_SCHEMA_JSON = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TaxiService",
      "@id": "https://napaprotransfer.com/#business",
      name: "NapaPro Transfers",
      url: "https://napaprotransfer.com",
      telephone: "+35799963259",
      currenciesAccepted: "EUR",
      paymentAccepted: "Cash, Credit Card",
      image: "https://napaprotransfer.com/fleet/seaside.jpg",
      sameAs: [
        "https://g.page/r/CSYUf1-xEIGiEBE/review",
        "https://www.instagram.com/fousias_k",
        "https://facebook.com/kostas.fousias",
      ],
      priceRange: "€65-€260",
      geo: { "@type": "GeoCoordinates", latitude: 34.9927, longitude: 33.9996 },
      hasMap: "https://www.google.com/maps?cid=11709658860137419814",
      description:
        "Private taxi and pre-booked 24/7 airport transfer service in Ayia Napa and Protaras, Cyprus. Transfers to and from Larnaca Airport (LCA) and Paphos Airport (PFO) with Standard, Big taxi, and Mercedes V-Class options.",
      areaServed: [
        { "@type": "City", name: "Ayia Napa" },
        { "@type": "City", name: "Protaras" },
        { "@type": "Airport", name: "Larnaca International Airport", iataCode: "LCA" },
        { "@type": "Airport", name: "Paphos International Airport", iataCode: "PFO" },
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Ayia Napa",
        addressRegion: "Famagusta District",
        addressCountry: "CY",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "00:00",
          closes: "23:59",
          description: "24/7 operation for pre-booked transfers",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "09:00",
          closes: "11:30",
          description: "Direct phone booking hours (WhatsApp available 24/7)",
        },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Private Transfer Services",
        itemListElement: [
          ...transferPages.flatMap((page) =>
            page.prices
              ? [
                  {
                    "@type": "Offer",
                    url: `https://napaprotransfer.com/${page.slug}`,
                    itemOffered: { "@type": "Service", name: `${page.h1} — Taxi` },
                    priceCurrency: "EUR",
                    priceSpecification: {
                      "@type": "PriceSpecification",
                      priceCurrency: "EUR",
                      minPrice: page.prices.taxi,
                      description: "Starting price (from). Exact fixed price confirmed on WhatsApp before travel.",
                    },
                  },
                  {
                    "@type": "Offer",
                    url: `https://napaprotransfer.com/${page.slug}`,
                    itemOffered: { "@type": "Service", name: `${page.h1} — Big taxi` },
                    priceCurrency: "EUR",
                    priceSpecification: {
                      "@type": "PriceSpecification",
                      priceCurrency: "EUR",
                      minPrice: page.prices.bigTaxi,
                      description: "Starting price (from). Exact fixed price confirmed on WhatsApp before travel.",
                    },
                  },
                ]
              : [],
          ),
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Mercedes V-Class Minivan Transfer",
              description: "Spacious minivan transfer for families and groups. Price depends on the journey and is confirmed on WhatsApp.",
            },
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://napaprotransfer.com/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "How much does a private taxi from Larnaca Airport to Ayia Napa or Protaras cost?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Larnaca Airport to Ayia Napa: taxi from €65, big taxi from €80. Larnaca Airport to Protaras: taxi from €75, big taxi from €90. Paphos Airport to Ayia Napa: taxi from €180, big taxi from €240. Paphos Airport to Protaras: taxi from €200, big taxi from €260. The exact fixed price is confirmed on WhatsApp before you travel, depending on the address, passengers and luggage. No payment is taken on this website.",
          },
        },
        {
          "@type": "Question",
          name: "How can I book a transfer with NapaPro Transfers?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can book directly via WhatsApp or phone at +357 99 963259. Pre-booked transfers operate 24/7.",
          },
        },
        {
          "@type": "Question",
          name: "What payment methods are accepted?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "NapaPro Transfers accepts both cash and card payments.",
          },
        },
        {
          "@type": "Question",
          name: "Do you offer transfers to Paphos Airport and long-distance destinations in Cyprus?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, NapaPro Transfers specializes in pre-booked private transfers between Ayia Napa, Protaras, Larnaca Airport (LCA), Paphos Airport (PFO), and long-distance intercity routes across Cyprus.",
          },
        },
      ],
    },
  ],
}).replace(/</g, "\\u003c");
