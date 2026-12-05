# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Fellow developers and builders discovering Gerard Balaoro's open-source tools, coding-agent workflows, and personal repositories. They arrive looking to see what he builds, check out a project, or grab an install command and jump straight to GitHub.

## Product Purpose

Provide two tightly paired web surfaces backed by one codebase:

- `gerardbalaoro.dev` introduces who Gerard Balaoro is, what he builds with, and his personal repositories.
- `gerard.software` showcases the open-source tools and projects published under the Gerard Software organization.

Success means a visiting developer quickly understands what Gerard builds and clicks through to inspect, star, or install a repository on GitHub.

## Positioning

Indie developer and coding-agent tools built to scratch real personal workflow gaps — _"When nothing exists yet, or nothing fits, I build it myself."_ — rather than commercial SaaS or marketed products.

## Operating Context

Visitors typically arrive from GitHub (`github.com/gerardbalaoro`, `github.com/gerardsoftware`), X, LinkedIn, CLI/package references (`npm install -g agentsrc`, `pnpm dlx skills add gerardbalaoro/skills`), or direct links to either domain.

## Capabilities and Constraints

- **Dual-domain single deployment:** Deployed on Cloudflare Workers via Alchemy with TanStack Start; `/` serves `gerardbalaoro.dev`, and `/software` maps to `gerard.software/` via worker routing.
- **Static, zero-backend architecture:** Prerendered static HTML pages only (including `404.html`), keeping the site fast and maintenance-free.
- **No employer or work history on the site:** Keep the site focused on personal identity and open-source work (employer and alter-ego details in `README.md` stay off the website).
- **No blog or long-form content planned for now:** Keep both surfaces focused on concise overviews and links to repositories.
- **Undecided:** Whether `gerard.software` will eventually add dedicated per-project pages or docs.

## Brand Commitments

- **Paired identities:** **Gerard Balaoro** (`gerardbalaoro.dev`) for personal presence and **Gerard Software** (`gerard.software`) for shipped tools and projects.
- **Voice:** Direct, understated, developer-to-developer. No hype, fake metrics, or marketing fluff.
- **Existing brand assets:** Brand `G` mark (`public/favicon.svg`, `public/favicon.ico`, `public/apple-touch-icon.png`) and Open Graph cards (`public/og-personal.png`, `public/og-software.png`).
- **Existing visual system:** Documented in `DESIGN.md`.

## Evidence on Hand

- **Personal repositories (`src/routes/index.tsx`):**
  - `dotfiles` (`https://github.com/gerardbalaoro/dotfiles`) — packages, tools, and dotfiles managed with mise.
  - `skills` (`https://github.com/gerardbalaoro/skills`, `pnpm dlx skills add gerardbalaoro/skills`) — collection of skills for AI coding agents.
- **Gerard Software projects (`src/routes/software.tsx`):**
  - `G Code` (`https://github.com/gerardsoftware/gcode`) — a modified T3 Code, an open-source workspace for coding agents.
  - `agentsrc` (`https://github.com/gerardsoftware/agentsrc`, `npm install -g agentsrc`) — a tool to sync agent skills and MCP servers across harnesses.
- **Stack (`src/routes/index.tsx`):** TypeScript, React, TanStack, Hono, PHP, Laravel.
- **Verified links (`src/routes/index.tsx`, `src/routes/software.tsx`):** GitHub (`gerardbalaoro` and `gerardsoftware`), X (`gerardbalaoro`), LinkedIn (`gerardbalaoro`).
- **Absences not to fabricate:** No download/user counts, GitHub star counts, benchmarks, testimonials, case studies, pricing, or employer affiliations.

## Product Principles

- **Two domains, one coherent story:** `gerardbalaoro.dev` answers who Gerard is; `gerard.software` answers what he ships.
- **Let the repos speak:** Route developers directly to real source code and runnable install commands with minimal friction.
- **Understated and honest:** Keep copy factual and concise; never pad with hype or invented social proof.
- **Static by default:** Keep the site prerendered, lightweight, and free of backend complexity or unplanned content sprawl.
