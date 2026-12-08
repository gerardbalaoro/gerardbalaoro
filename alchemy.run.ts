import { providers, state, Website } from "@alchemy.run/cloudflare"
import { Stack, Stage } from "alchemy"
import { map } from "alchemy/Output"
import { Effect } from "effect"

import { Domains } from "./src/lib/domains"

export default Stack(
  "GerardBalaoro",
  {
    providers: providers(),
    state: state({ workerName: "alchemy" }),
  },
  Effect.gen(function* () {
    const stage = yield* Stage
    const isProd = stage === "prod"

    const site = yield* Website.StaticSite("Site", {
      name: isProd ? "site" : undefined,
      command: "vp run build",
      outdir: "dist/client",
      main: "./src/worker.ts",
      assets: {
        htmlHandling: "auto-trailing-slash",
        notFoundHandling: "404-page",
        runWorkerFirst: ["/", "/software", "/software/*"],
      },
      domain: isProd
        ? { name: Domains.personal, aliases: [Domains.software] }
        : undefined,
      dev: { command: "vp run dev" },
    })

    return {
      home: site.url,
      software: map(site.url, (url) => {
        if (!url) {
          return undefined
        }
        const home = new URL(url)
        if (home.hostname === Domains.personal) {
          return `https://${Domains.software}/`
        }
        return new URL("/software", home).href
      }),
    }
  })
)
