import { KAYAN_BRAND } from "@/data/kayan-data";

/**
 * Returns the public origin used for metadata assets (og:image, twitter:image).
 * On non-production Vercel deployments we point to the deployment URL so preview
 * share cards resolve to files that actually exist; canonical URLs stay on the
 * official domain.
 */
export function getSiteOrigin(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  const vercelEnv = process.env.VERCEL_ENV;
  const vercelUrl = process.env.VERCEL_URL;
  if (vercelEnv && vercelEnv !== "production" && vercelUrl) {
    return `https://${vercelUrl}`;
  }

  return KAYAN_BRAND.domain;
}
