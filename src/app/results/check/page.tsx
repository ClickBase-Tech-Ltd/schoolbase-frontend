import type { Metadata } from "next";
import ResultCheckForm from "./check-form";

const title = "Check School Results Online | SchoolBase";
const description =
  "Use the SchoolBase results checker to view published student results with a school code, admission number, and result PIN.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "check school results online",
    "student result checker",
    "school results portal",
    "exam results checker",
    "SchoolBase results checker",
  ],
  alternates: {
    canonical: "https://schoolbase.live/results/check",
  },
  openGraph: {
    title,
    description,
    url: "https://schoolbase.live/results/check",
    siteName: "SchoolBase",
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

export default function PublicResultCheckPage() {
  return <ResultCheckForm />;
}
