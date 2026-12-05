import { Check, Copy } from "lucide"
import { MorphIcon } from "morphicons/react"
import { useEffect, useRef, useState } from "react"

import { Button } from "@/components/ui/button"

export function CommandBlock({ command }: { command: string }) {
  const [copied, setCopied] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(command)
      setCopied(true)
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
      timeoutRef.current = setTimeout(() => setCopied(false), 1800)
    } catch {
      // Ignore clipboard permission errors.
    }
  }

  return (
    <div className="flex items-center justify-between gap-2 border-l-2 border-ring bg-muted py-1.5 pr-1.5 pl-3">
      <pre className="min-w-0 flex-1 overflow-x-auto py-0.5 font-mono text-xs text-code-foreground">
        <code>{command}</code>
      </pre>
      <Button
        type="button"
        variant="ghost"
        size="icon-xs"
        onClick={() => void handleCopy()}
        aria-label={copied ? "Copied command" : `Copy command: ${command}`}
        title={copied ? "Copied" : "Copy command"}
      >
        <MorphIcon
          icon={copied ? Check : Copy}
          size={14}
          reducedMotion="user"
          className={copied ? "text-tag-foreground" : undefined}
        />
      </Button>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </div>
  )
}
