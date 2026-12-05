import { describe, expect, it, vi } from "vite-plus/test"

import { Domains } from "@/lib/domains"
import worker from "./worker"

const PersonalOrigin = `https://${Domains.personal}`
const SoftwareOrigin = `https://${Domains.software}`

describe("site routing", () => {
  it("serves a different homepage for each production hostname", async () => {
    const fetchAsset = vi.fn<typeof fetch>().mockResolvedValue(new Response())
    const env = { ASSETS: { fetch: fetchAsset } }

    await worker.fetch(new Request(`${PersonalOrigin}/`), env)
    await worker.fetch(new Request(`${SoftwareOrigin}/?ref=home`), env)

    expect(fetchAsset).toHaveBeenNthCalledWith(
      1,
      expect.objectContaining({ url: `${PersonalOrigin}/` })
    )
    expect(fetchAsset).toHaveBeenNthCalledWith(
      2,
      expect.objectContaining({
        url: `${SoftwareOrigin}/software?ref=home`,
      })
    )
  })

  it.each([
    [`${PersonalOrigin}/software`, `${SoftwareOrigin}/`],
    [`${PersonalOrigin}/software/`, `${SoftwareOrigin}/`],
    [
      `${PersonalOrigin}/software/demo?ref=home`,
      `${SoftwareOrigin}/demo?ref=home`,
    ],
    [`${SoftwareOrigin}/software`, `${SoftwareOrigin}/`],
    [`${SoftwareOrigin}/software/`, `${SoftwareOrigin}/`],
    [
      `${SoftwareOrigin}/software/demo?ref=home`,
      `${SoftwareOrigin}/demo?ref=home`,
    ],
  ])("redirects %s to %s", async (source, destination) => {
    const fetchAsset = vi.fn<typeof fetch>()
    const response = await worker.fetch(new Request(source), {
      ASSETS: { fetch: fetchAsset },
    })

    expect(response.status).toBe(301)
    expect(response.headers.get("Location")).toBe(destination)
    expect(fetchAsset).not.toHaveBeenCalled()
  })

  it("serves the software page by path on a preview hostname", async () => {
    const request = new Request("https://site.preview.workers.dev/software")
    const fetchAsset = vi.fn<typeof fetch>().mockResolvedValue(new Response())

    await worker.fetch(request, { ASSETS: { fetch: fetchAsset } })

    expect(fetchAsset).toHaveBeenCalledWith(request)
  })
})
