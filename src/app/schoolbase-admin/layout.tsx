export const dynamic = "force-dynamic";

import { redirect } from "next/navigation";
import SharedLayout from "@/components/shared-layout";
import { getPlatformAdminSession } from "@/lib/auth";
import SharedWorkspaceClient from "@/app/schoolbase-admin/shared-workspace-client";
import PlatformActivityMonitor from "@/components/platform-activity-monitor";
import CountryCommunicationsNotifier from "@/components/country-communications-notifier";

const nav = [
  { href: "/schoolbase-admin", label: "Overview", icon: "LayoutDashboard" },
  { href: "/schoolbase-admin/schools", label: "Schools", icon: "Users", section: "Schools & lifecycle" },
  { href: "/schoolbase-admin/pending-signups", label: "Pending Signups", icon: "ClipboardCheck", section: "Schools & lifecycle" },
  { href: "/schoolbase-admin/setup-reminders", label: "Setup Reminders", icon: "Mail", section: "Schools & lifecycle" },
  { href: "/schoolbase-admin/insights", label: "School Insights", icon: "BarChart3", section: "Schools & lifecycle" },
  { href: "/schoolbase-admin/ai-growth", label: "AI Growth Centre", icon: "Sparkles", section: "Schools & lifecycle" },
  { href: "/schoolbase-admin/subscriptions", label: "Subscriptions & Renewals", icon: "CreditCard", section: "Billing" },
  { href: "/schoolbase-admin/support", label: "Support", icon: "Bell", section: "Customer operations" },
  { href: "/schoolbase-admin/shared-workspace", label: "Shared Workspace", icon: "CheckSquare", section: "Customer operations" },
  { href: "/schoolbase-admin/email-center", label: "Email Center", icon: "Mail", section: "Communications" },
  { href: "/schoolbase-admin/whatsapp", label: "WhatsApp", icon: "WhatsApp", section: "Communications" },
  { href: "/schoolbase-admin/campaign", label: "Campaign", icon: "Send", section: "Communications" },
  { href: "/schoolbase-admin/country-representatives", label: "Country Admins", icon: "Globe", section: "Regional operations" },
  { href: "/schoolbase-admin/country-communications", label: "Country communications", icon: "MessageSquare", badge: "COUNTRY_COMMS", section: "Regional operations" },
  { href: "/schoolbase-admin/ads", label: "Ads & Marketplace", icon: "Megaphone", section: "Product programs" },
  { href: "/schoolbase-admin/reviews", label: "Customer Reviews", icon: "Star", section: "Product programs" },
  { href: "/schoolbase-admin/videos", label: "Video Library", icon: "FileText", section: "Product programs" },
  { href: "/schoolbase-admin/id-cards", label: "ID Cards", icon: "WalletCards", section: "Product programs" },
  { href: "/schoolbase-admin/financing", label: "Tuition Financing", icon: "Building2", section: "Product programs" },
  {
    href: "/schoolbase-admin/competition",
    label: "Competition",
    icon: "Award",
    section: "Product programs",
    children: [
      { href: "/schoolbase-admin/competition/questions", label: "Competition Questions", icon: "BookOpen" },
      { href: "/schoolbase-admin/competition/challenges", label: "Competition Challenges", icon: "ClipboardCheck" },
      { href: "/schoolbase-admin/competition/exam-practices", label: "Exam Practice", icon: "GraduationCap" },
      { href: "/schoolbase-admin/competition/achievements", label: "Competition Achievements", icon: "Sparkles" },
      { href: "/schoolbase-admin/competition/tournaments", label: "Competition Tournaments", icon: "Award" },
      { href: "/schoolbase-admin/competition/sponsors", label: "Competition Sponsors", icon: "Megaphone" },
      { href: "/schoolbase-admin/competition/prizes-certificates", label: "Competition Prizes & Certificates", icon: "Award" },
    ],
  },
  { href: "/schoolbase-admin/audit", label: "Audit Trail", icon: "ClipboardList", section: "Governance & platform" },
  { href: "/schoolbase-admin/operations", label: "Operations", icon: "Activity", section: "Governance & platform" },
  { href: "/schoolbase-admin/settings", label: "Settings", icon: "Settings", section: "Governance & platform" },
];

export default async function PlatformAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getPlatformAdminSession();

  // Redirect to login if not authenticated or not a platform admin
  if (!session) {
    redirect("/login");
  }

  return (
    <SharedLayout
      navItems={nav}
      school={{ name: "SchoolBase Platform", city: "Africa", country: "All" }}
      session={session}
      logoHref="/schoolbase-admin"
      logoutRedirectUrl="/login"
    >
      {children}
      <SharedWorkspaceClient />
      <PlatformActivityMonitor />
      <CountryCommunicationsNotifier platformAdmin />
    </SharedLayout>
  );
}
