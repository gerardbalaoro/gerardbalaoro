import { Link } from "@tanstack/react-router"
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@ui-sdk/react/menu"
import { cn } from "cn"
import { Menu as MenuIcon, X } from "lucide"
import { MorphIcon } from "morphicons/react"
import { useState } from "react"

import { Button } from "@/components/ui/button"

interface MobileNavigationProps {
  isHeaderHidden: boolean
  pathname: string
  links: ReadonlyArray<{
    to: "/" | "/software"
    href: string
    isCurrent: boolean
    label: string
  }>
  useClientNav: boolean
}

export default function MobileNavigation({
  isHeaderHidden,
  pathname,
  links,
  useClientNav,
}: MobileNavigationProps) {
  const [menuState, setMenuState] = useState<
    "open" | "closed" | "closed-by-scroll"
  >("closed")
  const menuOpen = menuState === "open"
  const [prevHidden, setPrevHidden] = useState(isHeaderHidden)
  const [prevPathname, setPrevPathname] = useState(pathname)
  if (isHeaderHidden !== prevHidden) {
    setPrevHidden(isHeaderHidden)
    if (isHeaderHidden && menuOpen) {
      setMenuState("closed-by-scroll")
    }
  }
  if (pathname !== prevPathname) {
    setPrevPathname(pathname)
    if (menuOpen) {
      setMenuState("closed")
    }
  }

  return (
    <Menu
      presentation="popover"
      modal={false}
      open={menuOpen}
      onOpenChange={(open) => setMenuState(open ? "open" : "closed")}
    >
      <MenuTrigger
        render={<Button variant="ghost" size="icon" />}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
      >
        <MorphIcon
          icon={menuOpen ? X : MenuIcon}
          size={16}
          reducedMotion="user"
        />
      </MenuTrigger>
      <MenuContent
        aria-label="Mobile navigation"
        finalFocus={menuState === "closed-by-scroll" ? "none" : undefined}
        align="end"
        sideOffset={8}
        className="min-w-44 mobile-nav-popover border-0 bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-border sm:hidden"
      >
        {links.map(({ to, href, isCurrent, label }) => (
          <MenuItem
            key={to}
            value={to}
            render={useClientNav ? <Link to={to} /> : <a href={href} />}
            aria-current={isCurrent ? "page" : undefined}
            className={cn(
              "block px-2.5 py-2 type-navigation transition-colors duration-160 ease-out active:bg-accent active:text-accent-foreground data-highlighted:bg-accent data-highlighted:text-accent-foreground",
              isCurrent
                ? "text-foreground underline decoration-ring underline-offset-4"
                : "text-muted-foreground"
            )}
          >
            {label}
          </MenuItem>
        ))}
      </MenuContent>
    </Menu>
  )
}
