import { createFileRoute } from "@tanstack/react-router";
import { TransferPageView } from "@/components/transfer-page";
import { transferBySlug, transferUrl } from "@/transfer-pages";

const page = transferBySlug("paphos-airport-to-ayia-napa");

export const Route = createFileRoute("/paphos-airport-to-ayia-napa")({
  head: () => ({
    meta: [
      { title: page.title },
      { name: "description", content: page.description },
      { property: "og:title", content: page.title },
      { property: "og:description", content: page.description },
      { property: "og:url", content: transferUrl(page.slug) },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://napaprotransfer.com/fleet/seaside.jpg" },
      { name: "robots", content: "index, follow" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: page.title },
      { name: "twitter:description", content: page.description },
      { name: "twitter:image", content: "https://napaprotransfer.com/fleet/seaside.jpg" },
    ],
    links: [{ rel: "canonical", href: transferUrl(page.slug) }],
  }),
  component: function PaphosAyiaNapa() {
    return <TransferPageView page={page} />;
  },
});
