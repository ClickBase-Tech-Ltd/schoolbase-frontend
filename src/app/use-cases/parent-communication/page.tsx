import { Metadata } from 'next'
import { MessageCircle, Users, Zap, CheckCircle } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Parent Communication Solution | SchoolBase',
  description:
    'Organize school announcements, fee updates and published-result notices using communication channels configured by each school.',
  keywords: [
    'parent communication app',
    'WhatsApp school messaging',
    'school announcements',
    'parent notification system',
  ],
  openGraph: {
    title: 'Parent Communication Solution | SchoolBase',
    description: 'Coordinate school-family updates through communication channels configured by the school.',
    url: 'https://schoolbase.live/use-cases/parent-communication',
    type: 'website',
  },
  alternates: { canonical: 'https://schoolbase.live/use-cases/parent-communication' },
}

export default function ParentCommunicationPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="text-white py-20 px-4 sm:px-6 lg:px-8" style={{ background: 'linear-gradient(90deg, #0A66C2 0%, #084a9a 100%)' }}>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Coordinate School Updates with Families
          </h1>
          <p className="text-xl text-[#bfdbfe] mb-8">
            SchoolBase supports school-managed announcements, fee updates, and published-result notices through the communication channels configured by each school.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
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
              Ask About WhatsApp
            </Link>
          </div>
        </div>
      </section>

      {/* Why WhatsApp */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
            Communication Families Can Access
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                emoji: '📱',
                title: 'Configured channels',
                description: 'Schools can use the communication options configured for their accounts and families.',
              },
              {
                emoji: '⚡',
                title: 'Message status',
                description: 'A sent message does not guarantee delivery or that a recipient has read it.',
              },
              {
                emoji: '✓',
                title: 'School-managed updates',
                description: 'Keep announcements and follow-up within the school’s configured communication workflows.',
              },
            ].map((item, idx) => (
              <div key={idx} className="text-center p-6 bg-white rounded-lg border border-slate-200">
                <div className="text-5xl mb-4">{item.emoji}</div>
                <h3 className="font-bold text-slate-900 mb-2 text-lg">{item.title}</h3>
                <p className="text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-100">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">
            Examples of School-Family Updates
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'Fee Reminders',
                description: 'Share fee reminders with intended parent groups through configured channels.',
              },
              {
                title: 'School Announcements',
                description: 'Important updates: holidays, events, policy changes.',
              },
              {
                title: 'Result Notifications',
                description: 'Let families know when the school publishes exam results.',
              },
              {
                title: 'Attendance Reports',
                description: 'Share attendance information made available by the school.',
              },
              {
                title: 'Urgent School Updates',
                description: 'Use the school’s configured channels to share time-sensitive information.',
              },
              {
                title: 'Event Invitations',
                description: 'Share event details and any response instructions with families.',
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg">
                <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">
            Communication Features
          </h2>
          <div className="space-y-4">
            {[
              'Organize school announcements and parent updates',
              'Use communication channels configured for the school',
              'Select the intended school audience for an update',
              'Share fee, attendance, and result information through supported workflows',
              'Review available message history and status information',
              'Follow the communication and consent settings applicable to each channel',
            ].map((feature, idx) => (
              <div key={idx} className="flex items-center gap-3 bg-[#eff6ff] p-4 rounded-lg">
                <CheckCircle className="w-5 h-5 text-[#0A66C2] flex-shrink-0" />
                <span className="text-slate-700">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-100">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">
            Impact on Your School
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { metric: 'Email', label: 'Configured school updates' },
              { metric: 'WhatsApp', label: 'Configured school messaging' },
              { metric: 'Portal', label: 'Parent visibility for linked records' },
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-lg text-center border-l-4 border-[#0A66C2]">
                <div className="text-4xl font-bold text-[#0A66C2] mb-2">{item.metric}</div>
                <p className="text-slate-700">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0A66C2] text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            Connect with Your Parents Today
          </h2>
          <p className="text-[#bfdbfe] mb-8 text-lg">
            See how SchoolBase supports school-managed communication with parents.
          </p>
          <Link
            href="/purchase"
            className="inline-block bg-white text-[#0A66C2] px-8 py-3 rounded-lg font-semibold hover:bg-[#eff6ff] transition-colors"
          >
            Start Free Trial
          </Link>
        </div>
      </section>
    </main>
  )
}
