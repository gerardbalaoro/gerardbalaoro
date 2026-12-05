import interLatinWoff2 from "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url"
import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from "@tanstack/react-router"
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools"
import { TanStackDevtools } from "@tanstack/react-devtools"
import type { ReactNode } from "react"

import openMonoBoldLatinWoff2 from "@/assets/fonts/openmono/openmono-bold-latin.woff2?url"
import openMonoLatinWoff2 from "@/assets/fonts/openmono/openmono-regular-latin.woff2?url"
import { PageScrollProvider } from "@/components/page-scroll"
import { SiteShell } from "@/components/shell"
import { ThemeColor } from "@/components/theme"
import { IsDev } from "@/lib/site"
import appCss from "@/styles.css?url"

const ThemeInitScript = `(function(){try{const t=localStorage.getItem("theme");const d=t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme:dark)").matches);document.documentElement.classList.toggle("dark",d);const m=document.querySelector('meta[name="theme-color"]');if(m){m.setAttribute("content",d?"${ThemeColor.dark}":"${ThemeColor.light}")}}catch{}})()`

export const Route = createRootRoute({
  head: ({ matches }) => {
    const isNotFound = matches.length === 1
    return {
      meta: [
        { charSet: "utf8" },
        {
          name: "viewport",
          content: "width=device-width, initial-scale=1, viewport-fit=cover",
        },
        { name: "color-scheme", content: "light dark" },
        { name: "theme-color", content: ThemeColor.light },
        { name: "author", content: "Gerard Balaoro" },
        { title: isNotFound ? "404 — Page Not Found" : "Gerard Balaoro" },
        ...(isNotFound ? [{ name: "robots", content: "noindex" }] : []),
      ],
      links: [
        { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
        { rel: "icon", href: "/favicon.ico", sizes: "any" },
        { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
        ...(IsDev
          ? []
          : [
              {
                rel: "preload",
                as: "font",
                type: "font/woff2",
                href: openMonoLatinWoff2,
                crossOrigin: "anonymous" as const,
              },
              {
                rel: "preload",
                as: "font",
                type: "font/woff2",
                href: openMonoBoldLatinWoff2,
                crossOrigin: "anonymous" as const,
              },
              {
                rel: "preload",
                as: "font",
                type: "font/woff2",
                href: interLatinWoff2,
                crossOrigin: "anonymous" as const,
              },
            ]),
        { rel: "stylesheet", href: appCss },
      ],
    }
  },
  component: RootLayout,
  notFoundComponent: () => (
    <SiteShell>
      <NotFoundPage />
    </SiteShell>
  ),
  shellComponent: RootDocument,
})

function NotFoundPage() {
  return (
    <>
      <h1 className="type-display text-foreground">404</h1>
      <p className="mt-4 type-lead text-muted-foreground">Page not found.</p>
    </>
  )
}

function RootLayout() {
  return (
    <SiteShell>
      <Outlet />
    </SiteShell>
  )
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: ThemeInitScript }} />
      </head>
      <body>
        <PageScrollProvider>{children}</PageScrollProvider>
        <TanStackDevtools
          config={{ position: "bottom-right" }}
          plugins={[
            {
              name: "Tanstack Router",
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  )
}
