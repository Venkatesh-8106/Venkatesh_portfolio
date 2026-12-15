import { cn } from '@/lib/utils'

// shadcn-style glass card primitive
export function Card({ className, ...props }) {
  return (
    <div
      className={cn(
        'glass rounded-2xl transition-all duration-300 hover:border-violet/40 hover:bg-white/6',
        className,
      )}
      {...props}
    />
  )
}
