import { createFileRoute } from "@tanstack/react-router";
import { TransferPageView } from "@/components/transfer-page";
import { transferBySlug } from "@/transfer-pages";
import { pageHead } from "@/localized-pages";

const page = transferBySlug("taxi-protaras");

export const Route = createFileRoute("/taxi-protaras")({
  head: () => pageHead("en", page.slug, page.title, page.description),
  component: function TaxiProtaras() {
    return <TransferPageView page={page} lang="en" />;
  },
});
