import { createFileRoute } from "@tanstack/react-router";
import { Site } from "@/components/site";
import { pageHead } from "@/localized-pages";

const title = "Taxi Ayia Napa & Protaras | Airport Transfers from €65";
const description =
  "Licensed Mercedes taxi Ayia Napa & Protaras, 24/7. Larnaca Airport from €65, Paphos from €180. Flight monitoring, free child seats. Book on WhatsApp.";

export const Route = createFileRoute("/")({
  head: () => pageHead("en", null, title, description),
  component: function Home() {
    return <Site initialLang="en" />;
  },
});
