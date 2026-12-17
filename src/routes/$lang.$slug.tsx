import { createFileRoute, notFound } from "@tanstack/react-router";
import { TransferPageView } from "@/components/transfer-page";
import { transferBySlug } from "@/transfer-pages";
import { isKnownSlug, isLocalizedLang, localizedContent, pageHead } from "@/localized-pages";

export const Route = createFileRoute("/$lang/$slug")({
  beforeLoad: ({ params }) => {
    if (!isLocalizedLang(params.lang) || !isKnownSlug(params.slug)) throw notFound();
  },
  head: ({ params }) => {
    if (!isLocalizedLang(params.lang) || !isKnownSlug(params.slug)) return {};
    const content = localizedContent(params.lang, params.slug);
    return pageHead(params.lang, params.slug, content.title, content.description);
  },
  component: function LocalizedTransferPage() {
    const { lang, slug } = Route.useParams();
    if (!isLocalizedLang(lang)) throw notFound();
    return <TransferPageView page={transferBySlug(slug)} lang={lang} />;
  },
});
