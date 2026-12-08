import { createFileRoute } from "@tanstack/react-router"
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
import { Domains } from "@/lib/domains"
import { createPageHead } from "@/lib/meta"

export const Route = createFileRoute("/software")({
  head: () =>
    createPageHead({
      title: "Gerard Software",
      description:
        "When nothing exists yet, or nothing fits, I build it myself.",
      siteName: "Gerard Software",
      url: `https://${Domains.software}/`,
      image: `https://${Domains.software}/og-software.png`,
      imageAlt: `Gerard Software — ${Domains.software}`,
    }),
  component: SoftwareHome,
})

const Projects = [
  {
    name: "G Code",
    tag: "devtools",
    description:
      "A modified T3 Code, an open-source workspace for coding agents.",
    repo: "https://github.com/gerardsoftware/gcode",
    command: null,
  },
  {
    name: "agentsrc",
    tag: "cli",
    description:
      "A tool to sync your agent skills and MCP servers across harnesses.",
    repo: "https://github.com/gerardsoftware/agentsrc",
    command: "npm install -g agentsrc",
  },
] as const

function SoftwareHome() {
  return (
    <>
      <h1 className="type-display text-foreground">Gerard Software</h1>
      <p className="mt-4 max-w-xl type-lead text-muted-foreground">
        When nothing exists yet, or nothing fits, I build it myself.
      </p>
      <div className="mt-8">
        <a
          href="https://github.com/gerardsoftware"
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants({ variant: "default", size: "default" }),
            "h-10 px-5 font-mono font-bold"
          )}
        >
          <Github
            data-icon="inline-start"
            aria-hidden="true"
            className="size-4"
          />
          GitHub
          <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>

      <section
        aria-labelledby="projects-heading"
        className="mt-18 w-full border-t border-border pt-12"
      >
        <h2 id="projects-heading" className="sr-only">
          Projects
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {Projects.map((project) => (
            <Card key={project.name} className="justify-between">
              <div className="flex flex-col gap-3">
                <CardHeader>
                  <CardTitle>
                    <h3>{project.name}</h3>
                  </CardTitle>
                  <CardAction>
                    <span className="shrink-0 bg-tag px-2 py-0.5 type-mono-medium text-xs whitespace-nowrap text-tag-foreground">
                      {project.tag}
                    </span>
                  </CardAction>
                </CardHeader>
                <CardContent>
                  <p className="type-body wrap-break-word text-body">
                    {project.description}
                  </p>
                  {project.command ? (
                    <CommandBlock command={project.command} />
                  ) : null}
                </CardContent>
              </div>

              <CardFooter>
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={project.repo.replace("https://", "")}
                  className={cn(
                    buttonVariants({ variant: "link", size: "sm" }),
                    "h-auto max-w-full min-w-0 px-0 font-mono text-xs"
                  )}
                >
                  <span className="truncate">
                    {project.repo.replace("https://", "")}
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
