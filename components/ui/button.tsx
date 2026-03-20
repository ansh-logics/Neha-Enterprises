import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-sm text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 active:translate-y-0 active:shadow-none hover:-translate-y-[2px] hover:shadow-print border-2 border-foreground uppercase tracking-widest",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-print-sm",
        destructive: "bg-destructive text-destructive-foreground shadow-print-sm",
        outline: "bg-background text-foreground shadow-print-sm hover:bg-muted",
        secondary: "bg-secondary text-secondary-foreground shadow-print-sm",
        ghost: "border-transparent hover:bg-muted hover:border-foreground hover:shadow-print-sm",
        link: "text-primary border-transparent underline-offset-4 hover:underline hover:shadow-none transition-none",
      },
      size: {
        default: "h-10 px-6 py-2",
        sm: "h-8 rounded-sm px-4 text-xs",
        lg: "h-12 rounded-md px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean
}
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button"
  return (
    <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
  )
})
Button.displayName = "Button"
export { Button, buttonVariants }
