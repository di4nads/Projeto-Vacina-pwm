export function getAgeMonths(dob) {
  if (!dob) return null;
  const birth = new Date(dob);
  const now = new Date();
  return (
    (now.getFullYear() - birth.getFullYear()) * 12 +
    (now.getMonth() - birth.getMonth())
  );
}

export function formatAge(dob) {
  const m = getAgeMonths(dob);
  if (!m) return "–";
  const years = Math.floor(m / 12);
  const months = m % 12;
  return `${years > 0 ? years + " ano(s), " : ""}${months} meses`;
}

export function formatBirthDate(dob) {
  if (!dob) return "";
  return new Date(dob + "T00:00:00").toLocaleDateString("pt-BR");
}
