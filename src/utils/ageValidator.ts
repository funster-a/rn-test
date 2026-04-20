export function validateAge(date: Date): { valid: boolean; error?: 'future' | 'min' | 'max' } {
  const now = new Date();
  if (date > now) return { valid: false, error: 'future' };
  const age = now.getFullYear() - date.getFullYear()
    - (now < new Date(now.getFullYear(), date.getMonth(), date.getDate()) ? 1 : 0);
  if (age < 18) return { valid: false, error: 'min' };
  if (age >= 65) return { valid: false, error: 'max' };
  return { valid: true };
}
