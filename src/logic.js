export function daysUntilDueDate(chore, now) {
  const MILLIS_PER_DAY = (3600 * 1000 * 24);
  const diff = new Date(chore.due) - now;
  return Math.round(diff / MILLIS_PER_DAY);
}

export function calcDue(chore, now) {
  const days = daysUntilDueDate(chore, now);
  if (chore.repeat.startsWith('o:')) {
    return ['on-demand', false];
  }
  if (days === -1) {
    return ['yesterday', true];
  }
  if (days === 0) {
    return ['today', false];
  }
  if (days === 1) {
    return ['tomorrow', false];
  }
  if (days < (-1)) {
    return [`${-days} days ago`, true];
  }
  if (days > 1) {
    return [`in ${days} days`, false];
  }
  return ['', false];
}

export function isOverdue(chore, now) {
  const [, overdue] = calcDue(chore, now);
  return overdue;
}
