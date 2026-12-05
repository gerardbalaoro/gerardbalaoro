import { Monitor, Moon, Smartphone, Sun } from "lucide"
import { MorphIcon } from "morphicons/react"
import { useEffect, useSyncExternalStore } from "react"

import { Button } from "@/components/ui/button"

export const ThemeColor = {
  light: "#f4f4f0",
  dark: "#0c0c09",
} as const

const StorageKey = "theme"
const ThemeEvent = "gerard-theme-change"
const Themes = ["system", "light", "dark"] as const

type Theme = (typeof Themes)[number]

function isTheme(value: string | null): value is Theme {
  return value === "system" || value === "light" || value === "dark"
}

function getThemeSnapshot(): Theme {
  try {
    const stored = window.localStorage.getItem(StorageKey)
    return isTheme(stored) ? stored : "system"
  } catch {
    return "system"
  }
}

function getServerThemeSnapshot(): Theme {
  return "system"
}

function subscribeTheme(onStoreChange: () => void) {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === StorageKey) {
      onStoreChange()
    }
  }
  window.addEventListener(ThemeEvent, onStoreChange)
  window.addEventListener("storage", handleStorage)
  return () => {
    window.removeEventListener(ThemeEvent, onStoreChange)
    window.removeEventListener("storage", handleStorage)
  }
}

function applyTheme(theme: Theme) {
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
  const isDark = theme === "dark" || (theme === "system" && prefersDark)
  document.documentElement.classList.toggle("dark", isDark)
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", isDark ? ThemeColor.dark : ThemeColor.light)
}

function getNextTheme(theme: Theme): Theme {
  return Themes[(Themes.indexOf(theme) + 1) % Themes.length]
}

const MobileQuery = "(max-width: 639px)"

function subscribeMobile(onStoreChange: () => void) {
  const media = window.matchMedia(MobileQuery)
  media.addEventListener("change", onStoreChange)
  return () => media.removeEventListener("change", onStoreChange)
}

function getIsMobileSnapshot() {
  return window.matchMedia(MobileQuery).matches
}

function getServerIsMobileSnapshot() {
  return false
}

function getThemeIcon(theme: Theme, isMobile: boolean) {
  switch (theme) {
    case "light": {
      return Sun
    }
    case "dark": {
      return Moon
    }
    case "system": {
      return isMobile ? Smartphone : Monitor
    }
  }
}

export function ThemeCycle() {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  )
  const isMobile = useSyncExternalStore(
    subscribeMobile,
    getIsMobileSnapshot,
    getServerIsMobileSnapshot
  )

  useEffect(() => {
    applyTheme(theme)

    const media = window.matchMedia("(prefers-color-scheme: dark)")
    const handleSystemChange = () => {
      if (getThemeSnapshot() === "system") {
        applyTheme("system")
      }
    }
    media.addEventListener("change", handleSystemChange)
    return () => media.removeEventListener("change", handleSystemChange)
  }, [theme])

  const nextTheme = getNextTheme(theme)
  const label = `Theme: ${theme} (switch to ${nextTheme})`

  function cycleTheme() {
    try {
      window.localStorage.setItem(StorageKey, nextTheme)
    } catch {
      // Ignore storage errors when persistence is restricted.
    }
    applyTheme(nextTheme)
    window.dispatchEvent(new Event(ThemeEvent))
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={cycleTheme}
      aria-label={label}
      title={label}
    >
      <MorphIcon
        icon={getThemeIcon(theme, isMobile)}
        size={16}
        reducedMotion="user"
      />
    </Button>
  )
}
