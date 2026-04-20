export function formatPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  const d = digits.startsWith('7') ? digits.slice(1) : digits;
  const p = d.padEnd(10, '_');
  return `+7 (${p.slice(0, 3)}) ${p.slice(3, 6)}-${p.slice(6, 8)}-${p.slice(8, 10)}`;
}

export function extractDigits(masked: string): string {
  return masked.replace(/\D/g, '');
}
