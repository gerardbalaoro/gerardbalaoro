import { Link, useRouterState } from "@tanstack/react-router"
import { cn } from "cn"
import { Menu, X } from "lucide"
import { MorphIcon } from "morphicons/react"
import type { ReactNode } from "react"
import { useEffect, useLayoutEffect, useRef, useState } from "react"

import { usePageScroll } from "@/components/page-scroll"
import { ThemeCycle } from "@/components/theme"
import { Button } from "@/components/ui/button"
import { Domains } from "@/lib/domains"
import { Sites, useIsSoftwareHost, useSameOriginNav } from "@/lib/site"

const NavClass = {
  active: "whitespace-nowrap py-1 text-foreground",
  inactive:
    "relative whitespace-nowrap py-1 text-muted-foreground transition-colors duration-160 ease-out after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-foreground/35 after:opacity-0 after:transition-opacity after:duration-160 after:ease-out hover:text-foreground hover:after:opacity-100",
} as const

function BrandIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 196 196"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        fill="currentColor"
        d="M196 0v39.2H39.2v117.6h117.6v-39.2H78.4V78.4H196V196H0V0z"
      />
    </svg>
  )
}

export function SiteShell({ children }: { children: ReactNode }) {
  const useClientNav = useSameOriginNav()
  const isSoftwareHost = useIsSoftwareHost()
  const pathname = useRouterState({
    select: (router) => router.location.pathname,
  })
  const isPersonal = pathname === "/"
  const isSoftware =
    pathname === "/software" || pathname.startsWith("/software/")
  const activeSite: keyof typeof Domains =
    isSoftware || (!isPersonal && isSoftwareHost) ? "software" : "personal"
  const personalHref = activeSite === "personal" ? "/" : Sites.personal.url
  const softwareHref = activeSite === "software" ? "/" : Sites.software.url
  const { isHidden, isScrolled } = usePageScroll()
  const [menuOpen, setMenuOpen] = useState(false)
  const [prevHidden, setPrevHidden] = useState(isHidden)
  const [prevPathname, setPrevPathname] = useState(pathname)
  if (isHidden !== prevHidden) {
    setPrevHidden(isHidden)
    if (isHidden && menuOpen) {
      setMenuOpen(false)
    }
  }
  if (pathname !== prevPathname) {
    setPrevPathname(pathname)
    if (menuOpen) {
      setMenuOpen(false)
    }
  }
  const navRef = useRef<HTMLElement>(null)
  const menuContainerRef = useRef<HTMLDivElement>(null)
  const menuTriggerRef = useRef<HTMLButtonElement>(null)
  const indicatorRef = useRef<HTMLSpanElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const hasMeasuredRef = useRef(false)

  useEffect(() => {
    if (!menuOpen) {
      return
    }

    function handlePointerDown(event: PointerEvent) {
      if (
        menuContainerRef.current &&
        !event.composedPath().includes(menuContainerRef.current)
      ) {
        setMenuOpen(false)
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false)
        menuTriggerRef.current?.focus()
      }
    }

    document.addEventListener("pointerdown", handlePointerDown)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [menuOpen])

  useLayoutEffect(() => {
    const nav = navRef.current
    const indicator = indicatorRef.current
    if (!nav || !indicator) {
      return
    }

    function positionIndicator(animate: boolean) {
      const activeLink = nav?.querySelector<HTMLElement>(
        '[aria-current="page"]'
      )
      if (!indicator) {
        return
      }
      if (!activeLink) {
        indicator.style.opacity = "0"
        return
      }
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
      indicator.style.transition =
        animate && !prefersReducedMotion
          ? "transform 220ms var(--ease-out), opacity 160ms var(--ease-out)"
          : "none"
      indicator.style.transform = `translate3d(${activeLink.offsetLeft}px, 0, 0) scaleX(${activeLink.offsetWidth})`
      indicator.style.opacity = "1"
    }

    const isNavigation = hasMeasuredRef.current
    positionIndicator(isNavigation)
    hasMeasuredRef.current = true

    if (isNavigation && contentRef.current) {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
      contentRef.current.animate(
        prefersReducedMotion
          ? [{ opacity: 0 }, { opacity: 1 }]
          : [
              { opacity: 0, transform: "translateY(4px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
        {
          duration: 180,
          easing: "cubic-bezier(0.23, 1, 0.32, 1)",
        }
      )
    }

    const observer = new ResizeObserver(() => positionIndicator(false))
    observer.observe(nav)
    for (const link of nav.querySelectorAll("a")) {
      observer.observe(link)
    }

    let cancelled = false
    if ("fonts" in document) {
      void document.fonts.ready.then(() => {
        if (!cancelled) {
          positionIndicator(false)
        }
      })
    }

    return () => {
      cancelled = true
      observer.disconnect()
    }
  }, [activeSite, pathname])

  return (
    <div className="flex min-h-svh w-full flex-col bg-background">
      <header
        data-slot="site-header"
        data-hidden={isHidden ? "" : undefined}
        data-scrolled={isScrolled ? "" : undefined}
        className="sticky top-0 z-20 w-full bg-background/95 backdrop-blur-xs transition-transform duration-240 ease-out will-change-transform after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-border after:opacity-0 after:transition-opacity after:duration-180 after:ease-out data-hidden:duration-180 data-hidden:not-focus-within:-translate-y-full data-scrolled:after:opacity-100 motion-reduce:transition-none motion-reduce:data-hidden:translate-y-0"
      >
        <div className="mx-auto flex w-full max-w-432 items-center justify-between gap-4 px-6 py-4 lg:grid lg:grid-cols-shell">
          <div className="flex items-center gap-5 lg:col-start-1">
            {useClientNav ? (
              <Link
                to="/"
                aria-label={Domains[activeSite]}
                className="inline-flex size-9 shrink-0 items-center justify-center text-foreground transition duration-160 ease-out hover:bg-accent active:scale-97 motion-reduce:active:scale-100 dark:text-primary"
              >
                <BrandIcon className="size-5" />
              </Link>
            ) : (
              <a
                href="/"
                aria-label={Domains[activeSite]}
                className="inline-flex size-9 shrink-0 items-center justify-center text-foreground transition duration-160 ease-out hover:bg-accent active:scale-97 motion-reduce:active:scale-100 dark:text-primary"
              >
                <BrandIcon className="size-5" />
              </a>
            )}
          </div>

          <nav
            ref={navRef}
            aria-label="Primary"
            className="relative hidden items-center gap-5 type-navigation sm:flex lg:col-start-2"
          >
            <span
              ref={indicatorRef}
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 h-0.5 w-px origin-left bg-ring opacity-0 will-change-transform motion-reduce:transition-none"
            />
            {useClientNav ? (
              <>
                <Link
                  to="/"
                  aria-current={isPersonal ? "page" : undefined}
                  className={isPersonal ? NavClass.active : NavClass.inactive}
                >
                  Who I Am
                </Link>
                <Link
                  to="/software"
                  aria-current={isSoftware ? "page" : undefined}
                  className={isSoftware ? NavClass.active : NavClass.inactive}
                >
                  What I Built
                </Link>
              </>
            ) : (
              <>
                <a
                  href={personalHref}
                  aria-current={isPersonal ? "page" : undefined}
                  className={isPersonal ? NavClass.active : NavClass.inactive}
                >
                  Who I Am
                </a>
                <a
                  href={softwareHref}
                  aria-current={isSoftware ? "page" : undefined}
                  className={isSoftware ? NavClass.active : NavClass.inactive}
                >
                  What I Built
                </a>
              </>
            )}
          </nav>

          <div className="flex items-center justify-end gap-1 lg:col-start-3">
            <ThemeCycle />
            <div ref={menuContainerRef} className="relative sm:hidden">
              <Button
                ref={menuTriggerRef}
                type="button"
                variant="ghost"
                size="icon"
                aria-label={
                  menuOpen ? "Close navigation menu" : "Open navigation menu"
                }
                aria-expanded={menuOpen}
                aria-controls="mobile-nav-menu"
                onClick={() => setMenuOpen((open) => !open)}
              >
                <MorphIcon
                  icon={menuOpen ? X : Menu}
                  size={16}
                  reducedMotion="user"
                />
              </Button>
              {menuOpen ? (
                <nav
                  id="mobile-nav-menu"
                  aria-label="Mobile navigation"
                  className="absolute top-full right-0 z-30 mt-2 flex min-w-44 mobile-nav-popover flex-col bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-border"
                >
                  {useClientNav ? (
                    <>
                      <Link
                        to="/"
                        aria-current={isPersonal ? "page" : undefined}
                        onClick={() => setMenuOpen(false)}
                        className={cn(
                          "px-2.5 py-2 type-navigation transition-colors duration-160 ease-(--ease-out) hover:bg-accent hover:text-accent-foreground active:bg-accent active:text-accent-foreground",
                          isPersonal
                            ? "text-foreground underline decoration-ring underline-offset-4"
                            : "text-muted-foreground"
                        )}
                      >
                        Who I Am
                      </Link>
                      <Link
                        to="/software"
                        aria-current={isSoftware ? "page" : undefined}
                        onClick={() => setMenuOpen(false)}
                        className={cn(
                          "px-2.5 py-2 type-navigation transition-colors duration-160 ease-(--ease-out) hover:bg-accent hover:text-accent-foreground active:bg-accent active:text-accent-foreground",
                          isSoftware
                            ? "text-foreground underline decoration-ring underline-offset-4"
                            : "text-muted-foreground"
                        )}
                      >
                        What I Built
                      </Link>
                    </>
                  ) : (
                    <>
                      <a
                        href={personalHref}
                        aria-current={isPersonal ? "page" : undefined}
                        onClick={() => setMenuOpen(false)}
                        className={cn(
                          "px-2.5 py-2 type-navigation transition-colors duration-160 ease-(--ease-out) hover:bg-accent hover:text-accent-foreground active:bg-accent active:text-accent-foreground",
                          isPersonal
                            ? "text-foreground underline decoration-ring underline-offset-4"
                            : "text-muted-foreground"
                        )}
                      >
                        Who I Am
                      </a>
                      <a
                        href={softwareHref}
                        aria-current={isSoftware ? "page" : undefined}
                        onClick={() => setMenuOpen(false)}
                        className={cn(
                          "px-2.5 py-2 type-navigation transition-colors duration-160 ease-(--ease-out) hover:bg-accent hover:text-accent-foreground active:bg-accent active:text-accent-foreground",
                          isSoftware
                            ? "text-foreground underline decoration-ring underline-offset-4"
                            : "text-muted-foreground"
                        )}
                      >
                        What I Built
                      </a>
                    </>
                  )}
                </nav>
              ) : null}
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-432 flex-1 px-6 pt-16 pb-18 sm:pt-24 lg:pt-28">
        <div className="lg:grid lg:grid-cols-shell lg:gap-4">
          <div
            ref={contentRef}
            className="mx-auto flex w-full max-w-3xl flex-col items-start lg:col-start-2 lg:mx-0 lg:max-w-none"
          >
            {children}
          </div>
        </div>
      </main>
    </div>
  )
}
