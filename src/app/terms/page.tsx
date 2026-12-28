import type { Metadata } from "next";
import { ContentItem, ContentSection, PublicContentShell } from "@/components/public-content-shell";
import { siteOgImage, siteUrl } from "@/lib/site-seo";

export const metadata: Metadata = {
  title: "Terms of Service | SchoolBase",
  description: "Terms for using the SchoolBase school management platform, including subscription renewal and expiry.",
  alternates: { canonical: `${siteUrl}/terms` },
  openGraph: {
    title: "Terms of Service | SchoolBase",
    description: "Terms for using the SchoolBase school management platform.",
    url: `${siteUrl}/terms`,
    type: "website",
    images: [{ url: siteOgImage, width: 1200, height: 630, alt: "SchoolBase terms of service" }],
  },
};

const terms = [
  {
    title: "Using SchoolBase",
    text: "You may use SchoolBase for lawful school administration and related activities. Keep account details accurate and protect the credentials issued to your team.",
  },
  {
    title: "School content",
    text: "Your school remains responsible for the records and content it adds, including having the appropriate authority and notices for student, guardian, staff, and payment information.",
  },
  {
    title: "Acceptable use",
    text: "Do not attempt unauthorised access, disrupt the service, upload malicious code, misuse communication tools, or use SchoolBase for unlawful activity.",
  },
  {
    title: "Subscriptions and payment",
    text: "Plan prices, billing periods, and available payment methods are shown during purchase. Paid subscription terms are 90 days unless a different arrangement is expressly agreed in writing. The renewal, expiry, and service-restriction policy is set out below. Questions about an account or invoice can be sent to support@schoolbase.live.",
  },
  {
    title: "Service changes",
    text: "SchoolBase may improve, update, or retire parts of the service. We will take reasonable steps to communicate material changes that affect active customers.",
  },
  {
    title: "Questions",
    text: "These terms are governed by the applicable laws of Nigeria. Contact support@schoolbase.live with questions about these terms.",
  },
];

export default function TermsPage() {
  return (
    <PublicContentShell
      eyebrow="Terms"
      title="The terms for using SchoolBase responsibly."
      description="These terms set out the basic expectations for schools and users of the SchoolBase platform. Last updated: December 24, 2026."
    >
      <ContentSection title="Terms of service">
        <div className="grid gap-4 md:grid-cols-2">
          {terms.map(({ title, text }) => (
            <ContentItem key={title} title={title} text={text} />
          ))}
        </div>
      </ContentSection>
      <ContentSection
        title="Subscription renewal and expiry"
        intro="Please review this policy before purchasing or renewing a paid subscription. It explains the grace period and what may happen if a subscription is not renewed."
      >
        <article id="subscriptions-and-expiry" className="scroll-mt-24 border border-amber-200 bg-amber-50 p-6 sm:p-8">
          <h3 className="text-xl font-semibold text-foreground">What happens when a paid subscription expires?</h3>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-foreground">
            <li>A three-day renewal grace period starts from the subscription expiry time.</li>
            <li>If the subscription has not been renewed after the grace period, subscription-dependent services may be suspended. The automated check runs hourly, so the restriction can begin shortly after the deadline.</li>
            <li>School users can still sign in during suspension. An administrator can access the subscription page and renew.</li>
            <li>Once the renewal is successfully applied, subscription-dependent services are restored. Suspension for non-renewal does not itself delete school records.</li>
          </ol>
          <p className="mt-5 text-sm leading-6 text-muted">
            Renewal reminders are scheduled for 14, 7, 3, and 1 day before expiry, on expiry day, and approximately 24 hours before the grace period ends. Email delivery is not guaranteed, so schools should also monitor the expiry date shown in their subscription details.
          </p>
          <p className="mt-4 text-sm font-medium text-foreground">
            If a school needs help renewing, contact{" "}
            <a className="text-brand underline" href="mailto:support@schoolbase.live">support@schoolbase.live</a>.
          </p>
        </article>
      </ContentSection>
    </PublicContentShell>
  );
}
