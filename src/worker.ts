import { Domains } from "./lib/domains"

export default {
  fetch(request: Request, env: { ASSETS: { fetch: typeof fetch } }) {
    const url = new URL(request.url)
    const isSoftwarePage =
      url.pathname === "/software" || url.pathname === "/software/"

    if (
      url.hostname === Domains.personal &&
      (isSoftwarePage || url.pathname.startsWith("/software/"))
    ) {
      const destination = new URL(`https://${Domains.software}`)
      destination.pathname = url.pathname.slice("/software".length) || "/"
      destination.search = url.search
      return Response.redirect(destination, 301)
    }

    if (url.hostname === Domains.software) {
      if (isSoftwarePage || url.pathname.startsWith("/software/")) {
        url.pathname = url.pathname.slice("/software".length) || "/"
        return Response.redirect(url, 301)
      }
      if (url.pathname === "/") {
        url.pathname = "/software"
        return env.ASSETS.fetch(new Request(url, request))
      }
    }

    return env.ASSETS.fetch(request)
  },
}
