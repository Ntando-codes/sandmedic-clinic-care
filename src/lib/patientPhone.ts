export function normalizeCellphone(phone: string): string {
  const digits = phone.replace(/\D/g, "");

  if (digits.startsWith("27") && digits.length === 11) {
    return `0${digits.slice(2)}`;
  }

  if (digits.length === 9) {
    return `0${digits}`;
  }

  return digits;
}

export function cellphoneSearchPatterns(phone: string): string[] {
  const normalized = normalizeCellphone(phone);
  if (!normalized) return [];

  const equivalents = new Set([normalized]);
  if (normalized.startsWith("0") && normalized.length === 10) {
    equivalents.add(`27${normalized.slice(1)}`);
  }

  return [...equivalents].map((digits) => `%${digits.split("").join("%")}%`);
}

export function findPatientsByCellphone<T extends { phone: string }>(
  patients: T[],
  phone: string,
): T[] {
  const normalized = normalizeCellphone(phone);
  if (!normalized) return [];

  return patients.filter((patient) => normalizeCellphone(patient.phone) === normalized);
}