import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock3, Mail, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { ContentItem, ContentSection, PublicContentShell } from "@/components/public-content-shell";
import { siteOgImage, siteUrl } from "@/lib/site-seo";

const OFFICIAL_PHONE = "+234 903 225 0338";
const OFFICIAL_PHONE_LINK = "+2349032250338";
const OFFICIAL_WHATSAPP_LINK = "https://wa.me/2349032250338";

export const metadata: Metadata = {
  title: "Contact SchoolBase | Talk to Our Team",
  description: "Contact the SchoolBase team for product questions, school onboarding, platform support, and guided walkthroughs.",
  alternates: { canonical: `${siteUrl}/contact` },
  openGraph: {
    title: "Contact SchoolBase",
    description: "Talk with the SchoolBase team about your school and how we can help.",
    url: `${siteUrl}/contact`,
    type: "website",
    images: [{ url: siteOgImage, width: 1200, height: 630, alt: "Contact SchoolBase" }],
  },
};

const contactOptions = [
  {
    title: "Email our team",
    description: "For product questions, account support, or a detailed message about your school.",
    action: "support@schoolbase.live",
    href: "mailto:support@schoolbase.live",
    icon: Mail,
    actionLabel: "Send an email",
  },
  {
    title: "Call SchoolBase",
    description: "Speak with our team during business hours, Monday to Friday, 9am–6pm WAT.",
    action: OFFICIAL_PHONE,
    href: `tel:${OFFICIAL_PHONE_LINK}`,
    icon: Phone,
    actionLabel: "Call our team",
  },
  {
    title: "Chat on WhatsApp",
    description: "Send a quick question or tell us what your school needs help with.",
    action: OFFICIAL_PHONE,
    href: OFFICIAL_WHATSAPP_LINK,
    icon: MessageCircle,
    actionLabel: "Start a WhatsApp chat",
  },
];

export default function ContactPage() {
  return (
    <PublicContentShell
      eyebrow="Contact SchoolBase"
      title="Let’s make your school’s next step clearer."
      description="Tell us what your school is working through. Our team can help you explore the platform, plan onboarding, or get support with an account."
      ctaTitle="Prefer a guided conversation?"
      ctaText="Book a walkthrough shaped around your school’s priorities and the workflows you want to improve."
      ctaHref="/demo"
      ctaLabel="Book a walkthrough"
    >
      <ContentSection
        title="Talk with our team"
        intro="Choose the contact option that works best for you. These are SchoolBase’s official support channels."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {contactOptions.map(({ title, description, action, href, icon: Icon, actionLabel }) => (
            <article key={title} className="flex h-full flex-col border border-border bg-white p-6 transition hover:border-brand/40 hover:shadow-lg">
              <div className="flex h-11 w-11 items-center justify-center bg-brand-light text-brand">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-foreground">{title}</h3>
              <p className="mt-2 flex-1 text-sm leading-7 text-muted">{description}</p>
              <p className="mt-5 break-words font-semibold text-foreground">{action}</p>
              <a
                href={href}
                target={href.startsWith("https://") ? "_blank" : undefined}
                rel={href.startsWith("https://") ? "noopener noreferrer" : undefined}
                className="mt-4 inline-flex min-h-11 items-center gap-2 self-start rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
              >
                {actionLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
        <div className="mt-5 flex items-start gap-3 border border-brand/15 bg-brand-light/50 p-4 text-sm leading-6 text-foreground">
          <Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
          <p><span className="font-semibold">Phone hours:</span> Monday to Friday, 9am–6pm West Africa Time (WAT).</p>
        </div>
      </ContentSection>

      <ContentSection
        title="How we can help"
        intro="Share what matters most to your school and we’ll help you find a practical way forward."
      >
        <div className="grid gap-4 md:grid-cols-3">
          <ContentItem title="Explore SchoolBase" text="Understand how administration, academics, fees, communication, and parent access work together." />
          <ContentItem title="Plan your rollout" text="Talk through your school structure, records, staff roles, and the first workflows to set up." />
          <ContentItem title="Get account support" text="Get help with onboarding, school setup, results, payments, communication, or parent access." />
        </div>
        <p className="mt-6 flex items-center gap-2 text-sm text-muted">
          <ShieldCheck className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
          For your security, don’t send passwords or student records in an email or WhatsApp message.
        </p>
        <Link href="/platform" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-hover">
          Explore the platform
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </ContentSection>
    </PublicContentShell>
  );
}
