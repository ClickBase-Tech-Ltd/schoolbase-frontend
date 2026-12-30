import type { Metadata } from 'next'
import { BedDouble, CalendarClock, MessageSquareText, Receipt, ShieldCheck, Users } from 'lucide-react'
import { SeoPageShell } from '@/components/seo-page-shell'

export const metadata: Metadata = {
  alternates: { canonical: "https://schoolbase.live/school-management-software-for-boarding-schools" },
  title: 'School Management Software for Boarding Schools | SchoolBase',
  description:
    'Explore SchoolBase for student records, academics, fees and family communication in boarding schools. Confirm boarding-specific workflows during a walkthrough.',
  keywords: [
    'school management software for boarding schools',
    'boarding school management system',
    'boarding school software',
    'hostel school management software',
  ],
}

export default function BoardingSchoolsPage() {
  return (
    <SeoPageShell
      eyebrow="BOARDING SCHOOLS"
      title="School Management Software for Boarding Schools"
      description="SchoolBase supports core student, academic, fee and family communication workflows for boarding schools. Confirm any hostel, room, leave, or student-movement requirements during a walkthrough before choosing a system."
      highlights={['Student records', 'Academic workflows', 'Fee information', 'Family communication']}
      features={[
        {
          title: 'Manage core school operations',
          description: 'Use student records, class assignments, fees, and academic workflows for the school’s general administration.',
          icon: BedDouble,
        },
        {
          title: 'Keep Parents Informed',
          description: 'Use communication workflows configured by the school to share fee, academic, and event information with families.',
          icon: MessageSquareText,
        },
        {
          title: 'Track Fees and Accounts Clearly',
          description: 'Monitor balances, issue invoices, and keep school finances organized with simple, transparent records.',
          icon: Receipt,
        },
        {
          title: 'Plan Schedules with Confidence',
          description: 'Coordinate academic calendars and school events through the school’s configured planning workflows.',
          icon: CalendarClock,
        },
        {
          title: 'Support Staff Across Departments',
          description: 'Give school staff access to information according to their assigned roles and responsibilities.',
          icon: Users,
        },
        {
          title: 'Role-based access',
          description: 'Use school roles and permissions to manage access to school information.',
          icon: ShieldCheck,
        },
      ]}
      proofItems={[
        {
          title: 'Core school workflows',
          detail: 'Review how student, academic, fee, and communication workflows fit the school’s existing processes.',
        },
        {
          title: 'Family communication',
          detail: 'Use the communication channels configured for the school to share updates with families.',
        },
        {
          title: 'Boarding-specific requirements',
          detail: 'Discuss hostel, room, leave, and student-movement workflows during a walkthrough; confirm that each required process is supported before adoption.',
        },
        {
          title: 'Evaluate school fit',
          detail: 'Compare the SchoolBase workflows with your school’s needs before moving records or changing staff processes.',
        },
      ]}
      primaryCtaLabel="Get Started"
      primaryHref="/signup"
      secondaryCtaLabel="Explore the Platform"
      secondaryHref="/platform"
    />
  )
}
