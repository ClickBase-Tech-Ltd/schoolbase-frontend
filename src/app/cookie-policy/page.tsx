import type { Metadata } from "next";
import Link from "next/link";
import { ContentSection, PublicContentShell } from "@/components/public-content-shell";
import { siteUrl } from "@/lib/site-seo";

export const metadata: Metadata = {
  title: "Cookie Policy | SchoolBase",
  description: "Learn how SchoolBase uses essential session cookies, browser storage preferences and, when enabled with consent, advertising technologies.",
  alternates: { canonical: `${siteUrl}/cookie-policy` },
  openGraph: {
    title: "Cookie Policy | SchoolBase",
    description: "How SchoolBase uses cookies and similar browser technologies.",
    url: `${siteUrl}/cookie-policy`,
    type: "website",
  },
};

export default function CookiePolicyPage() {
  return (
    <PublicContentShell
      eyebrow="Cookie policy"
      title="How SchoolBase uses cookies and browser storage."
      description="This page describes the cookies and similar technologies used by the SchoolBase website and platform. Last reviewed: December 28, 2026."
      ctaTitle="Questions about privacy?"
      ctaText="Contact the SchoolBase team about cookies, privacy or school data."
      ctaHref="/contact"
      ctaLabel="Contact us"
    >
      <ContentSection title="Essential session cookies" intro="The sign-in and platform workflows use cookies to maintain authenticated sessions and support secure routing.">
        <div className="max-w-3xl space-y-4 text-base leading-7 text-muted">
          <p>Depending on the sign-in flow, session cookies may include <code>schoolbase_session</code> and legacy session names used for compatibility. Authentication cookies are configured as HTTP-only; production settings also use secure transport. The main sign-in route currently sets a seven-day maximum age. Deleting or blocking these cookies can prevent sign-in or interrupt platform access.</p>
          <p>The application may also set <code>schoolSlug_v2</code> for one hour to identify a school subdomain during routing. It is HTTP-only and contains a signed value. These cookies support the service a user requests; they are not advertising cookies.</p>
        </div>
      </ContentSection>
      <ContentSection title="Browser storage preferences" intro="Some platform features save user-interface preferences in browser storage.">
        <div className="max-w-3xl space-y-4 text-base leading-7 text-muted">
          <p>Examples in the current application include theme and bell preferences, dismissed interface notices, and temporary notes for a platform administration session. Clearing browser storage may reset the related preference or notice. Do not use browser preferences or temporary notes to store passwords, payment details or student information.</p>
          <p>Storage used by authenticated tools may be present only when those tools are used. SchoolBase does not use these interface preferences to select advertising.</p>
        </div>
      </ContentSection>
      <ContentSection title="Advertising technologies and consent" intro="Google AdSense is disabled unless valid configuration is supplied and the required consent-management integration is available.">
        <div className="max-w-3xl space-y-4 text-base leading-7 text-muted">
          <p>If AdSense is enabled, its script is limited to approved public educational resource articles and is loaded only after the configured consent manager provides an eligible consent signal. Google and its advertising partners may then use cookies or similar technologies to serve and measure ads, subject to the consent choices and settings that apply.</p>
          <p>SchoolBase also has its own clearly labelled sponsored placements on selected editorial pages. Interactions with those placements may be recorded for placement reporting. These placements are separate from Google AdSense.</p>
          <p>Learn more in the <Link href="/privacy" className="font-semibold text-brand hover:underline">SchoolBase privacy policy</Link> and <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand hover:underline">Google’s advertising information</a>. You can change browser settings to manage cookies, though blocking essential cookies may affect sign-in functionality.</p>
        </div>
      </ContentSection>
    </PublicContentShell>
  );
}
