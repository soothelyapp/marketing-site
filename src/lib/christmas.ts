// Snow and Soothe's hat show from 20 December to 1 January (visitor's own date), then switch off by themselves.
export function isChristmas(now = new Date()) {
  const month = now.getMonth();
  const day = now.getDate();
  return (month === 11 && day >= 20) || (month === 0 && day === 1);
}
