const OgImageDimensions = {
  width: "1200",
  height: "630",
} as const

const TwitterCreator = "@gerardbalaoro"

type PageHeadOptions = {
  title: string
  description: string
  siteName: string
  url: string
  image: string
  imageAlt: string
}

export function createPageHead(options: PageHeadOptions) {
  return {
    meta: [
      { title: options.title },
      { name: "description", content: options.description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: options.siteName },
      { property: "og:url", content: options.url },
      { property: "og:title", content: options.title },
      { property: "og:description", content: options.description },
      { property: "og:image", content: options.image },
      { property: "og:image:width", content: OgImageDimensions.width },
      { property: "og:image:height", content: OgImageDimensions.height },
      { property: "og:image:alt", content: options.imageAlt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:creator", content: TwitterCreator },
      { name: "twitter:title", content: options.title },
      { name: "twitter:description", content: options.description },
      { name: "twitter:image", content: options.image },
      { name: "twitter:image:alt", content: options.imageAlt },
    ],
    links: [{ rel: "canonical", href: options.url }],
  }
}
