import { useRouterState } from "@tanstack/react-router"
import type { ReactNode } from "react"
import { createContext, useContext, useEffect, useRef, useState } from "react"

const HideThresholdPx = 72
const TopRevealPx = 24
const DownHysteresisPx = 28
const UpHysteresisPx = 18
const BottomBounceGuardPx = 8

interface PageScrollState {
  isHidden: boolean
  isScrolled: boolean
}

interface TrackedScrollState extends PageScrollState {
  pathname: string
}

const DefaultPageScrollState: PageScrollState = {
  isHidden: false,
  isScrolled: false,
}

const PageScrollContext = createContext<PageScrollState>(DefaultPageScrollState)

export function usePageScroll() {
  return useContext(PageScrollContext)
}

export function PageScrollProvider({ children }: { children: ReactNode }) {
  const pathname = useRouterState({
    select: (router) => router.location.pathname,
  })
  const [tracked, setTracked] = useState<TrackedScrollState>({
    pathname,
    ...DefaultPageScrollState,
  })
  const lastScrollTopRef = useRef(0)
  const accumulatedDeltaRef = useRef(0)

  useEffect(() => {
    lastScrollTopRef.current = Math.max(0, window.scrollY)
    accumulatedDeltaRef.current = 0

    function updateScrollState(next: PageScrollState) {
      setTracked((prev) =>
        prev.pathname === pathname &&
        prev.isHidden === next.isHidden &&
        prev.isScrolled === next.isScrolled
          ? prev
          : { pathname, ...next }
      )
    }

    function handleScroll() {
      const root = document.documentElement
      const maxScrollTop = Math.max(0, root.scrollHeight - window.innerHeight)
      const currentTop = Math.max(0, Math.min(window.scrollY, maxScrollTop))
      const delta = currentTop - lastScrollTopRef.current
      lastScrollTopRef.current = currentTop

      const isScrolled = currentTop > 0

      if (currentTop <= TopRevealPx) {
        accumulatedDeltaRef.current = 0
        updateScrollState({ isHidden: false, isScrolled })
        return
      }

      // Ignore inertial bounce near the bottom edge so the header does not twitch.
      const isNearBottom =
        maxScrollTop > 0 && currentTop >= maxScrollTop - BottomBounceGuardPx
      if (isNearBottom && delta < 0) {
        accumulatedDeltaRef.current = 0
        return
      }

      if (
        (delta > 0 && accumulatedDeltaRef.current < 0) ||
        (delta < 0 && accumulatedDeltaRef.current > 0)
      ) {
        accumulatedDeltaRef.current = 0
      }
      accumulatedDeltaRef.current += delta

      if (
        accumulatedDeltaRef.current >= DownHysteresisPx &&
        currentTop > HideThresholdPx
      ) {
        accumulatedDeltaRef.current = 0
        updateScrollState({ isHidden: true, isScrolled })
        return
      }

      if (accumulatedDeltaRef.current <= -UpHysteresisPx) {
        accumulatedDeltaRef.current = 0
        updateScrollState({ isHidden: false, isScrolled })
        return
      }

      setTracked((prev) =>
        prev.pathname === pathname && prev.isScrolled === isScrolled
          ? prev
          : {
              pathname,
              isHidden: prev.pathname === pathname ? prev.isHidden : false,
              isScrolled,
            }
      )
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [pathname])

  const state: PageScrollState =
    tracked.pathname === pathname
      ? { isHidden: tracked.isHidden, isScrolled: tracked.isScrolled }
      : DefaultPageScrollState

  return <PageScrollContext value={state}>{children}</PageScrollContext>
}
