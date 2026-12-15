import { Mail } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { profile } from '@/data/profile'

const links = [
  { label: 'GitHub', href: profile.github, icon: FaGithub, external: true },
  { label: 'LinkedIn', href: profile.linkedin, icon: FaLinkedinIn, external: true },
  { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
]

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-white/8 bg-ink/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-10 text-center sm:px-8">
        <div>
          <p className="font-display text-xl font-bold text-white">{profile.shortName}</p>
          <p className="mt-1 text-sm text-slate-400">{profile.tagline}</p>
        </div>

        <div className="flex gap-3">
          {links.map(({ label, href, icon: Icon, external }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              title={label}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="glass flex h-10 w-10 items-center justify-center rounded-xl text-slate-300 transition-all hover:-translate-y-1 hover:border-aqua/50 hover:text-aqua"
            >
              <Icon size={17} />
            </a>
          ))}
        </div>

        <p className="text-xs text-slate-500">
          &copy; {YEAR} {profile.shortName}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
