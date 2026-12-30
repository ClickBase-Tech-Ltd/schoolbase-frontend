import { Metadata } from 'next'
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Clock,
  CreditCard,
  LayoutDashboard,
  MessageSquare,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Teacher Solutions | SchoolBase',
  description:
    'Manage classes, attendance, assessments, results and parent communication through connected school workflows for teachers.',
  alternates: { canonical: 'https://schoolbase.live/solutions/teachers' },
  keywords: [
    'teacher management system',
    'result publishing platform',
    'teacher communication app',
    'grade management system',
  ],
  openGraph: {
    title: 'Teacher Solutions | SchoolBase',
    description: 'Focus on teaching, let SchoolBase handle the paperwork',
  },
}

const statCards = [
  { label: 'Results workflow', value: 'Connected', sub: 'Enter, review and publish school results.', href: '/docs/academics', icon: TrendingUp },
  { label: 'Parent updates', value: 'Configured', sub: 'Coordinate school-family communication workflows.', href: '/docs/communication', icon: MessageSquare },
  { label: 'Class records', value: 'In context', sub: 'Keep classes, rosters and attendance organized.', href: '/docs/admin', icon: Users },
  { label: 'Reporting work', value: 'Organized', sub: 'Manage teaching and reporting workflows.', href: '/docs/teachers', icon: LayoutDashboard },
]

const featureCards = [
  { icon: TrendingUp, title: 'One-click result publishing', description: 'Enter grades once and publish to parents, students, and staff without extra admin steps.' },
  { icon: MessageSquare, title: 'Parent communication', description: 'Coordinate school-family updates through the communication workflows configured by the school.' },
  { icon: BookOpen, title: 'Grade and performance tracking', description: 'Track progress across subjects, terms, and academic years in a cleaner reporting flow.' },
  { icon: Clock, title: 'Structured reporting cycles', description: 'Organize grading workflows and routine follow-up tasks during the school term.' },
  { icon: Users, title: 'Class and student visibility', description: 'See class rosters, attendance, and student information in one shared workspace.' },
  { icon: Zap, title: 'Bulk grading support', description: 'Upload or update results efficiently across a class or year group without duplicate effort.' },
]

const quickWins = [
  'Spend less time on paperwork and more time teaching',
  'Manage result publishing through a consistent school workflow',
  'Coordinate parent updates through available school workflows',
  'Review class performance with clear subject-level insight',
  'Reduce admin stress during reporting cycles',
  'Stay focused on student outcomes instead of operational friction',
]

export default function TeachersPage() {
  return (
    <div className="overflow-hidden bg-background">
      <section className="relative border-b border-border bg-[#f6faff]">
        <div className="mx-auto grid max-w-6xl gap-14 px-6 py-20 sm:py-28 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
          <div className="relative z-10">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">For teachers</p>
            <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-6xl">
              Spend more time teaching and less time on admin.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted sm:text-xl">
              Keep results, parent communication, and class updates organized without wasting time on repetitive paperwork and manual reporting.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/signup" className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-hover">
                Get Started <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link href="#overview" className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-5 py-3 text-sm font-semibold text-foreground transition hover:border-brand hover:text-brand">
                See the overview
              </Link>
            </div>
          </div>

          <div className="relative min-h-[360px] lg:min-h-[430px]">
            <div className="absolute inset-4 border border-brand/20 bg-white shadow-[18px_18px_0_0_#dcecff] sm:inset-8" />
            <div className="relative flex min-h-[360px] flex-col justify-between border border-brand/30 bg-white p-6 shadow-xl sm:min-h-[430px] sm:p-9">
              <div className="flex items-center justify-between border-b border-border pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Teacher flow</p>
                  <p className="mt-2 text-xl font-semibold text-foreground">Teaching-first workflow</p>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand text-white"><BookOpen className="h-5 w-5" /></div>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {[
                  { label: 'Results', value: 'Connected', tone: 'bg-[#eaf4ff]' },
                  { label: 'Parents', value: 'Configured', tone: 'bg-[#f1f7f4]' },
                  { label: 'Tracking', value: 'Organized', tone: 'bg-[#fff7e8]' },
                  { label: 'Classes', value: 'In context', tone: 'bg-[#f2efff]' },
                  { label: 'Grading', value: 'Clear', tone: 'bg-[#edf7f8]' },
                  { label: 'Load', value: 'Lower', tone: 'bg-[#fff0f0]' },
                ].map((item) => (
                  <div key={item.label} className={`${item.tone} border border-black/5 p-4`}>
                    <p className="text-xs text-muted">{item.label}</p>
                    <p className="mt-3 text-xl font-semibold text-foreground">{item.value}</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-border pt-5 text-sm text-muted">
                <span className="font-semibold text-brand">Less paperwork.</span> More time for teaching, feedback, and student progress.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="overview" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">The core idea</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">Give teachers a cleaner system for results, class visibility, and communication.</h2>
            <p className="mt-5 text-lg leading-8 text-muted">SchoolBase removes the admin friction around grading, reporting, and updates so teaching can stay in the center of the school experience.</p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {featureCards.map((card) => {
              const Icon = card.icon
              return (
                <div key={card.title} className="border border-border bg-white p-6 transition hover:-translate-y-1 hover:border-brand/50 hover:shadow-lg">
                  <div className="flex h-11 w-11 items-center justify-center bg-brand-light text-brand">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-foreground">{card.title}</h3>
                  <p className="mt-3 leading-7 text-muted">{card.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-[#f6faff] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">A clearer teacher workflow</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">The teacher-side workflows that matter most.</h2>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {quickWins.map((item) => (
              <div key={item} className="flex items-start gap-3 border border-border bg-white p-5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                <span className="text-sm leading-7 text-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand py-16 text-white sm:py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">A better daily rhythm</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">Let SchoolBase carry the reporting burden while teaching stays central.</h2>
          </div>
          <Link href="/signup" className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-brand hover:bg-blue-50">Start Your School <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </section>
    </div>
  )
}
