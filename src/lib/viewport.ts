import { useSyncExternalStore } from "react"

const MobileQuery = "(width < 40rem)"

function subscribeMobile(onChange: () => void) {
  const media = window.matchMedia(MobileQuery)
  media.addEventListener("change", onChange)
  return () => media.removeEventListener("change", onChange)
}

function getIsMobile() {
  return window.matchMedia(MobileQuery).matches
}

function getServerIsMobile() {
  return false
}

export function useIsMobile() {
  return useSyncExternalStore(subscribeMobile, getIsMobile, getServerIsMobile)
}
