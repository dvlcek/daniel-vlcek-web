import { createHash } from "node:crypto";
import { GoogleCalendarProvider } from "@/lib/booking/calendar/google";
import type { CalendarProvider } from "@/lib/booking/calendar/provider";

export function isGoogleCalendarConfigured(): boolean {
  return Boolean(process.env.GOOGLE_CALENDAR_CLIENT_ID &&
    process.env.GOOGLE_CALENDAR_CLIENT_SECRET &&
    process.env.GOOGLE_CALENDAR_REFRESH_TOKEN);
}

let cached: { fingerprint: string; provider: CalendarProvider } | undefined;

export function getCalendarProvider(): CalendarProvider | null {
  if (!isGoogleCalendarConfigured()) {
    cached = undefined;
    return null;
  }
  // Reuse the warm OAuth client only while credentials and the selected calendar match.
  const fingerprint = createHash("sha256").update(JSON.stringify([
    process.env.GOOGLE_CALENDAR_CLIENT_ID,
    process.env.GOOGLE_CALENDAR_CLIENT_SECRET,
    process.env.GOOGLE_CALENDAR_REFRESH_TOKEN,
    process.env.GOOGLE_CALENDAR_ID ?? "primary",
  ])).digest("hex");
  if (cached?.fingerprint !== fingerprint) cached = { fingerprint, provider: new GoogleCalendarProvider() };
  return cached.provider;
}
