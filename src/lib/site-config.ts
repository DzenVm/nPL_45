/**
 * Canonical domain, overridable for deployment previews through the environment.
 */
const FALLBACK_HOST = "xanbert.biz";

function resolveHost(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return FALLBACK_HOST;
  try {
    return new URL(raw).host;
  } catch {
    return raw.replace(/^https?:\/\//, "").replace(/\/+$/, "");
  }
}

const host = resolveHost();

export const siteConfig = {
  host,
  url: `https://${host}`,
  contactEmail: `kontakt@${host}`,
  supportEmail: `wsparcie@${host}`,
  locale: "pl_PL",
  language: "pl",
  themeColor: "#2f5d50",
  backgroundColor: "#f4efe6",
  isPlaceholderDomain: host === FALLBACK_HOST,
} as const;
