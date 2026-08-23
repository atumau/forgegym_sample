export const SLOT_START_HOUR = 6;
export const SLOT_END_HOUR = 21;

export function isSunday(date: Date) {
  return date.getDay() === 0;
}

export function startOfDay(date: Date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

export function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function isPastDay(date: Date, now = new Date()) {
  return startOfDay(date).getTime() < startOfDay(now).getTime();
}

export function formatISODate(date: Date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function formatDisplayDate(date: Date) {
  return date.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatHourLabel(hour: number) {
  const suffix = hour >= 12 ? "PM" : "AM";
  const h = hour % 12 === 0 ? 12 : hour % 12;
  return `${h}:00 ${suffix}`;
}

export type TimeSlot = {
  hour: number;
  label: string;
  value: string;
  disabled: boolean;
};

export function getTimeSlots(date: Date, now = new Date()): TimeSlot[] {
  const today = isSameDay(date, now);
  const slots: TimeSlot[] = [];
  for (let hour = SLOT_START_HOUR; hour <= SLOT_END_HOUR; hour += 1) {
    const passed = today && (now.getHours() > hour || (now.getHours() === hour && now.getMinutes() > 0));
    slots.push({
      hour,
      label: formatHourLabel(hour),
      value: formatHourLabel(hour),
      disabled: passed,
    });
  }
  return slots;
}

export function monthMatrix(year: number, month: number) {
  const first = new Date(year, month, 1);
  const startWeekday = first.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: Array<Date | null> = [];
  for (let i = 0; i < startWeekday; i += 1) cells.push(null);
  for (let d = 1; d <= daysInMonth; d += 1) cells.push(new Date(year, month, d));
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export function canSelectDate(date: Date, now = new Date()) {
  if (isSunday(date)) return false;
  if (isPastDay(date, now)) return false;
  return true;
}
