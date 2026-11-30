import { EventItem } from '../types';

export interface CalendarGridDay {
  date: Date;
  isoKey: string;
  dayNumber: number;
  inCurrentMonth: boolean;
  isToday: boolean;
}

/**
 * Formats a Date instance into a local YYYY-MM-DD key without UTC timezone drift.
 */
export function toISODateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Formats a YYYY-MM-DD string into a readable display string like "Sun, Dec 6, 2026".
 */
export function formatEventDisplayDate(isoDate: string): string {
  if (!isoDate) return '';
  const match = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return isoDate;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const dt = new Date(year, month, day);
  if (Number.isNaN(dt.getTime())) return isoDate;

  return dt.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Parses an EventItem's rawDate or human-readable date string into a local Date.
 */
export function parseEventDate(event: Pick<EventItem, 'rawDate' | 'date'>): Date | null {
  const candidates = [event.rawDate, event.date].filter(Boolean);

  for (const raw of candidates) {
    const trimmed = raw.trim();
    if (!trimmed) continue;

    // 1. Strict YYYY-MM-DD (or YYYY-MM-DDTHH:mm...)
    const isoMatch = trimmed.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:$|T|\s)/);
    if (isoMatch) {
      const year = Number(isoMatch[1]);
      const month = Number(isoMatch[2]) - 1;
      const day = Number(isoMatch[3]);
      const d = new Date(year, month, day);
      if (!Number.isNaN(d.getTime())) return d;
    }

    // 2. Strip leading weekday name e.g. "Sunday, Sept 28, 2026" -> "Sept 28, 2026"
    const withoutWeekday = trimmed.replace(
      /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|Mon|Tue|Wed|Thu|Fri|Sat|Sun),?\s+/i,
      ''
    );
    const normalizedMonth = withoutWeekday.replace(/\bSept\b/i, 'Sep');
    const parsedTimestamp = Date.parse(normalizedMonth);
    if (!Number.isNaN(parsedTimestamp)) {
      const parsed = new Date(parsedTimestamp);
      return new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate());
    }
  }

  return null;
}

/**
 * Returns the 42-cell (6-week) Sunday-to-Saturday calendar grid for a given year/month.
 */
export function getCalendarGridDays(year: number, month: number): CalendarGridDay[] {
  const todayKey = toISODateKey(new Date());
  const firstOfMonth = new Date(year, month, 1);
  const startDayOfWeek = firstOfMonth.getDay(); // 0 (Sun) - 6 (Sat)
  const gridStart = new Date(year, month, 1 - startDayOfWeek);

  const days: CalendarGridDay[] = [];
  for (let i = 0; i < 42; i++) {
    const cellDate = new Date(
      gridStart.getFullYear(),
      gridStart.getMonth(),
      gridStart.getDate() + i
    );
    const isoKey = toISODateKey(cellDate);
    days.push({
      date: cellDate,
      isoKey,
      dayNumber: cellDate.getDate(),
      inCurrentMonth: cellDate.getMonth() === month && cellDate.getFullYear() === year,
      isToday: isoKey === todayKey,
    });
  }

  return days;
}

export const EVENT_CATEGORY_META: Record<
  EventItem['category'],
  { label: string; dotClass: string; badgeClass: string; borderClass: string }
> = {
  worship: {
    label: 'Monthly Worship',
    dotClass: 'bg-[#B5122B]',
    badgeClass: 'bg-red-50 text-[#B5122B] border-red-200',
    borderClass: 'border-[#B5122B]/30',
  },
  fellowship: {
    label: 'Fellowship',
    dotClass: 'bg-[#4B3B72]',
    badgeClass: 'bg-purple-50 text-[#4B3B72] border-purple-200',
    borderClass: 'border-[#4B3B72]/30',
  },
  crusade: {
    label: 'Missions & Crusade',
    dotClass: 'bg-[#D6A72C]',
    badgeClass: 'bg-amber-50 text-[#8B6508] border-amber-200',
    borderClass: 'border-[#D6A72C]/40',
  },
  family: {
    label: 'Beyond the Wedding Day',
    dotClass: 'bg-rose-600',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
    borderClass: 'border-rose-300',
  },
  conference: {
    label: 'Conference',
    dotClass: 'bg-indigo-600',
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    borderClass: 'border-indigo-300',
  },
};
