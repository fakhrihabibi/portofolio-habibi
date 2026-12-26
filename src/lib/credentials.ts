export function getCurrentYearMonthJakarta(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
  }).format(now);
}

/**
 * Computes static credential status against build date (Asia/Jakarta, YYYY-MM)
 * unless an explicit referenceYearMonth is provided for deterministic testing.
 * Static site output requires a rebuild to refresh time-based status.
 */
export function getCredentialStatus(
  expiryDate?: string | null,
  referenceYearMonth: string = getCurrentYearMonthJakarta(),
): { label: string; state: "active" | "expired" | "recorded" } {
  if (!expiryDate) {
    return { label: "No Expiry Recorded", state: "recorded" };
  }
  const normalized =
    expiryDate.length === 4 ? `${expiryDate}-12` : expiryDate.slice(0, 7);
  if (normalized < referenceYearMonth) {
    return { label: "Expired", state: "expired" };
  }
  return { label: "Active", state: "active" };
}
