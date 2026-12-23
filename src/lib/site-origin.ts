import { KAYAN_BRAND } from "@/data/kayan-data";

/**
 * Returns the public origin used for metadataBase / canonical / share assets.
 * Always defaults to the official production domain so preview deployments never
 * leak *.vercel.app URLs into og:image or other indexed metadata.
 * Set NEXT_PUBLIC_SITE_URL only when an explicit override is needed.
 */
export function getSiteOrigin(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");
  return KAYAN_BRAND.domain;
}
