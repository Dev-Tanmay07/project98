import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Toaster } from "@/components/ui/sonner";
import { ScrollTop } from "@/components/site/ScrollTop";
import { SiteNav } from "@/components/site/SiteNav";
import { Footer } from "@/components/site/Footer";
import { CallButton, Container, QuoteButton } from "@/components/site/ui-bits";
import { useRouterState } from "@tanstack/react-router";

const notFoundLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About us" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/testimonials", label: "Reviews" },
  { to: "/faqs", label: "FAQs" },
  { to: "/contact", label: "Contact" },
];

function NotFoundComponent() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const matches = q
    ? notFoundLinks.filter((l) => l.label.toLowerCase().includes(q) || l.to.includes(q))
    : notFoundLinks;

  return (
    <>
      <SiteNav />
      <main id="main" className="pt-28 lg:pt-36">
        <Container>
          <p className="eyebrow text-brand">404</p>
          <h1 className="mt-4 max-w-3xl text-[clamp(2.25rem,7vw,4rem)] leading-[1]">
            That page has been moved or never existed.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            Nothing lost — here's where most people were heading. Or call and you'll speak
            to the electrician directly.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <QuoteButton />
            <CallButton />
          </div>
          <div className="mt-12 max-w-md">
            <label htmlFor="notfound-search" className="eyebrow block text-muted-foreground">
              Search this site
            </label>
            <input
              id="notfound-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Try “EV charger” or “reviews”"
              className="mt-3 w-full rounded-sm border border-hairline bg-background px-4 py-3 text-base outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-brand"
            />
          </div>
          {matches.length > 0 ? (
            <ul className="mt-8 grid gap-px overflow-hidden rounded-sm border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
              {matches.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="block bg-background p-6 text-base transition-colors hover:bg-surface"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-8 text-sm text-muted-foreground">
              No pages match “{query}”. Try the contact page and ask us directly.
            </p>
          )}
        </Container>
      </main>
      <Footer />
    </>
  );
}


function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "J's Electrical Ltd — Electricians in Swindon" },
      {
        name: "description",
        content:
          "NICEIC approved electricians serving Swindon and Wiltshire since 2007.",
      },
      { property: "og:site_name", content: "J's Electrical Ltd" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#f7f5f0" },
      { property: "og:title", content: "J's Electrical Ltd — Electricians in Swindon" },
      { name: "twitter:title", content: "J's Electrical Ltd — Electricians in Swindon" },
      { property: "og:description", content: "NICEIC approved electricians serving Swindon and Wiltshire since 2007." },
      { name: "twitter:description", content: "NICEIC approved electricians serving Swindon and Wiltshire since 2007." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/39578e3c-189f-434a-8e2c-ac315491f819/id-preview-8070ec2d--62b99385-a40e-4df1-b4a9-7a409df2206b.lovable.app-1785571370923.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/39578e3c-189f-434a-8e2c-ac315491f819/id-preview-8070ec2d--62b99385-a40e-4df1-b4a9-7a409df2206b.lovable.app-1785571370923.png" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Work+Sans:wght@300;400;500;600&display=swap",
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
    ],
  }),

  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <div key={pathname} className="page-enter">
        <Outlet />
      </div>
      <ScrollTop />
      <Toaster position="bottom-right" />
    </QueryClientProvider>
  );
}

