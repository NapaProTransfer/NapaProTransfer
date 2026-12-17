import { createFileRoute } from "@tanstack/react-router";
import { TransferPageView } from "@/components/transfer-page";
import { transferBySlug } from "@/transfer-pages";
import { pageHead } from "@/localized-pages";

const page = transferBySlug("paphos-airport-to-protaras");

export const Route = createFileRoute("/paphos-airport-to-protaras")({
  head: () => pageHead("en", page.slug, page.title, page.description),
  component: function PaphosProtaras() {
    return <TransferPageView page={page} lang="en" />;
  },
});
