import { KAYAN_BRAND } from "@/data/kayan-data";

function normalizeOrigin(value: string): string {
  const trimmed = value.trim();
  const withScheme = trimmed.includes("://") ? trimmed : `https://${trimmed}`;
  try {
    const url = new URL(withScheme);
    // Strip accidental trailing dots (e.g. "kayanmedia.com.") from env values.
    url.hostname = url.hostname.replace(/\.+$/, "");
    return url.origin;
  } catch {
    return trimmed.replace(/\/+$/, "");
  }
}

function hostnameOf(value?: string): string {
  if (!value) return "";
  const trimmed = value.trim();
  const withScheme = trimmed.includes("://") ? trimmed : `https://${trimmed}`;
  try {
    return new URL(withScheme).hostname.replace(/\.+$/, "").toLowerCase();
  } catch {
    return "";
  }
}

function isVercelAppHost(host: string): boolean {
  return host.endsWith(".vercel.app");
}

/**
 * Public origin used for metadata assets (og:image, twitter:image).
 * - Test/preview Vercel projects ("*.vercel.app") always resolve to their own
 *   stable project domain so share images return 200 on the preview itself,
 *   even if NEXT_PUBLIC_SITE_URL is set to the future official domain.
 * - Production/real deployments prefer NEXT_PUBLIC_SITE_URL, then the Vercel
 *   project production domain, then the deployment URL, then the official domain.
 */
export function getSiteUrl(): string {
  const projectProductionRaw = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  const projectProduction = projectProductionRaw ? normalizeOrigin(projectProductionRaw) : "";

  if (projectProduction && isVercelAppHost(hostnameOf(projectProduction))) {
    return projectProduction;
  }

  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return normalizeOrigin(explicit);

  if (projectProduction) return projectProduction;

  const deploymentUrl = process.env.VERCEL_URL?.trim();
  if (deploymentUrl) return normalizeOrigin(deploymentUrl);

  return KAYAN_BRAND.domain;
}

/** True for preview/test deployments hosted on *.vercel.app (must stay noindex). */
export function isPreviewSite(): boolean {
  const explicitHost = hostnameOf(process.env.NEXT_PUBLIC_SITE_URL);
  const projectHost = hostnameOf(process.env.VERCEL_PROJECT_PRODUCTION_URL);
  return isVercelAppHost(explicitHost) || isVercelAppHost(projectHost);
}
