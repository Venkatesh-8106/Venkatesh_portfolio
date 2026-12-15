import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// shadcn-style button primitive
const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua disabled:pointer-events-none disabled:opacity-60 cursor-pointer',
  {
    variants: {
      variant: {
        primary:
          'bg-gradient-brand text-white shadow-lg shadow-violet/25 hover:shadow-violet/50 hover:-translate-y-0.5',
        outline:
          'glass text-slate-100 hover:border-aqua/50 hover:bg-white/8 hover:-translate-y-0.5',
        ghost: 'text-slate-300 hover:text-white hover:bg-white/6',
      },
      size: {
        sm: 'h-9 px-4',
        md: 'h-11 px-6',
        lg: 'h-12 px-7 text-base',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
)

export function Button({ className, variant, size, as: Comp = 'button', ...props }) {
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />
}
