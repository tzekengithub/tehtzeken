'use client'

import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded font-grotesk font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff] disabled:pointer-events-none disabled:opacity-50 cursor-none select-none',
  {
    variants: {
      variant: {
        default:
          'bg-[#00f5ff] text-[#0a0a0a] hover:bg-white hover:shadow-[0_0_30px_rgba(0,245,255,0.5)] active:scale-95',
        coral:
          'bg-[#ff4d6d] text-white hover:bg-[#ff6b84] hover:shadow-[0_0_30px_rgba(255,77,109,0.5)] active:scale-95',
        outline:
          'border border-[#00f5ff]/40 text-[#00f5ff] hover:bg-[#00f5ff]/10 hover:border-[#00f5ff] active:scale-95',
        ghost:
          'text-white/70 hover:text-white hover:bg-white/5 active:scale-95',
        whatsapp:
          'bg-[#25D366] text-white hover:bg-[#20ba58] hover:shadow-[0_0_30px_rgba(37,211,102,0.4)] active:scale-95',
      },
      size: {
        default: 'h-11 px-6 py-2.5 text-sm',
        sm: 'h-9 px-4 py-2 text-xs',
        lg: 'h-14 px-8 py-3 text-base',
        xl: 'h-16 px-10 py-4 text-lg',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
