import { motion } from 'framer-motion'

export default function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      className="mb-14 text-center"
    >
      <p className="mb-3 font-mono text-xs tracking-[0.3em] text-aqua uppercase">{eyebrow}</p>
      <h2 className="font-display text-3xl font-bold text-white sm:text-4xl md:text-5xl">
        {title}
      </h2>
      <div className="bg-gradient-brand mx-auto mt-5 h-1 w-16 rounded-full" />
      {subtitle && <p className="mx-auto mt-5 max-w-2xl text-slate-400">{subtitle}</p>}
    </motion.div>
  )
}
