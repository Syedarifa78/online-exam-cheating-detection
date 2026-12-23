export function formatPercentage(value) {
  if (value === undefined || value === null) return "0%";
  return `${(value * 100).toFixed(1)}%`;
}

export function formatScore(value) {
  if (value === undefined || value === null) return "0.00";
  return Number(value).toFixed(2);
}
