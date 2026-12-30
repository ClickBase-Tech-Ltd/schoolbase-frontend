import { Metadata } from 'next'
import { CheckCircle, BarChart3, AlertCircle, Users, TrendingUp } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  alternates: { canonical: "https://schoolbase.live/use-cases/school-broadsheet" },
  title: 'Digital Broadsheet & Grade Book | SchoolBase',
  description:
    'Create and review digital school broadsheets across subjects and terms, then export available academic reports for school review.',
  keywords: [
    'school broadsheet software',
    'digital broadsheet',
    'grade book app',
    'academic broadsheet',
    'student performance tracking',
    'class broadsheet',
  ],
  openGraph: {
    title: 'Digital Broadsheet & Grade Book | SchoolBase',
    description: 'Review digital school broadsheets across subjects and terms, and export result reports for school review.',
  },
}

export default function SchoolBroadsheetPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="text-white py-20 px-4 sm:px-6 lg:px-8" style={{ background: 'linear-gradient(90deg, #0A66C2 0%, #084a9a 100%)' }}>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Professional Digital Broadsheets
          </h1>
          <p className="text-xl text-[#bfdbfe] mb-8">
            Organize assessment results across subjects and terms, review recorded performance, and export reports for school use.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/purchase"
              className="bg-white text-[#0A66C2] px-8 py-3 rounded-lg font-semibold hover:bg-[#eff6ff] transition-colors"
            >
              Start Free Trial
            </Link>
            <Link
              href="/demo"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#084a9a] transition-colors"
            >
              Request a Walkthrough
            </Link>
          </div>
        </div>
      </section>

      {/* The Problem */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 mb-12">The Excel Broadsheet Problem</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: AlertCircle,
                title: 'Formula maintenance',
                description: 'Spreadsheet-based result workflows may require staff to maintain and review calculations.'
              },
              {
                icon: Users,
                title: 'Separate files',
                description: 'When staff exchange separate files, it can take extra work to identify the current record.'
              },
              {
                icon: TrendingUp,
                title: 'Reviewing performance',
                description: 'School teams need a clear way to review recorded results by student, class, and subject.'
              },
              {
                icon: BarChart3,
                title: 'Sharing reports',
                description: 'Preparing a report for staff or families can involve additional steps when information is spread across tools.'
              },
            ].map((problem, idx) => (
              <div key={idx} className="p-6 bg-white border-l-4 border-[#0A66C2] rounded-lg shadow-sm">
                <problem.icon className="w-8 h-8 text-[#0A66C2] mb-4" />
                <h3 className="font-bold text-slate-900 mb-2">{problem.title}</h3>
                <p className="text-slate-600">{problem.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Solution */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-100">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">
            Organize School Results in a Broadsheet
          </h2>
          <div className="space-y-8">
            {[
              {
                step: '1',
                title: 'Set Up Your Broadsheet',
                description: 'Use the school’s configured subjects and grading settings for result entry and review.'
              },
              {
                step: '2',
                title: 'Teachers Enter Scores',
                description: 'Teachers record assessment results for their assigned classes using the school’s configured workflow.'
              },
              {
                step: '3',
                title: 'Performance review',
                description: 'Review available class and subject summaries based on recorded assessment results.'
              },
              {
                step: '4',
                title: 'Reports and exports',
                description: 'Prepare available broadsheet and academic reports for school review and sharing.'
              },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-[#0A66C2] text-white font-bold">
                    {item.step}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 mb-12">Broadsheet Features</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: 'Assessment settings',
                items: ['School-configured assessments', 'Recorded scores', 'Configured grading rules', 'Result review']
              },
              {
                title: 'Performance review',
                items: ['Available class summaries', 'Subject results', 'Student positions', 'Recorded assessment data']
              },
              {
                title: 'Result records',
                items: ['Teacher result entry', 'Class assessment records', 'School review workflow']
              },
              {
                title: 'Reports and access',
                items: ['Available exports', 'Printable reports', 'Report cards', 'Summary views']
              },
            ].map((section, idx) => (
              <div key={idx} className="p-6 bg-gradient-to-br from-blue-50 to-slate-50 rounded-lg border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-4 text-lg">{section.title}</h3>
                <ul className="space-y-3">
                  {section.items.map((item, iidx) => (
                    <li key={iidx} className="flex items-center gap-3 text-slate-700">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-100">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Who Uses SchoolBase Broadsheets?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                role: 'Class Teachers',
                uses: [
                  'Track student performance in class subjects',
                  'Calculate continuous assessment scores',
                  'Monitor progress throughout the term',
                  'Generate parent report cards'
                ]
              },
              {
                role: 'School Admins',
                uses: [
                  'Review school-wide performance',
                  'Compare class performance',
                  'Generate management reports',
                  'Plan interventions for struggling students'
                ]
              },
              {
                role: 'Subject Heads',
                uses: [
                  'Monitor subject performance across classes',
                  'Identify teaching gaps',
                  'Compare performance year-on-year',
                  'Support struggling classes'
                ]
              },
              {
                role: 'Principals',
                uses: [
                  'Review available school performance summaries',
                  'Make data-driven decisions',
                  'Report to board on academics',
                  'Identify areas needing support'
                ]
              },
            ].map((section, idx) => (
              <div key={idx} className="p-6 bg-white rounded-lg border border-slate-200">
                <h3 className="font-bold text-[#0A66C2] mb-4 text-lg">{section.role}</h3>
                <ul className="space-y-2">
                  {section.uses.map((use, uidx) => (
                    <li key={uidx} className="text-slate-700 flex gap-2">
                      <span className="text-green-500">✓</span>
                      {use}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#0A66C2] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">Broadsheet workflow capabilities</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                number: 'Results',
                label: 'Organized by class and subject'
              },
              {
                number: 'Review',
                label: 'School-configured assessment workflow'
              },
              {
                number: 'Reports',
                label: 'Available for school review'
              },
            ].map((stat, idx) => (
              <div key={idx}>
                <div className="text-4xl font-bold mb-2">{stat.number}</div>
                <p className="text-[#bfdbfe]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-[#0A66C2] to-[#084a9a] text-white rounded-lg p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Explore School Broadsheet Workflows</h2>
          <p className="text-[#bfdbfe] mb-8 text-lg">
            See how SchoolBase organizes assessment records, broadsheet review, and available report exports.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/purchase"
              className="bg-white text-[#0A66C2] px-8 py-3 rounded-lg font-semibold hover:bg-[#eff6ff] transition-colors"
            >
              Start Free Trial
            </Link>
            <Link
              href="/contact"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#084a9a] transition-colors"
            >
              Talk to Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
