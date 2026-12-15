const DAY_MS = 24 * 60 * 60 * 1000;

// Timestamp of this birthday's occurrence in a given year (year in the saved date is ignored)
function occurrence(birthday, year) {
  const [, month, day] = birthday.date.split("-").map(Number);
  const [hours, minutes] = birthday.time.split(":").map(Number);
  return new Date(year, month - 1, day, hours, minutes).getTime();
}

export function getBirthdayStatus(birthday, now) {
  const year = new Date(now).getFullYear();

  // Check last year's too, so a Dec 31 birthday is still "today" after midnight on Jan 1
  const times = [year - 1, year, year + 1].map((y) => occurrence(birthday, y));

  // isToday: now is within 24 hours after a birthday time
  if (times.some((t) => now >= t && now < t + DAY_MS)) {
    return { msLeft: 0, isToday: true };
  }

  // Otherwise count down to the next occurrence
  const next = times.find((t) => t > now);
  return { msLeft: next - now, isToday: false };
}

export function formatCountdown(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const d = Math.floor(total / 86400);
  const h = Math.floor((total % 86400) / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = String(total % 60).padStart(2, "0");
  return `${d}d ${h}h ${m}m ${s}s`;
}