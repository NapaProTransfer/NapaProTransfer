import { createFileRoute, notFound } from "@tanstack/react-router";
import { Site } from "@/components/site";
import { homeMeta, isLocalizedLang, pageHead } from "@/localized-pages";

export const Route = createFileRoute("/$lang/")({
  beforeLoad: ({ params }) => {
    if (!isLocalizedLang(params.lang)) throw notFound();
  },
  head: ({ params }) => {
    if (!isLocalizedLang(params.lang)) return {};
    const meta = homeMeta[params.lang];
    return pageHead(params.lang, null, meta.title, meta.description);
  },
  component: function LocalizedHome() {
    const { lang } = Route.useParams();
    if (!isLocalizedLang(lang)) throw notFound();
    return <Site initialLang={lang} />;
  },
});
