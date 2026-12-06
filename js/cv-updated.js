const updated = document.querySelector('.cv-updated');
const [year, month] = updated.dateTime.split('-').map(Number);
const now = new Date();
const monthsOld = (now.getFullYear() - year) * 12 + now.getMonth() + 1 - month;
const age = Math.max(0, Math.min(12, monthsOld));
const [from, to, fraction] = age <= 6
  ? ['recent', 'older', age / 6]
  : ['older', 'old', (age - 6) / 6];

updated.style.color = `color-mix(in oklab, var(--cv-${from}) ${100 * (1 - fraction)}%, var(--cv-${to}))`;
