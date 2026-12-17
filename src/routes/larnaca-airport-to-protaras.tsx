import { createFileRoute } from "@tanstack/react-router";
import { TransferPageView } from "@/components/transfer-page";
import { transferBySlug } from "@/transfer-pages";
import { pageHead } from "@/localized-pages";

const page = transferBySlug("larnaca-airport-to-protaras");

export const Route = createFileRoute("/larnaca-airport-to-protaras")({
  head: () => pageHead("en", page.slug, page.title, page.description),
  component: function LarnacaProtaras() {
    return <TransferPageView page={page} lang="en" />;
  },
});
