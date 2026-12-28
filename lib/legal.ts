export const legalConfig = {
  appDisplayName: "GTA FREE STEM Opportunities",
  publisherName: "Rupayon Haldar",
  publisherRegion: "Ontario, Canada",
  currentAppleRelease: "1.0",
  effectiveDate: "August 6, 2026",
  effectiveDateIso: "2026-08-06",
  siteUrl: "https://gta-free-stem.pages.dev",
  privacyUrl: "https://gta-free-stem.pages.dev/privacy/",
  termsUrl: "https://gta-free-stem.pages.dev/terms/",
  supportUrl: "https://gta-free-stem.pages.dev/support/",
  sourceUrl: "https://github.com/rupayon123/gta-free-stem-opportunities",
  reportUrl: process.env.NEXT_PUBLIC_STEM_LOCAL === "1" || process.env.STEM_LOCAL_BUILD === "1" ? "/support/#ticket" : "https://rupayon-mission-control.rupayon123.chatgpt.site/report?project=gta-free-stem&source=web",
  supportIssueUrl:
    "https://github.com/rupayon123/gta-free-stem-opportunities/issues/new?template=support.yml",
  supportContactEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() ?? "",
  appleStandardEulaUrl: "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
} as const;

export function listingReportUrl(id: string) {
  const url = new URL(legalConfig.reportUrl,legalConfig.siteUrl);
  const listing = new URL(`/programs/${encodeURIComponent(id)}/`, legalConfig.siteUrl);
  url.searchParams.set("context", listing.href);
  return legalConfig.reportUrl.startsWith("/") ? url.pathname+url.search+url.hash : url.href;
}
