import { Link, createFileRoute } from "@tanstack/react-router"
import { cn } from "cn"
import ArrowUpRight from "lucide-react/icons/arrow-up-right"

import { CommandBlock } from "@/components/command-block"
import { buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Github } from "@/components/ui/svgs/github"
import { Hono } from "@/components/ui/svgs/hono"
import { Laravel } from "@/components/ui/svgs/laravel"
import { Linkedin } from "@/components/ui/svgs/linkedin"
import { Php } from "@/components/ui/svgs/php"
import { PhpDark } from "@/components/ui/svgs/phpDark"
import { ReactDark } from "@/components/ui/svgs/reactDark"
import { ReactLight } from "@/components/ui/svgs/reactLight"
import { TanstackDark } from "@/components/ui/svgs/tanstackDark"
import { TanstackLight } from "@/components/ui/svgs/tanstackLight"
import { Typescript } from "@/components/ui/svgs/typescript"
import { X } from "@/components/ui/svgs/x"
import { Domains } from "@/lib/domains"
import { createPageHead } from "@/lib/meta"
import { Sites, useSameOriginNav } from "@/lib/site"

export const Route = createFileRoute("/")({
  head: () =>
    createPageHead({
      title: "Gerard Balaoro",
      description:
        "I build web applications, make random tools, and sometimes contribute to open source.",
      siteName: "Gerard Balaoro",
      url: `https://${Domains.personal}/`,
      image: `https://${Domains.personal}/og-personal.png`,
      imageAlt: `Gerard Balaoro — ${Domains.personal}`,
    }),
  component: PersonalHome,
})

const SocialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/gerardbalaoro",
    icon: Github,
  },
  {
    name: "X",
    href: "https://x.com/gerardbalaoro",
    icon: X,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/gerardbalaoro/",
    icon: Linkedin,
  },
] as const

const StackItems = [
  {
    name: "TypeScript",
    light: Typescript,
    dark: null,
    iconClass: "size-3.5 opacity-65",
  },
  {
    name: "React",
    light: ReactLight,
    dark: ReactDark,
    iconClass: "size-4 opacity-85",
  },
  {
    name: "TanStack",
    light: TanstackLight,
    dark: TanstackDark,
    iconClass: "size-4 opacity-60 dark:opacity-75",
  },
  {
    name: "Hono",
    light: Hono,
    dark: null,
    iconClass: "size-4 opacity-70",
  },
  {
    name: "PHP",
    light: Php,
    dark: PhpDark,
    iconClass: "h-3 w-auto opacity-70",
  },
  {
    name: "Laravel",
    light: Laravel,
    dark: null,
    iconClass: "size-4 opacity-85",
  },
] as const

const PersonalRepos = [
  {
    name: "dotfiles",
    tag: "setup",
    description: "Packages, tools, and dotfiles managed with mise.",
    repo: "https://github.com/gerardbalaoro/dotfiles",
    command: null,
  },
  {
    name: "skills",
    tag: "agents",
    description: "My collection of skills for AI coding agents.",
    repo: "https://github.com/gerardbalaoro/skills",
    command: "pnpm dlx skills add gerardbalaoro/skills",
  },
] as const

function PersonalHome() {
  const useClientNav = useSameOriginNav()

  return (
    <>
      <h1 className="type-display text-foreground">Gerard Balaoro</h1>
      <p className="mt-4 max-w-xl type-lead text-muted-foreground">
        I build web applications, make random tools, and sometimes contribute to
        open source.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2">
        {useClientNav ? (
          <Link
            to="/software"
            className={cn(
              buttonVariants({ variant: "default", size: "default" }),
              "h-10 px-5 font-mono font-bold"
            )}
          >
            What I Built
          </Link>
        ) : (
          <a
            href={Sites.software.url}
            className={cn(
              buttonVariants({ variant: "default", size: "default" }),
              "h-10 px-5 font-mono font-bold"
            )}
          >
            What I Built
          </a>
        )}
        <div className="inline-flex items-center gap-2">
          {SocialLinks.map((social) => {
            const Icon = social.icon
            return (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.name} (opens in a new tab)`}
                title={social.name}
                className={cn(
                  buttonVariants({ variant: "secondary", size: "icon" }),
                  "size-10 text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon aria-hidden="true" className="size-4" />
              </a>
            )
          })}
        </div>
      </div>

      <section
        aria-labelledby="stack-heading"
        className="mt-18 w-full border-t border-border pt-12"
      >
        <h2 id="stack-heading" className="type-section-title text-foreground">
          What I Build With
        </h2>
        <ul className="mt-6 grid grid-cols-2 gap-px bg-border p-px sm:grid-cols-3">
          {StackItems.map((item) => {
            const LightIcon = item.light
            const DarkIcon = item.dark
            return (
              <li
                key={item.name}
                className="group/stack flex h-12 min-w-0 items-center justify-center gap-2 bg-card px-3 type-mono-medium text-xs text-body"
              >
                <span className="inline-flex h-4 shrink-0 items-center justify-center">
                  {DarkIcon ? (
                    <>
                      <LightIcon
                        aria-hidden="true"
                        className={cn(
                          "shrink-0 grayscale transition duration-160 ease-out group-hover/stack:opacity-100 group-hover/stack:grayscale-0 dark:hidden",
                          item.iconClass
                        )}
                      />
                      <DarkIcon
                        aria-hidden="true"
                        className={cn(
                          "hidden shrink-0 grayscale transition duration-160 ease-out group-hover/stack:opacity-100 group-hover/stack:grayscale-0 dark:block",
                          item.iconClass
                        )}
                      />
                    </>
                  ) : (
                    <LightIcon
                      aria-hidden="true"
                      className={cn(
                        "shrink-0 grayscale transition duration-160 ease-out group-hover/stack:opacity-100 group-hover/stack:grayscale-0",
                        item.iconClass
                      )}
                    />
                  )}
                </span>
                <span className="truncate">{item.name}</span>
              </li>
            )
          })}
        </ul>
      </section>

      <section
        aria-labelledby="repos-heading"
        className="mt-16 w-full border-t border-border pt-12"
      >
        <h2 id="repos-heading" className="sr-only">
          Personal Repositories
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {PersonalRepos.map((repo) => (
            <Card key={repo.name} className="justify-between">
              <div className="flex flex-col gap-3">
                <CardHeader>
                  <CardTitle>
                    <h3>{repo.name}</h3>
                  </CardTitle>
                  <CardAction>
                    <span className="shrink-0 bg-tag px-2 py-0.5 type-mono-medium text-xs whitespace-nowrap text-tag-foreground">
                      {repo.tag}
                    </span>
                  </CardAction>
                </CardHeader>
                <CardContent>
                  <p className="type-body wrap-break-word text-body">
                    {repo.description}
                  </p>
                  {repo.command ? (
                    <CommandBlock command={repo.command} />
                  ) : null}
                </CardContent>
              </div>

              <CardFooter>
                <a
                  href={repo.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={repo.repo.replace("https://", "")}
                  className={cn(
                    buttonVariants({ variant: "link", size: "sm" }),
                    "h-auto max-w-full min-w-0 px-0 font-mono text-xs"
                  )}
                >
                  <span className="truncate">
                    {repo.repo.replace("https://", "")}
                  </span>
                  <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>
    </>
  )
}
