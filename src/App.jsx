import { Suspense, lazy } from 'react'
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Skills from '@/components/Skills'
import Projects from '@/components/Projects'
import Experience from '@/components/Experience'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

const Atmosphere3D = lazy(() => import('@/components/Atmosphere3D'))

export default function App() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  })

  return (
    <MotionConfig reducedMotion="user">
      <>
        <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />
        <div className="page-bg" aria-hidden="true" />
        <Suspense fallback={null}>
          <Atmosphere3D />
        </Suspense>
        <div className="relative z-10">
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Contact />
          </main>
          <Footer />
        </div>
      </>
    </MotionConfig>
  )
}
