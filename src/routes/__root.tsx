import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { AnimatePresence } from "framer-motion";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4" style={{ background: 'var(--cream)' }}>
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold" style={{ color: 'var(--bordeaux)', fontFamily: 'var(--font-display)' }}>404</h1>
        <h2 className="mt-4 text-xl font-semibold">Page introuvable</h2>
        <p className="mt-2 text-sm opacity-70">Cette page n'existe pas ou a été déplacée.</p>
        <a href="/" className="btn-gold mt-6">Retour à l'accueil</a>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  useEffect(() => { reportLovableError(error, { boundary: "tanstack_root_error_component" }); }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center px-4" style={{ background: 'var(--cream)' }}>
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold">Une erreur est survenue</h1>
        <button onClick={() => { router.invalidate(); reset(); }} className="btn-gold mt-6">Réessayer</button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#8B2332" },
      { title: "La Favorite — Bar Restaurant à Lomé, Togo" },
      { name: "description", content: "La Favorite, bar restaurant à Agoe Cacaveli, Lomé. Cuisine locale et internationale, cocktails, ambiance chic et chaleureuse." },
      { property: "og:title", content: "La Favorite — Bar Restaurant à Lomé" },
      { property: "og:description", content: "Là où chaque client est un privilégié." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/logo_LaFavorite.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/logo_LaFavorite.png" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Lato:wght@400;700;900&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/logo_LaFavorite.png" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Lato:wght@400;700;900&display=swap",
      },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const hideChrome = path.startsWith('/table') || path.startsWith('/reception') || path.startsWith('/admin');

  return (
    <QueryClientProvider client={queryClient}>
      {!hideChrome && <Navbar />}
      <AnimatePresence mode="wait">
        <Outlet key={path} />
      </AnimatePresence>
      {!hideChrome && <Footer />}
      {!hideChrome && <CartDrawer />}
    </QueryClientProvider>
  );
}
