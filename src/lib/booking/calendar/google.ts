import {
  randomUUID,
} from "node:crypto";

// Only the Calendar client: the package root loads every Google API and adds over half a second to a cold start.
import { auth as googleAuth, calendar as googleCalendar, type calendar_v3 } from "googleapis/build/src/apis/calendar";

import {
  DateTime,
} from "luxon";

import type {
  CalendarEventResult,
  CalendarProvider,
  CreateCalendarEventInput,
  GetBusyPeriodsExcludingEventInput,
  GetBusyPeriodsInput,
  UpdateCalendarEventInput,
} from "@/lib/booking/calendar/provider";

import type {
  TimePeriod,
} from "@/lib/booking/types";

/* =========================================================
   CONFIG
========================================================= */

type GoogleCalendarConfig = {
  clientId: string;
  clientSecret: string;
  refreshToken: string;
  calendarId: string;
};

function getGoogleCalendarConfig(): GoogleCalendarConfig {
  const clientId =
    process.env
      .GOOGLE_CALENDAR_CLIENT_ID;

  const clientSecret =
    process.env
      .GOOGLE_CALENDAR_CLIENT_SECRET;

  const refreshToken =
    process.env
      .GOOGLE_CALENDAR_REFRESH_TOKEN;

  const calendarId =
    process.env
      .GOOGLE_CALENDAR_ID ??
    "primary";

  if (!clientId) {
    throw new Error(
      "GOOGLE_CALENDAR_CLIENT_ID is not configured.",
    );
  }

  if (!clientSecret) {
    throw new Error(
      "GOOGLE_CALENDAR_CLIENT_SECRET is not configured.",
    );
  }

  if (!refreshToken) {
    throw new Error(
      "GOOGLE_CALENDAR_REFRESH_TOKEN is not configured.",
    );
  }

  return {
    clientId,
    clientSecret,
    refreshToken,
    calendarId,
  };
}

/* =========================================================
   AUTH
========================================================= */

function createGoogleAuth() {
  const {
    clientId,
    clientSecret,
    refreshToken,
  } =
    getGoogleCalendarConfig();

  const auth =
    new googleAuth.OAuth2(
      clientId,
      clientSecret,
    );

  auth.setCredentials({
    refresh_token:
      refreshToken,
  });

  return auth;
}

/* =========================================================
   DATE HELPERS
========================================================= */

function parseGoogleEventDate({
  dateTime,
  date,
  timezone,
}: {
  dateTime:
    | string
    | null
    | undefined;

  date:
    | string
    | null
    | undefined;

  timezone:
    string;
}): Date | null {
  if (dateTime) {
    const parsed =
      new Date(
        dateTime,
      );

    return Number.isNaN(
      parsed.getTime(),
    )
      ? null
      : parsed;
  }

  if (!date) {
    return null;
  }

  const parsed =
    DateTime.fromISO(
      date,
      {
        zone:
          timezone,
      },
    ).startOf(
      "day",
    );

  return parsed.isValid
    ? parsed.toJSDate()
    : null;
}

/* =========================================================
   PROVIDER
========================================================= */

export class GoogleCalendarProvider
  implements CalendarProvider
{
  private readonly calendar;

  private readonly calendarId:
    string;

  constructor() {
    const {
      calendarId,
    } =
      getGoogleCalendarConfig();

    this.calendarId =
      calendarId;

    this.calendar =
      googleCalendar({
        timeout: 10_000,
        retry: false,
        version:
          "v3",

        auth:
          createGoogleAuth(),
      });
  }

  /* =======================================================
     FREE / BUSY

     Standard customer-facing availability.
  ======================================================= */

  async getBusyPeriods(
    input: GetBusyPeriodsInput,
  ): Promise<TimePeriod[]> {
    const response =
      await this.calendar.freebusy.query({
        requestBody: {
          timeMin:
            input.startsAt.toISOString(),

          timeMax:
            input.endsAt.toISOString(),

          items: [
            {
              id:
                this.calendarId,
            },
          ],
        },
      });

    const calendarData =
      response.data.calendars?.[
        this.calendarId
      ];

    // Google can return HTTP 200 with a per-calendar error. Missing/error
    // results must never be interpreted as an empty (fully available) diary.
    if (!calendarData || calendarData.errors?.length || !Array.isArray(calendarData.busy)) {
      throw new Error("Calendar availability could not be verified.");
    }

    const busy =
      calendarData?.busy ??
      [];

    return busy.flatMap(
      (
        period,
      ): TimePeriod[] => {
        if (
          !period.start ||
          !period.end
        ) {
          throw new Error("Calendar returned an invalid busy period.");
        }

        const startsAt =
          new Date(
            period.start,
          );

        const endsAt =
          new Date(
            period.end,
          );

        if (
          Number.isNaN(
            startsAt.getTime(),
          ) ||
          Number.isNaN(
            endsAt.getTime(),
          ) ||
          endsAt <=
            startsAt
        ) {
          throw new Error("Calendar returned an invalid busy period.");
        }

        return [
          {
            startsAt,
            endsAt,
          },
        ];
      },
    );
  }

  /* =======================================================
     BUSY PERIODS EXCLUDING ONE EVENT

     Used only when rescheduling an existing booking.

     Important:
     We intentionally use events.list instead of FreeBusy
     here.

     FreeBusy removes event identity. If the current booking
     overlaps another real event, blindly subtracting the
     current time range could incorrectly make occupied time
     appear available.

     Event-level results allow us to remove ONLY the exact
     Google event belonging to the booking being moved.
  ======================================================= */

  async getBusyPeriodsExcludingEvent(
    input:
      GetBusyPeriodsExcludingEventInput,
  ): Promise<TimePeriod[]> {
    const response =
      await this.calendar.events.list({
        calendarId:
          this.calendarId,

        timeMin:
          input.startsAt.toISOString(),

        timeMax:
          input.endsAt.toISOString(),

        singleEvents:
          true,

        showDeleted:
          false,

        orderBy:
          "startTime",

        maxResults:
          2500,
      });

    const calendarTimezone =
      response.data.timeZone ??
      "UTC";

    // Never approve a reschedule from an incomplete page of busy events.
    if (response.data.nextPageToken) {
      throw new Error("Calendar event list is incomplete; availability could not be verified.");
    }

    const events =
      response.data.items ??
      [];

    return events.flatMap(
      (
        event,
      ): TimePeriod[] => {
        /*
         * Remove only the Google event belonging to the
         * booking currently being rescheduled.
         */
        if (
          event.id ===
          input.excludeExternalEventId
        ) {
          return [];
        }

        /*
         * Cancelled and transparent events do not block
         * booking availability.
         */
        if (
          event.status ===
            "cancelled" ||
          event.transparency ===
            "transparent"
        ) {
          return [];
        }

        const startTimezone =
          event.start?.timeZone ??
          calendarTimezone;

        const endTimezone =
          event.end?.timeZone ??
          calendarTimezone;

        const startsAt =
          parseGoogleEventDate({
            dateTime:
              event.start
                ?.dateTime,

            date:
              event.start
                ?.date,

            timezone:
              startTimezone,
          });

        const endsAt =
          parseGoogleEventDate({
            dateTime:
              event.end
                ?.dateTime,

            date:
              event.end
                ?.date,

            timezone:
              endTimezone,
          });

        if (
          !startsAt ||
          !endsAt ||
          endsAt <=
            startsAt
        ) {
          return [];
        }

        return [
          {
            startsAt,
            endsAt,
          },
        ];
      },
    );
  }

  /* =======================================================
     CREATE EVENT

     Google Calendar is infrastructure only.

     The customer is intentionally NOT added as a Google
     attendee. Resend owns customer communication.
  ======================================================= */

  async createEvent(
    input: CreateCalendarEventInput,
  ): Promise<CalendarEventResult> {
    let response;
    try { response =
      await this.calendar.events.insert({
        calendarId:
          this.calendarId,

        conferenceDataVersion:
          1,

        requestBody: {
          id: input.externalEventId,
          extendedProperties: input.bookingId ? { private: { bookingId: input.bookingId } } : undefined,
          summary:
            input.title,

          description:
            input.description,

          start: {
            dateTime:
              input.startsAt.toISOString(),

            timeZone:
              input.timezone,
          },

          end: {
            dateTime:
              input.endsAt.toISOString(),

            timeZone:
              input.timezone,
          },

          /*
           * No customer attendees.
           */
          conferenceData: {
            createRequest: {
              requestId:
                input.externalEventId ?? randomUUID(),

              conferenceSolutionKey: {
                type:
                  "hangoutsMeet",
              },
            },
          },

          reminders: {
            useDefault:
              true,
          },
        },
      });

    } catch (error) {
      if (input.externalEventId && googleStatus(error) === 409) {
        const existing = await this.getEvent(input.externalEventId);
        if (existing && existing.bookingId === input.bookingId
          && existing.startsAt?.getTime() === input.startsAt.getTime()
          && existing.endsAt?.getTime() === input.endsAt.getTime()) return existing;
      }
      throw error;
    }
    return calendarEvent(response.data);
  }

  /* =======================================================
     UPDATE EVENT
  ======================================================= */

  async updateEvent(
    input: UpdateCalendarEventInput,
  ): Promise<CalendarEventResult> {
    const response =
      await this.calendar.events.patch({
        calendarId:
          this.calendarId,

        eventId:
          input.externalEventId,

        conferenceDataVersion:
          1,

        requestBody: {
          summary:
            input.title,

          description:
            input.description,

          start:
            input.startsAt
              ? {
                  dateTime:
                    input.startsAt.toISOString(),

                  timeZone:
                    input.timezone,
                }
              : undefined,

          end:
            input.endsAt
              ? {
                  dateTime:
                    input.endsAt.toISOString(),

                  timeZone:
                    input.timezone,
                }
              : undefined,

          /*
           * Again: no customer attendees.
           */
        },
      }, input.etag ? { headers: { "If-Match": input.etag } } : undefined);

    return calendarEvent(response.data);
  }

  /* =======================================================
     DELETE EVENT
  ======================================================= */

  async getEvent(externalEventId: string, repairMeeting = false): Promise<CalendarEventResult | null> {
    let data: calendar_v3.Schema$Event;
    try { data = (await this.calendar.events.get({ calendarId: this.calendarId, eventId: externalEventId })).data; }
    catch (error) { if ([404, 410].includes(googleStatus(error))) return null; throw error; }
    if (data.status === "cancelled") return null;
    // Pending conferences are polled on the next bounded worker run. Repair only absent/failed requests.
    if (repairMeeting && !calendarEvent(data).meetingUrl && data.etag
      && (!data.conferenceData?.createRequest || data.conferenceData.createRequest.status?.statusCode === "failure")) {
      data = (await this.calendar.events.patch({
        calendarId: this.calendarId, eventId: externalEventId, conferenceDataVersion: 1,
        requestBody: { conferenceData: { createRequest: { requestId: `${externalEventId}-meet-repair`, conferenceSolutionKey: { type: "hangoutsMeet" } } } },
      }, { headers: { "If-Match": data.etag } })).data;
    }
    return calendarEvent(data);
  }

  async cancelEvent(externalEventId: string, etag?: string): Promise<void> {
    try {
      await this.calendar.events.delete({ calendarId: this.calendarId, eventId: externalEventId }, etag ? { headers: { "If-Match": etag } } : undefined);
    } catch (error) { if (![404, 410].includes(googleStatus(error))) throw error; }
  }
}

export function googleStatus(error: unknown): number {
  if (!error || typeof error !== "object") return 0;
  const value = error as { code?: unknown; response?: { status?: unknown } };
  return Number(value.response?.status ?? value.code) || 0;
}

function calendarEvent(data: calendar_v3.Schema$Event): CalendarEventResult {
  if (!data.id) throw new Error("Calendar returned no event identity.");
  const startsAt = data.start?.dateTime ? new Date(data.start.dateTime) : undefined;
  const endsAt = data.end?.dateTime ? new Date(data.end.dateTime) : undefined;
  return {
    externalEventId: data.id, etag: data.etag ?? undefined,
    htmlUrl: data.htmlLink ?? undefined,
    meetingUrl: data.hangoutLink ?? data.conferenceData?.entryPoints?.find(p => p.entryPointType === "video")?.uri ?? undefined,
    startsAt, endsAt, bookingId: data.extendedProperties?.private?.bookingId,
  };
}
