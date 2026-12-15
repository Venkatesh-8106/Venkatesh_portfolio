import { Briefcase, CalendarDays, Building2 } from 'lucide-react'
import SectionHeading from '@/components/SectionHeading'
import { Card } from '@/components/ui/card'
import { Timeline, TimelineItem } from '@/components/Timeline'
import { experience } from '@/data/timeline'

export default function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="Where I've worked" title="Experience & Internship" />

        <Timeline>
          {experience.map((job, i) => (
            <TimelineItem key={job.role} icon={Briefcase} active index={i}>
              <Card className="p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold text-white">{job.role}</h3>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-aqua/30 bg-aqua/10 px-3 py-1 font-mono text-xs text-aqua">
                    <CalendarDays size={13} /> {job.period}
                  </span>
                </div>
                <p className="mt-3 flex items-start gap-2 text-slate-200">
                  <Building2 size={17} className="mt-1 shrink-0 text-violet-300" />
                  {job.org}
                </p>
                <p className="text-gradient mt-1 pl-6 text-sm font-semibold">{job.program}</p>

                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-slate-400 sm:text-base">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="bg-gradient-brand mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full" />
                      {p}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {job.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Card>
            </TimelineItem>
          ))}
        </Timeline>
      </div>
    </section>
  )
}
