/**
 * Zero-cost .ics calendar exporter for Google Calendar, Apple Calendar & Outlook.
 * Turns any 7-day study plan into real daily focus blocks locally in the browser.
 */
export interface StudyPlanEvent {
  dayOffset: number; // 0 = tomorrow, 1 = day after, etc.
  title: string;
  description: string;
  durationMinutes: number;
}

function formatIcsDate(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    `${date.getUTCFullYear()}` +
    `${pad(date.getUTCMonth() + 1)}` +
    `${pad(date.getUTCDate())}T` +
    `${pad(date.getUTCHours())}` +
    `${pad(date.getUTCMinutes())}00Z`
  );
}

function escapeIcs(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

export function downloadStudyPlanIcs(
  planName: string,
  events: StudyPlanEvent[],
  startHourLocal = 19
): void {
  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//ParallelLearn//Study Plan//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
  ];

  const base = new Date();
  base.setHours(startHourLocal, 0, 0, 0);

  events.forEach((ev, idx) => {
    const start = new Date(base);
    start.setDate(start.getDate() + ev.dayOffset + 1);
    const end = new Date(start.getTime() + Math.max(15, ev.durationMinutes) * 60_000);

    lines.push("BEGIN:VEVENT");
    lines.push(`UID:parallellearn-${Date.now()}-${idx}@parallellearn.local`);
    lines.push(`DTSTAMP:${formatIcsDate(new Date())}`);
    lines.push(`DTSTART:${formatIcsDate(start)}`);
    lines.push(`DTEND:${formatIcsDate(end)}`);
    lines.push(`SUMMARY:${escapeIcs(`[ParallelLearn] ${ev.title}`)}`);
    lines.push(`DESCRIPTION:${escapeIcs(`${ev.description} — Plan: ${planName}`)}`);
    lines.push("END:VEVENT");
  });

  lines.push("END:VCALENDAR");

  const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${planName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-study-plan.ics`;
  a.click();
  URL.revokeObjectURL(url);
}
