import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowRight, Mail, Send } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { TypeAnimation } from 'react-type-animation'
import { profile } from '@/data/profile'
import { Button } from '@/components/ui/button'

const socials = [
  { label: 'GitHub', href: profile.github, icon: FaGithub, external: true },
  { label: 'LinkedIn', href: profile.linkedin, icon: FaLinkedinIn, external: true },
  { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
]

export default function Hero() {
  const reducedMotion = useReducedMotion()
  const sequence = profile.typed.flatMap((title) => [title, 1800])
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const rotateX = useSpring(useTransform(pointerY, [-1, 1], [4, -4]), {
    stiffness: 150,
    damping: 22,
  })
  const rotateY = useSpring(useTransform(pointerX, [-1, 1], [-4, 4]), {
    stiffness: 150,
    damping: 22,
  })

  const updatePhotoTilt = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    pointerX.set(((event.clientX - bounds.left) / bounds.width) * 2 - 1)
    pointerY.set(((event.clientY - bounds.top) / bounds.height) * 2 - 1)
  }

  const resetPhotoTilt = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <section id="home" className="relative flex min-h-screen items-center pt-24 pb-16">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Left: text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="order-2 text-center lg:order-1 lg:text-left"
        >
          <p className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs text-slate-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to internships &amp; opportunities
          </p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="font-display text-4xl leading-[1.1] font-bold text-white sm:text-5xl xl:text-6xl"
          >
            <span className="text-gradient">{profile.shortName}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mt-4 font-display text-sm leading-relaxed font-semibold text-slate-100 sm:text-base"
          >
            Full Stack Developer | AI/ML Enthusiast | Software Developer
          </motion.p>

          <div
            aria-label={profile.typed.join(' | ')}
            className="mt-1 h-7 font-display text-base font-semibold text-aqua sm:text-lg"
          >
            {reducedMotion ? (
              profile.typed[0]
            ) : (
              <TypeAnimation
                sequence={sequence}
                wrapper="span"
                speed={45}
                deletionSpeed={60}
                repeat={Infinity}
                cursor
              />
            )}
          </div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.26 }}
            className="mx-auto mt-4 max-w-xl leading-relaxed text-slate-300 lg:mx-0"
          >
            {profile.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.36 }}
            className="glass mx-auto mt-5 flex w-fit flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full px-4 py-2 font-mono text-[10px] leading-relaxed text-slate-200 sm:gap-x-2.5 sm:text-xs lg:mx-0"
          >
            <span aria-hidden="true" className="text-sm">🚀</span>
            <span>Building Projects</span>
            <span aria-hidden="true" className="text-aqua/60">|</span>
            <span>Learning New Technologies</span>
            <span aria-hidden="true" className="text-aqua/60">|</span>
            <span>Exploring AI</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.44 }}
            className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <Button as="a" href="#projects" size="lg">
              Explore My Projects <ArrowRight size={17} />
            </Button>
            <Button as="a" href="#contact" variant="outline" size="lg">
              Let&apos;s Connect <Send size={16} />
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.52 }}
            className="mt-6 flex items-center justify-center gap-3 lg:justify-start"
          >
            {socials.map(({ label, href, icon: Icon, external }) => (
              <motion.a
                key={label}
                href={href}
                aria-label={label}
                title={label}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                whileHover={{ y: -3, scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="glass flex h-11 w-11 items-center justify-center rounded-xl text-slate-300 transition-colors duration-300 hover:border-aqua/50 hover:text-aqua"
              >
                <Icon size={19} />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
          className="order-1 flex justify-center lg:order-2"
        >
          <motion.div
            animate={reducedMotion ? { y: 0 } : { y: [0, -14, 0] }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 6, repeat: Infinity, ease: 'easeInOut' }
            }
            onPointerMove={updatePhotoTilt}
            onPointerLeave={resetPhotoTilt}
            style={{ rotateX, rotateY, transformPerspective: 900 }}
            className="relative"
          >
            {/* soft glow */}
            <div className="bg-gradient-brand absolute -inset-6 rounded-full opacity-30 blur-3xl" />
            {/* rotating gradient ring */}
            <div className="relative h-64 w-64 rounded-full p-[4px] sm:h-80 sm:w-80 lg:h-96 lg:w-96">
              <div
                className="ring-spin absolute inset-0 rounded-full"
                style={{
                  background:
                    'conic-gradient(from 0deg, #8b5cf6, #3b82f6, #22d3ee, #8b5cf6)',
                }}
              />
              <div className="bg-ink relative h-full w-full overflow-hidden rounded-full p-1.5">
                <img
                  src={profile.photo}
                  alt={`Portrait of ${profile.name}`}
                  width="768"
                  height="768"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full rounded-full object-cover object-[50%_20%]"
                />
              </div>
            </div>
            <div className="glass absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full px-5 py-2 font-mono text-xs whitespace-nowrap text-slate-200 shadow-xl">
              <span className="text-aqua">&lt;</span> CS &amp; Data Science{' '}
              <span className="text-aqua">/&gt;</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
