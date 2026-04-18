import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-mono font-semibold transition-colors',
  {
    variants: {
      variant: {
        default: 'border-[#00f5ff]/30 bg-[#00f5ff]/10 text-[#00f5ff]',
        coral: 'border-[#ff4d6d]/30 bg-[#ff4d6d]/10 text-[#ff4d6d]',
        white: 'border-white/20 bg-white/5 text-white/70',
        green: 'border-green-500/30 bg-green-500/10 text-green-400',
        outline: 'border-white/20 text-white/60',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
