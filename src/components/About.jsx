import { motion } from 'framer-motion'
import { Anchor, Brain, Code2, GraduationCap } from 'lucide-react'
import SectionHeading from '@/components/SectionHeading'
import { Card } from '@/components/ui/card'

const paragraphs = [
  "I'm Kadiyala Mani Naga Venkatesh, currently pursuing my third year of B.Tech in Computer Science and Data Science at Kakinada Institute of Engineering Technology.",
  'I am passionate about Full Stack Development, Artificial Intelligence, and Machine Learning.',
  'I enjoy developing practical applications, exploring modern technologies, and contributing to real-world software projects.',
  'I am also an NCC Navy Wing Cadet, which has helped me develop leadership, discipline, and teamwork skills.',
  'My goal is to become a skilled software developer and contribute to innovative technology solutions.',
]

const highlights = [
  { icon: Code2, title: 'Full Stack Developer', text: 'MERN stack & Flask apps' },
  { icon: Brain, title: 'AI/ML Enthusiast', text: 'Models, data & evaluation' },
  { icon: GraduationCap, title: 'Computer Science Student', text: 'B.Tech, 3rd year' },
  { icon: Anchor, title: 'NCC Navy Wing Cadet', text: 'Leadership & discipline' },
]

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="Who I am" title="About Me" />

        <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_1fr]">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="space-y-5 text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            {paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? 'text-slate-200' : ''}>
                {p}
              </p>
            ))}
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {highlights.map(({ icon: Icon, title, text }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <Card className="h-full p-5 hover:-translate-y-1">
                  <div className="bg-gradient-brand mb-4 flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-lg shadow-violet/30">
                    <Icon size={21} />
                  </div>
                  <h3 className="font-display font-semibold text-white">{title}</h3>
                  <p className="mt-1 text-sm text-slate-400">{text}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
