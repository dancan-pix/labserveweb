import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const buttonVariants = cva(
  "group/button type-label inline-flex shrink-0 items-center justify-center rounded-pill border border-transparent bg-clip-padding whitespace-nowrap transition-colors outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-error-border [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-fg hover:bg-primary-hover",
        outline:
          "border-border-strong bg-surface-card text-fg hover:bg-surface-hover aria-expanded:bg-surface-hover",
        secondary:
          "bg-secondary text-secondary-fg hover:bg-secondary-hover aria-expanded:bg-secondary-hover",
        ghost:
          "text-fg hover:bg-surface-hover aria-expanded:bg-surface-hover",
        destructive:
          "bg-error-subtle text-error-text hover:bg-error-subtle focus-visible:border-error-border",
        accent: "bg-accent text-accent-fg hover:bg-accent-hover",
        link: "text-fg-link underline-offset-4 hover:underline hover:text-fg-link-hover",
      },
      size: {
        default:
          "h-control-md gap-2 px-7 has-data-[icon=inline-end]:pr-5 has-data-[icon=inline-start]:pl-5",
        sm: "h-control-sm gap-1.5 rounded-pill px-5 in-data-[slot=button-group]:rounded-pill has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*='size-'])]:size-4",
        lg: "h-control-lg gap-2 px-9 has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4",
        icon: "size-control-md",
        "icon-sm":
          "size-control-sm rounded-pill in-data-[slot=button-group]:rounded-pill",
        "icon-lg": "size-control-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
