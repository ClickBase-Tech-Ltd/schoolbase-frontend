import type { Metadata } from "next";
import Link from "next/link";
import { ContentItem, ContentSection, PublicContentShell } from "@/components/public-content-shell";
import { siteUrl } from "@/lib/site-seo";

export const metadata: Metadata = {
  title: "Privacy Policy | SchoolBase",
  description: "How SchoolBase handles information used to provide its school management platform.",
  alternates: { canonical: `${siteUrl}/privacy` },
  openGraph: {
    title: "Privacy Policy | SchoolBase",
    description: "How SchoolBase handles information used to provide its school management platform.",
    url: `${siteUrl}/privacy`,
    type: "website",
  },
};
const sections = [
  ["Information schools provide", "Schools may add school, staff, student, guardian, academic, attendance, fee, payment, and communication records needed to operate their account."],
  ["How information is used", "We use information to provide SchoolBase, support school workflows, process subscriptions and payments, send service messages, maintain account security, and meet legal obligations."],
  ["School responsibility", "Schools decide what information to enter and remain responsible for using the platform lawfully, keeping account access private, and providing families with appropriate notices."],
  ["Service providers", "SchoolBase uses providers for hosting, email, payments, and messaging, and may use other providers where a feature is enabled. Providers process information as needed to supply their service. The school should not submit records that are unnecessary for its use of the platform."],
  ["Retention and requests", "Information is retained while needed to provide the service and meet applicable obligations. Retention can vary by record and school. For access, correction, export, or deletion requests, contact support@schoolbase.live; account-related requests may require the school’s authorization."],
];
export default function PrivacyPage() {
  return (
    <PublicContentShell
      eyebrow="Privacy"
      title="Clear handling for the information your school relies on."
      description="SchoolBase helps schools manage sensitive operational records. This policy explains the information we handle, why we use it, and how schools can contact us about their data."
    >
      <ContentSection
        title="Privacy policy"
        intro="Last reviewed: December 28, 2026. This policy describes the SchoolBase platform and public website. It should be read together with the school’s own privacy notices and agreements."
      >
        <div className="grid gap-4 md:grid-cols-2">
          {sections.map(([title, text]) => (
            <ContentItem key={title} title={title} text={text} />
          ))}
        </div>
      </ContentSection>
      <ContentSection
        title="Advertising and cookies"
        intro="SchoolBase may display clearly labelled sponsored placements on public editorial pages. Those placements are separate from Google AdSense. AdSense is disabled unless its credentials and consent-management configuration are supplied."
      >
        <p className="max-w-3xl text-base leading-7 text-muted">
          If Google AdSense is enabled, its script is limited to approved public educational resource articles and is loaded only after the configured consent manager provides an eligible consent signal. Google and its advertising partners may then use cookies or similar technologies to serve and measure ads, subject to applicable choices and settings. Google’s advertising information is available at{" "}
          <a
            className="font-semibold text-brand hover:underline"
            href="https://policies.google.com/technologies/ads"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google’s advertising privacy information
          </a>
          . You can manage Google ad settings in{" "}
          <a
            className="font-semibold text-brand hover:underline"
            href="https://myadcenter.google.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            My Ad Center
          </a>
          . See the{" "}
          <Link href="/cookie-policy" className="font-semibold text-brand hover:underline">
            Cookie Policy
          </Link>{" "}
          for details about session cookies, browser storage and advertising technologies. Contact{" "}
          <a className="font-semibold text-brand hover:underline" href="mailto:support@schoolbase.live">
            support@schoolbase.live
          </a>{" "}
          with privacy questions.
        </p>
      </ContentSection>
      <ContentSection title="Contact privacy support">
        <p className="max-w-2xl text-lg leading-8 text-muted">
          Questions about privacy, data access, or a school account can be sent to{" "}
          <a className="font-semibold text-brand hover:underline" href="mailto:support@schoolbase.live">
            support@schoolbase.live
          </a>
          .
        </p>
      </ContentSection>
    </PublicContentShell>
  );
}
