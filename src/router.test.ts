import { createMemoryHistory } from "@tanstack/react-router"
import { expect, it } from "vite-plus/test"

import { Domains } from "@/lib/domains"
import { getRouter } from "./router"

it("matches the software route at the software domain root", () => {
  const router = getRouter()
  router.update({
    history: createMemoryHistory({ initialEntries: ["/?ref=home"] }),
    origin: `https://${Domains.software}`,
  })

  expect(router.latestLocation.pathname).toBe("/software")
  expect(router.latestLocation.search).toEqual({ ref: "home" })
  expect(
    router.buildLocation({ to: "/software", search: false }).publicHref
  ).toBe("/")
})
