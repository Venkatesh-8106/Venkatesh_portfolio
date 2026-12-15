import { motion } from 'framer-motion'
import SectionHeading from '@/components/SectionHeading'
import { Card } from '@/components/ui/card'
import { skillCategories } from '@/data/skills'

export default function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="What I work with"
          title="Technical Skills"
          subtitle="The languages, frameworks and tools I use to build and learn."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: ci * 0.08 }}
            >
              <Card className="h-full p-6 hover:shadow-lg hover:shadow-violet/10">
                <h3 className="mb-5 flex items-center gap-2 font-display text-lg font-semibold text-white">
                  <span className="bg-gradient-brand h-5 w-1 rounded-full" />
                  {cat.title}
                </h3>
                <ul className={`grid gap-2.5 ${cat.single ? 'grid-cols-1' : 'grid-cols-2'}`}>
                  {cat.skills.map(({ name }) => (
                    <li
                      key={name}
                      className="flex min-w-0 items-center rounded-xl border border-white/6 bg-white/3 px-3 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/8"
                    >
                      <span className="min-w-0 text-sm leading-tight font-medium text-slate-200">
                        {name}
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
