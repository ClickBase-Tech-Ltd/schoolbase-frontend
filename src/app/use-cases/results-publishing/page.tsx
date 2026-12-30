import { Metadata } from 'next'
import { CheckCircle, Clock, AlertCircle, BarChart3, Users } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  alternates: { canonical: "https://schoolbase.live/use-cases/results-publishing" },
  title: 'Result Publishing & Reporting Software | SchoolBase',
  description:
    'Publish school results through configured assessment, review, reporting, and parent-access workflows.',
  keywords: [
    'result publishing software',
    'school reporting software',
    'primary school reporting software',
    'grade publishing platform',
    'student result management',
    'digital report cards',
    'school grades software',
  ],
  openGraph: {
    title: 'Result Publishing & Reporting Software | SchoolBase',
    description: 'Review assessment data, publish school results, and provide access through the channels configured by each school.',
  },
}

export default function ResultsPublishingPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="text-white py-20 px-4 sm:px-6 lg:px-8" style={{ background: 'linear-gradient(90deg, #0A66C2 0%, #084a9a 100%)' }}>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Manage and Publish School Results
          </h1>
          <p className="text-xl text-[#bfdbfe] mb-8">
            Organize assessment entry, school review, and result publication in a controlled workflow.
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
          <h2 className="text-3xl font-bold text-slate-900 mb-12">Common result-publishing challenges</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: Clock,
                title: 'Disconnected records',
                description: 'When marks are kept in multiple places, staff may need extra steps to collate and review results.'
              },
              {
                icon: AlertCircle,
                title: 'Reviewing grades',
                description: 'A clear review step helps school staff check entries before results are made available.'
              },
              {
                icon: BarChart3,
                title: 'Reporting context',
                description: 'Connected assessment data can help school leaders review recorded results by class and subject.'
              },
              {
                icon: Users,
                title: 'Family access',
                description: 'Schools need a clear process for deciding when and how results are shared with students and families.'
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
            Result Publishing Made Easy
          </h2>
          <div className="space-y-8">
            {[
              {
                step: '1',
                title: 'Teachers enter assessment data',
                description: 'Teachers record marks for their assigned classes using the school’s configured academic workflow.'
              },
              {
                step: '2',
                title: 'Review and approval',
                description: 'Authorized school staff review recorded results and follow the school’s approval process.'
              },
              {
                step: '3',
                title: 'School-controlled publication',
                description: 'After school staff publish results, students and guardians can use the access options made available by the school.'
              },
              {
                step: '4',
                title: 'Result reporting',
                description: 'Review available class and subject summaries based on the school’s recorded assessment data.'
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
          <h2 className="text-3xl font-bold text-slate-900 mb-12">Result Publishing Features</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: 'Grade Entry',
                items: ['Assessment entry', 'Configured grading rules', 'Class and subject records', 'Result review']
              },
              {
                title: 'Quality Control',
                items: ['Review workflow', 'School approval process', 'Recorded result changes', 'Data checks']
              },
              {
                title: 'Publishing',
                items: ['School-controlled release', 'Published result access', 'Parent portal access where enabled', 'Print options']
              },
              {
                title: 'Reporting & Analytics',
                items: ['Class reports', 'Subject summaries', 'Performance review', 'Available report exports']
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

      {/* Before & After */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">A connected result workflow</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 bg-red-50 rounded-lg border-2 border-red-200">
              <h3 className="font-bold text-red-900 mb-6 text-lg">Separate processes can involve</h3>
              <ul className="space-y-3 text-red-800">
                <li>• Re-entering assessment information across tools</li>
                <li>• Manual review and handoffs</li>
                <li>• Separate steps for sharing results</li>
                <li>• Records spread across files and paper</li>
                <li>• Extra work to prepare summaries</li>
                <li>• More effort to trace changes</li>
              </ul>
            </div>
            <div className="p-8 bg-green-50 rounded-lg border-2 border-green-200">
              <h3 className="font-bold text-green-900 mb-6 text-lg">SchoolBase provides workflows for</h3>
              <ul className="space-y-3 text-green-800">
                <li>• Assessment entry and result review</li>
                <li>• School-configured grading rules</li>
                <li>• Controlled result publication</li>
                <li>• Digital academic records</li>
                <li>• Class and subject reporting</li>
                <li>• Parent access to published results</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#0A66C2] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">Result workflow capabilities</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                number: 'Entry',
                label: 'School-configured academic workflows'
              },
              {
                number: 'Review',
                label: 'School review before publication'
              },
              {
                number: 'Access',
                label: 'Results available after school publication'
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
          <h2 className="text-3xl font-bold mb-4">Explore a more organized results workflow.</h2>
          <p className="text-[#bfdbfe] mb-8 text-lg">
            Give your school a clearer result publishing workflow.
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
              Schedule Demo
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
