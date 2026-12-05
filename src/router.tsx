import { createRouter } from "@tanstack/react-router"

import { Domains } from "@/lib/domains"
import { routeTree } from "@/routeTree.gen"

export function getRouter() {
  return createRouter({
    routeTree,
    rewrite: {
      input: ({ url }) => {
        if (url.hostname === Domains.software && url.pathname === "/") {
          url.pathname = "/software"
          return url
        }
      },
      output: ({ url }) => {
        if (url.hostname === Domains.software && url.pathname === "/software") {
          const publicUrl = new URL(url)
          publicUrl.pathname = "/"
          return publicUrl
        }
      },
    },
    scrollRestoration: true,
    defaultPreload: "intent",
    defaultPreloadStaleTime: 0,
  })
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
