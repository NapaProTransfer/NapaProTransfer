import { createRootRoute, HeadContent, Outlet, Scripts, useLocation } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { SEO_SCHEMA_JSON } from "@/seo-schema";
import appCss from "../styles.css?url";

const APP_NAME = "NapaPro Transfers";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "color-scheme", content: "dark" },
      { title: APP_NAME },
      { name: "theme-color", content: "#070b14" },
      { name: "business-profile-verification", content: "9lHXplHhl30-DfezeKXNWc3RWQEPGcggr7LXoISgf-k" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Outfit:wght@300;400;500;600&display=swap",
      },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  component: function RootComponent() {
    const { pathname } = useLocation();
    const seg = pathname.split("/")[1];
    const lang = ["el", "pl", "fr", "he", "de"].includes(seg) ? seg : "en";
    return (
    <html lang={lang} dir={lang === "he" ? "rtl" : "ltr"} className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: SEO_SCHEMA_JSON }} />
      </head>
      <body>
        <PreviewHostBridge />
        <script async src="https://www.googletagmanager.com/gtag/js?id=AW-10885691099" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','AW-10885691099');",
          }}
        />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
    );
  },
});
