import type { CollectionEntry } from "astro:content";

export function schedule({ date, time }: CollectionEntry<"events">["data"]) {
  const times = Array.from(time.matchAll(/(\d{1,2}):(\d{2})\s*(AM|PM)/gi), ([, h, m, period]) => {
    const hour = Number(h) % 12 + (period.toUpperCase() === "PM" ? 12 : 0);
    return Date.parse(`${date}T${String(hour).padStart(2, "0")}:${m}:00+05:30`);
  });
  const [start, end = start + 3600000] = times;
  if (!Number.isFinite(start) || end <= start) throw new Error(`Invalid event schedule: ${date} ${time}`);
  return { start, end };
}

export function calendarUrl(event: CollectionEntry<"events">["data"], url: string) {
  const { start, end } = schedule(event);
  const stamp = (ms: number) => new Date(ms).toISOString().replace(/[-:]|\.\d{3}/g, "");
  const params = new URLSearchParams({
    action: "TEMPLATE", text: event.title, location: event.venue,
    dates: `${stamp(start)}/${stamp(end)}`, ctz: "Asia/Kolkata",
    details: `${event.summary}\n\n${url}`,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}
