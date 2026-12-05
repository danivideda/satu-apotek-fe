import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentProps } from 'react'
import { cn } from '#/lib/cn'

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-control border border-transparent bg-clip-padding text-sm font-medium transition-all outline-none select-none cursor-pointer active:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*="size-"])]:size-4 shrink-0 [&_svg]:shrink-0 focus-ring',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground shadow-control hover:bg-primary/85',
        destructive:
          'bg-destructive text-destructive-foreground shadow-control hover:bg-destructive/90 focus-visible:border-destructive/40 focus-visible:ring-destructive/20',
        outline:
          'border-border bg-background text-foreground shadow-control hover:bg-muted hover:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        ghost: 'hover:bg-muted hover:text-foreground dark:hover:bg-muted/50',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-(--control-height-md) px-4 py-2',
        sm: 'h-(--control-height-sm) rounded-control px-3 text-xs',
        lg: 'h-(--control-height-lg) rounded-control px-6 text-sm',
        icon: 'size-(--control-height-md)',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export interface ButtonProps extends ComponentProps<'button'>, VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

export function Button({
  className,
  variant,
  size,
  asChild = false,
  type = 'button',
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : 'button'

  return (
    <Comp
      data-slot="button"
      type={asChild ? undefined : type}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}
