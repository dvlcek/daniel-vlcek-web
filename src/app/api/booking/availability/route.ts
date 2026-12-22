import { DateTime } from "luxon";
import { NextRequest, NextResponse } from "next/server";
import { getBookingAvailability } from "@/lib/booking/availability";
import { SecurityError, securityResponse } from "@/lib/security/http";
import { logSecurityFailure } from "@/lib/security/log";
import { limitRequest } from "@/lib/security/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const maxPendingKeys = 32;
const pending = new Map<string, ReturnType<typeof getBookingAvailability>>();

function noStoreJson(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store, max-age=0" } });
}

function loadAvailability(fromDate: string | undefined, days: number, fresh: boolean) {
  const input = { fromDate, days };
  if (fresh) return getBookingAvailability(input);
  const key = JSON.stringify([fromDate ?? null, days]);
  const existing = pending.get(key);
  if (existing) return existing;
  if (pending.size >= maxPendingKeys) return getBookingAvailability(input);
  const request = getBookingAvailability(input).finally(() => { pending.delete(key); });
  pending.set(key, request);
  return request;
}

export async function GET(request: NextRequest) {
  try {
    // Shared quotas apply even when a matching provider read is already in flight.
    await limitRequest(request, "availability");
    const params = request.nextUrl.searchParams;
    for (const name of ["from", "days", "fresh"]) {
      if (params.getAll(name).length > 1) {
        throw new SecurityError(400, "Duplicate availability parameter.");
      }
    }
    const from = params.get("from");
    if (from !== null && (!/^\d{4}-\d{2}-\d{2}$/.test(from) || !DateTime.fromISO(from).isValid)) {
      throw new SecurityError(400, "Invalid from date.");
    }
    const daysRaw = params.get("days");
    const days = daysRaw === null ? 14 : Number(daysRaw);
    if ((daysRaw !== null && !/^[1-9]\d?$/.test(daysRaw)) || days > 31) {
      throw new SecurityError(400, "Invalid days parameter.");
    }
    const fresh = params.get("fresh");
    if (fresh !== null && fresh !== "0" && fresh !== "1") {
      throw new SecurityError(400, "Invalid fresh parameter.");
    }
    const startedAt = performance.now();
    const availability = await loadAvailability(from ?? undefined, days, fresh === "1");
    const response = noStoreJson({ ok: true, ...availability });
    response.headers.set("Server-Timing", `availability;dur=${(performance.now() - startedAt).toFixed(1)}`);
    return response;
  } catch (error) {
    if (error instanceof SecurityError) return securityResponse(error, "booking_availability");
    logSecurityFailure("booking_availability", error);
    return noStoreJson({ ok: false, message: "Availability is temporarily unavailable." }, 500);
  }
}
