import { Link, createFileRoute } from "@tanstack/react-router"
import { cn } from "cn"
import ArrowLeft from "lucide-react/icons/arrow-left"

import { buttonVariants } from "@/components/ui/button"
import { useSameOriginNav } from "@/lib/site"

export const Route = createFileRoute("/$")({
  head: () => ({
    meta: [
      { title: "404 — Page Not Found" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: NotFoundRoute,
})

function NotFoundRoute() {
  const useClientNav = useSameOriginNav()

  return (
    <>
      <h1 className="type-display text-foreground">404</h1>
      <p className="mt-4 max-w-xl type-lead text-muted-foreground">
        This page does not exist, or the link moved somewhere else.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        {useClientNav ? (
          <Link
            to="/"
            className={cn(
              buttonVariants({ variant: "default", size: "default" }),
              "h-10 px-5 font-mono font-bold"
            )}
          >
            <ArrowLeft data-icon="inline-start" aria-hidden="true" />
            Back Home
          </Link>
        ) : (
          <a
            href="/"
            className={cn(
              buttonVariants({ variant: "default", size: "default" }),
              "h-10 px-5 font-mono font-bold"
            )}
          >
            <ArrowLeft data-icon="inline-start" aria-hidden="true" />
            Back Home
          </a>
        )}
      </div>
    </>
  )
}
