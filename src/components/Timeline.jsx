import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

// Shared vertical timeline shell. Children are rendered inside each glass card.
export function Timeline({ children }) {
  return (
    <div className="relative mx-auto max-w-3xl">
      <motion.div
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: 'easeOut' }}
        className="absolute top-2 bottom-2 left-4.75 w-px origin-top bg-linear-to-b from-violet via-sky to-aqua/20 md:left-6.75"
      />
      <ul className="space-y-8">{children}</ul>
    </div>
  )
}

export function TimelineItem({ icon: Icon, active, index = 0, children }) {
  return (
    <motion.li
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative pl-14 md:pl-20"
    >
      <span
        className={cn(
          'absolute top-1 left-0 flex h-10 w-10 items-center justify-center rounded-full border md:h-14 md:w-14',
          active
            ? 'bg-gradient-brand border-transparent text-white shadow-lg shadow-violet/40'
            : 'border-white/15 bg-navy-2 text-aqua',
        )}
      >
        <Icon size={active ? 20 : 18} />
      </span>
      {children}
    </motion.li>
  )
}
