import { createFileRoute } from "@tanstack/react-router";
import { Site } from "@/components/site";

const title = "Taxi Ayia Napa & Protaras | Airport Transfers from €65";
const description =
  "Licensed Mercedes taxi Ayia Napa & Protaras, 24/7. Larnaca Airport from €65, Paphos from €180. Flight monitoring, free child seats. Book on WhatsApp.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      {
        name: "keywords",
        content:
          "Taxi Ayia Napa, Protaras Transfers, Larnaca Airport to Ayia Napa, Private Airport Transfers Cyprus, Mercedes taxi Cyprus",
      },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "https://napaprotransfer.com/" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://napaprotransfer.com/fleet/seaside.jpg" },
      { name: "robots", content: "index, follow" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: "https://napaprotransfer.com/fleet/seaside.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://napaprotransfer.com/" }],
  }),
  component: Site,
});
