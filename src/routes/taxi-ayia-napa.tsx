import { createFileRoute } from "@tanstack/react-router";
import { TransferPageView } from "@/components/transfer-page";
import { transferBySlug } from "@/transfer-pages";
import { pageHead } from "@/localized-pages";

const page = transferBySlug("taxi-ayia-napa");

export const Route = createFileRoute("/taxi-ayia-napa")({
  head: () => pageHead("en", page.slug, page.title, page.description),
  component: function TaxiAyiaNapa() {
    return <TransferPageView page={page} lang="en" />;
  },
});
