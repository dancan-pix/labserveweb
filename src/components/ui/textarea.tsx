import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-16 w-full rounded-lg border border-input bg-transparent px-2.5 py-2 type-body transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-focus disabled:cursor-not-allowed disabled:bg-surface-hover disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-error-border md:type-body-sm dark:bg-surface-inset dark:disabled:bg-surface-hover dark:aria-invalid:border-error-border dark:aria-invalid:ring-error-border",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
