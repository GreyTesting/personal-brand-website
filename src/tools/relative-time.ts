const lessThanAMinute = "less than a minute";
const minute = 60_000;
const day = 24 * 60 * minute;
const month = 30.44 * day;

function plural(count: number, unit: string) {
  return count + " " + unit + (count === 1 ? "" : "s");
}

/** The largest whole unit, rounded down (P01 brief §3.2). */
export function relativeTime(milliseconds: number) {
  if (milliseconds < minute) return lessThanAMinute;
  if (milliseconds < 60 * minute)
    return plural(Math.floor(milliseconds / minute), "minute");
  if (milliseconds < day)
    return plural(Math.floor(milliseconds / (60 * minute)), "hour");
  if (milliseconds < 60 * day)
    return plural(Math.floor(milliseconds / day), "day");
  const months = Math.floor(milliseconds / month);
  if (months < 24) return plural(months, "month");
  return plural(Math.floor(months / 12), "year");
}
