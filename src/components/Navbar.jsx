import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Eye, Menu, X } from 'lucide-react'
import { navLinks, profile } from '@/data/profile'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scroll-spy: highlight the section currently in view
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  // Mobile links: unlock scrolling first (the lock blocks anchor jumps), then scroll.
  const goTo = (e, href) => {
    e.preventDefault()
    document.body.style.overflow = ''
    setOpen(false)
    // Wait for the menu's exit animation so the smooth scroll isn't interrupted.
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
      history.replaceState(null, '', href)
    }, 300)
  }

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        open
          ? 'border-b border-white/8 bg-ink/97 backdrop-blur-xl'
          : scrolled
            ? 'border-b border-white/8 bg-ink/80 backdrop-blur-xl'
            : 'bg-transparent',
      )}
    >
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
        aria-label="Main navigation"
      >
        <a
          href="#home"
          className="font-display text-base font-bold tracking-tight text-white sm:text-lg"
          aria-label="Go to top"
        >
          <span className="text-gradient">{profile.shortName}</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => {
            const isActive = active === l.href.slice(1)
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={cn(
                    'relative rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                    isActive ? 'text-white' : 'text-slate-400 hover:text-white',
                  )}
                >
                  {l.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="bg-gradient-brand absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full"
                    />
                  )}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <Button
            as="a"
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            size="sm"
          >
            <Eye size={16} /> View CV
          </Button>
          <Button as="a" href={profile.resume} download size="sm">
            <Download size={16} /> Download CV
          </Button>
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className="rounded-lg p-2 text-slate-200 hover:bg-white/8 lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 pt-2 pb-6">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => goTo(e, l.href)}
                    className={cn(
                      'block rounded-xl px-4 py-3 text-base font-medium',
                      active === l.href.slice(1)
                        ? 'bg-white/8 text-white'
                        : 'text-slate-300 hover:bg-white/6',
                    )}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="pt-3">
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    as="a"
                    href={profile.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outline"
                    className="w-full"
                  >
                    <Eye size={16} /> View CV
                  </Button>
                  <Button as="a" href={profile.resume} download className="w-full">
                    <Download size={16} /> Download CV
                  </Button>
                </div>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
