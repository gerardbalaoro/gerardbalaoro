import { useSyncExternalStore } from "react"

import { Domains } from "@/lib/domains"

export const IsDev = import.meta.env.DEV

export const Sites = {
  personal: {
    url: IsDev ? "/" : `https://${Domains.personal}`,
  },
  software: {
    url: IsDev ? "/software" : `https://${Domains.software}`,
  },
} as const

function subscribeNoop() {
  return () => {}
}

function getSameOriginClient() {
  const { hostname } = window.location
  return hostname !== Domains.personal && hostname !== Domains.software
}

function getSameOriginServer() {
  return IsDev
}

function getIsSoftwareHostClient() {
  return window.location.hostname === Domains.software
}

function getIsSoftwareHostServer() {
  return false
}

export function useSameOriginNav() {
  return useSyncExternalStore(
    subscribeNoop,
    getSameOriginClient,
    getSameOriginServer
  )
}

export function useIsSoftwareHost() {
  return useSyncExternalStore(
    subscribeNoop,
    getIsSoftwareHostClient,
    getIsSoftwareHostServer
  )
}
