import cloudflare from "@cloudflare/oxlint-config/vite-plus"
import tailwindcss from "@tailwindcss/vite"
import { tanstackStart } from "@tanstack/react-start/plugin/vite"
import { redact } from "@tanstack/redact/vite"
import viteReact from "@vitejs/plugin-react"
import { defineConfig } from "vite-plus"

const AgentIgnores = [
  ".agent/**",
  ".agents/**",
  ".claude/**",
  ".codex/**",
  ".continue/**",
  ".cursor/**",
  ".gemini/**",
  ".opencode/**",
  ".pi/**",
  ".roo/**",
  ".windsurf/**",
]

export default defineConfig(({ command, mode, isPreview }) => ({
  experimental: {
    bundledDev: command === "serve" && mode !== "test" && !isPreview,
  },
  staged: {
    "*": "vp check --fix",
  },
  lint: {
    extends: [cloudflare],
    env: {
      ...cloudflare.env,
      builtin: true,
    },
    options: {
      typeAware: true,
      typeCheck: true,
    },
    ignorePatterns: [
      ...(cloudflare.ignorePatterns ?? []),
      ...AgentIgnores,
      "src/routeTree.gen.ts",
    ],
    jsPlugins: [
      {
        name: "vite-plus",
        specifier: "vite-plus/oxlint-plugin",
      },
      "@shadcn/lint",
    ],
    settings: {
      shadcn: {
        note: "See DESIGN.md for design rules and approved exceptions.",
      },
    },
    rules: {
      "vite-plus/prefer-vite-plus-imports": "error",
      "shadcn/no-arbitrary-values": "error",
      "shadcn/no-inline-styles": "error",
      "shadcn/no-raw-colors": "error",
      "shadcn/no-restyle": ["error", { allow: ["layout"] }],
      "shadcn/no-unknown-classes": "error",
      "shadcn/require-static-classes": "error",
    },
    overrides: [
      {
        files: ["src/components/ui/**"],
        rules: {
          "shadcn/no-restyle": "off",
        },
      },
      {
        files: ["src/components/ui/svgs/**"],
        rules: {
          "shadcn/no-raw-colors": "off",
        },
      },
    ],
  },
  fmt: {
    endOfLine: "lf",
    semi: false,
    singleQuote: false,
    tabWidth: 2,
    trailingComma: "es5",
    printWidth: 80,
    sortPackageJson: false,
    sortTailwindcss: {
      stylesheet: "src/styles.css",
      functions: ["cn", "cva"],
    },
    ignorePatterns: [
      "package-lock.json",
      "pnpm-lock.yaml",
      "yarn.lock",
      "skills-lock.json",
      "dist/**",
      "src/routeTree.gen.ts",
      ...AgentIgnores,
    ],
  },
  server: {
    allowedHosts: [".ts.net"],
  },
  resolve: { tsconfigPaths: true },
  ssr: {
    noExternal: true,
  },
  plugins: [
    tailwindcss(),
    tanstackStart({
      prerender: {
        enabled: true,
        autoStaticPathsDiscovery: false,
        autoSubfolderIndex: false,
        crawlLinks: false,
        failOnError: true,
      },
      pages: [{ path: "/" }, { path: "/software" }, { path: "/404" }],
    }),
    viteReact(),
    redact(),
  ],
}))
