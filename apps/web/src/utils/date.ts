const IST_OFFSET_MS = 330 * 60 * 1000;

/** The next 5 am in India Standard Time, as a timestamp. */
export function nextFiveAmIst(now: number): number {
  const ist = new Date(now + IST_OFFSET_MS);

  let next =
    Date.UTC(
      ist.getUTCFullYear(),
      ist.getUTCMonth(),
      ist.getUTCDate(),
      5,
      0,
      0,
    ) - IST_OFFSET_MS;

  if (next <= now) {
    next += 24 * 60 * 60 * 1000;
  }

  return next;
}

export function formatDateTime(date: string | number | Date): string {
  const value = new Date(date);

  if (Number.isNaN(value.getTime())) {
    return "Unavailable";
  }

  return new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  }).format(value);
}
