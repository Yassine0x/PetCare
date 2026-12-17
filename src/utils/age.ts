export function formatAge(birthDate: string, today = new Date()): string {
  const [year, month, day] = birthDate.split('-').map(Number);
  let months = (today.getFullYear() - year) * 12 + (today.getMonth() - (month - 1));
  if (today.getDate() < day) months -= 1;
  if (months < 0) return 'Not born yet';
  if (months < 1) return 'Less than a month';
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const parts: string[] = [];
  if (years > 0) parts.push(years + (years === 1 ? ' year' : ' years'));
  if (rest > 0) parts.push(rest + (rest === 1 ? ' month' : ' months'));
  return parts.join(' ');
}
