export const approvedAdSenseResourceSlugs = new Set([
  "manage-school-fees-nigeria",
  "calculate-students-termly-results",
  "prepare-school-report-card",
  "manage-private-schools-ghana",
  "calculate-cumulative-averages",
  "create-school-budget",
  "school-financial-management-best-practices",
  "manage-school-admissions-online",
  "prepare-school-timetable",
  "calculate-class-positions",
  "manage-school-expenses",
  "keep-accurate-student-records",
  "improve-school-administration",
  "manage-outstanding-school-fees",
  "prepare-end-of-term-school-reports",
  "digitize-school-records",
  "manage-school-attendance",
  "benefits-school-management-software",
  "manage-multiple-school-branches",
  "improve-parent-school-communication",
  "manage-school-financial-reports",
  "organize-school-examination-records",
  "manage-private-schools-nigeria",
  "prepare-school-academic-calendar",
  "manage-student-admissions-west-africa",
]);

export function getAdSenseConfig() {
  const enabled = process.env.NEXT_PUBLIC_ADSENSE_ENABLED === "true";
  const publisherId = process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID?.trim() ?? "";
  const slotId = process.env.NEXT_PUBLIC_ADSENSE_SLOT_ID?.trim() ?? "";
  const consentScriptUrl = process.env.NEXT_PUBLIC_ADSENSE_CMP_SCRIPT_URL?.trim() ?? "";
  const certifiedCmpConfirmed = process.env.NEXT_PUBLIC_ADSENSE_CMP_CERTIFIED === "true";

  if (
    !enabled ||
    !certifiedCmpConfirmed ||
    !/^ca-pub-\d{16}$/.test(publisherId) ||
    !/^\d{1,20}$/.test(slotId) ||
    !isHttpsUrl(consentScriptUrl)
  ) {
    return null;
  }

  return { publisherId, slotId, consentScriptUrl };
}

function isHttpsUrl(value: string) {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}
