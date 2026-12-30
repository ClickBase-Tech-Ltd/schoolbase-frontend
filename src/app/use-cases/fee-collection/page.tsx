import { Metadata } from 'next'
import { TrendingDown, AlertCircle, CheckCircle, BarChart3 } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  alternates: { canonical: "https://schoolbase.live/use-cases/fee-collection" },
  title: 'Fee Collection Solution | SchoolBase',
  description:
    'Organize school fee collection with itemized schedules, payment tracking, reminders, receipts, and clear financial reports.',
  keywords: [
    'school fee collection software',
    'fee management system',
    'payment tracking school',
    'fee reminder system',
  ],
  openGraph: {
    title: 'Fee Collection Solution | SchoolBase',
    description: 'Organize fee schedules, invoices, payments and follow-up within a school fee-management workflow.',
  },
}

export default function FeeCollectionPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="text-white py-20 px-4 sm:px-6 lg:px-8" style={{ background: 'linear-gradient(90deg, #0A66C2 0%, #084a9a 100%)' }}>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Organize School Fee Collection
          </h1>
          <p className="text-xl text-[#bfdbfe] mb-8">
            Manage fee schedules, payment records, receipts, reminders, and available fee reports in one school workflow.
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
          <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
            The Fee Collection Problem
          </h2>
          <div className="space-y-6">
            {[
              {
                icon: TrendingDown,
                title: 'Fee follow-up',
                description:
                  'Schools need a consistent way to review balances and follow up on outstanding fee records.',
              },
              {
                icon: AlertCircle,
                title: 'Separate payment records',
                description:
                  'When fee and payment information is kept in separate places, staff may need extra steps to review it.',
              },
              {
                icon: BarChart3,
                title: 'Collection visibility',
                description:
                  'Organized records can help authorized staff review the payments and balances recorded for the school.',
              },
            ].map((item, idx) => {
              const Icon = item.icon
              return (
                <div key={idx} className="flex gap-4 items-start bg-red-50 p-6 rounded-lg border-l-4 border-red-500">
                  <Icon className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-slate-600">{item.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* The Solution */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-100">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">
            How SchoolBase Solves This
          </h2>
          <div className="space-y-8">
            {[
              {
                step: '1',
                title: 'Set Fees & Due Dates',
                description: 'Configure fees for each class/term. Set payment deadlines.',
              },
              {
                step: '2',
                title: 'Configured reminders',
                description:
                  'Use the reminder and communication workflows configured by the school for fee follow-up.',
              },
              {
                step: '3',
                title: 'Review payments',
                description:
                  'Review recorded payments, outstanding balances, and invoice information in the school workspace.',
              },
              {
                step: '4',
                title: 'Review fee activity',
                description:
                  'Use available fee reports to review recorded collection activity and outstanding items.',
              },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-6 items-start">
                <div className="bg-[#0A66C2] text-white rounded-full w-12 h-12 flex items-center justify-center font-bold flex-shrink-0">
                  {item.step}
                </div>
                <div className="bg-white p-6 rounded-lg flex-1">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">
            Fee workflow capabilities
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { metric: 'Clear', label: 'Fee schedules and balances' },
              { metric: 'Connected', label: 'Payment and invoice records' },
              { metric: 'Digital', label: 'Receipts and reports' },
              { metric: 'Visible', label: 'Outstanding items and history' },
            ].map((item, idx) => (
              <div key={idx} className="bg-[#eff6ff] p-8 rounded-lg text-center border-l-4 border-[#0A66C2]">
                <div className="text-4xl font-bold text-[#0A66C2] mb-2">{item.metric}</div>
                <p className="text-slate-700">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-100">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">
            Fee Collection Features
          </h2>
          <div className="space-y-4">
            {[
              'Fee schedules for classes, terms, and school-defined charges',
              'Manage fee records for students and classes',
              'Configured reminders and school-managed follow-up',
              'Review payment options available to the school',
              'Payment tracking dashboard',
              'Review adjustments supported by the school’s fee workflow',
              'Payment history and receipts',
              'Available reports for recorded fee activity',
              'Parent fee portal (parents see their balance)',
              'Parent access to fee information shared by the school',
            ].map((feature, idx) => (
              <div key={idx} className="flex items-center gap-3 bg-white p-4 rounded-lg">
                <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                <span className="text-slate-700">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0A66C2] text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            Transform Your Fee Collection Today
          </h2>
          <p className="text-[#bfdbfe] mb-8 text-lg">
            Give your finance team a clearer fee workflow with SchoolBase.
          </p>
          <Link
            href="/purchase"
            className="bg-white text-[#0A66C2] px-8 py-3 rounded-lg font-semibold hover:bg-[#eff6ff] transition-colors"
          >
            Start Free Trial
          </Link>
        </div>
      </section>
    </main>
  )
}
