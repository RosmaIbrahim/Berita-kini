export function formatDate(isoString, fullMonth = false) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (isNaN(date.getTime())) return isoString;

  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: fullMonth ? 'long' : 'short',
    year: 'numeric',
  });
}
