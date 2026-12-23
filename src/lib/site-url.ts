import { KAYAN_BRAND } from "@/data/kayan-data";

function cleanHost(value: string): string {
  return value.replace(/^https?:\/\//, "").replace(/\/+$/, "");
}

/**
 * Public origin used for metadata assets (og:image, twitter:image).
 * Priority: explicit NEXT_PUBLIC_SITE_URL -> Vercel project production domain
 * (stable domain of the project, e.g. kayan-media-test.vercel.app on preview
 * or kayanmedia.com in production) -> deployment URL -> official domain.
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  const projectProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (projectProduction) return `https://${cleanHost(projectProduction)}`;

  const deploymentUrl = process.env.VERCEL_URL?.trim();
  if (deploymentUrl) return `https://${cleanHost(deploymentUrl)}`;

  return KAYAN_BRAND.domain;
}

/** True for preview/test deployments hosted on *.vercel.app (must stay noindex). */
export function isPreviewSite(): boolean {
  try {
    return new URL(getSiteUrl()).hostname.endsWith(".vercel.app");
  } catch {
    return false;
  }
}
