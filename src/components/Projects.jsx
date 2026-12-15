import { motion } from 'framer-motion'
import { Cloud, Code2, ExternalLink, ShieldCheck, Sprout } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import SectionHeading from '@/components/SectionHeading'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { projects } from '@/data/projects'

const projectIcons = { sprout: Sprout, cloud: Cloud, code: Code2, permission: ShieldCheck }

function ProjectCard({ project, index }) {
  const Icon = projectIcons[project.icon] ?? Code2
  const hasGithub = Boolean(project.github?.trim())
  const hasDemo = Boolean(project.demo?.trim())

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, rotateX: 1.2, rotateY: -1.2 }}
      style={{ transformPerspective: 1100 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: (index % 2) * 0.1 }}
      className="h-full"
    >
      <Card
        className={`project-card group flex h-full flex-col overflow-hidden p-0 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-violet/10 ${
          project.featured ? 'featured-project-card' : ''
        }`}
      >
        {/* Thumbnail */}
        <div
          className={`relative flex h-28 items-center justify-center overflow-hidden bg-gradient-to-br sm:h-32 xl:h-36 ${project.gradient}`}
        >
          {project.thumbnail ? (
            <img
              src={project.thumbnail}
              alt={project.thumbnailAlt ?? ''}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <>
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    'radial-gradient(rgba(255,255,255,0.18) 1px, transparent 1px)',
                  backgroundSize: '18px 18px',
                }}
              />
              <div className="glass relative flex h-20 w-20 items-center justify-center rounded-2xl text-white transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                <Icon size={38} strokeWidth={1.6} />
              </div>
            </>
          )}
          {project.category && (
            <span className="glass absolute top-3 left-3 rounded-full px-2.5 py-1 font-mono text-[10px] text-cyan-100 sm:text-xs">
              {project.category}
            </span>
          )}
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-4 lg:p-5">
          <motion.h3
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="font-display text-base font-semibold text-white sm:text-lg xl:text-xl"
          >
            {project.title}
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.14 }}
            className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm"
          >
            {project.description}
          </motion.p>

          {project.features.length > 0 && (
            <ul className="mt-3 grid gap-1 text-xs text-slate-300 sm:text-sm">
              {project.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <span className="bg-gradient-brand mt-2 h-1.5 w-1.5 shrink-0 rounded-full" />
                  {f}
                </li>
              ))}
            </ul>
          )}

          {project.tech.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="inline-flex h-6 items-center rounded-full border border-violet/25 bg-violet/10 px-2.5 font-mono text-[10px] text-violet-200 sm:text-[11px]"
                >
                  {t}
                </span>
              ))}
            </div>
          ) : null}

          {/* Buttons stay pinned to the bottom so all cards align */}
          <div className="project-actions mt-auto flex flex-wrap gap-2 pt-4">
            {hasGithub && (
              <Button
                as="a"
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="sm"
                className="project-action-button"
              >
                <FaGithub size={16} /> GitHub Repository
              </Button>
            )}
            {hasDemo && (
              <Button
                as="a"
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                size="sm"
                className="project-action-button"
              >
                <ExternalLink size={16} /> Live Demo
              </Button>
            )}
            {!hasGithub && !hasDemo && (
              <p className="font-mono text-xs text-slate-500">
                {project.featured ? 'Repository and demo links to be added' : 'Links coming soon'}
              </p>
            )}
          </div>
        </div>
      </Card>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="What I've built"
          title="My Projects"
          subtitle="Hands-on projects combining web development with machine learning and APIs."
        />
        <div className="grid grid-cols-1 items-stretch gap-5 sm:auto-rows-fr sm:grid-cols-2 sm:gap-6 xl:grid-cols-3 xl:gap-7">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
