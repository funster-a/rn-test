export function validateIIN(iin: string): boolean {
  if (!/^\d{12}$/.test(iin)) return false;
  const weights1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  const weights2 = [3, 4, 5, 6, 7, 8, 9, 10, 11, 1, 2];
  const digits = iin.split('').map(Number);
  let sum = weights1.reduce((acc, w, i) => acc + w * digits[i], 0);
  let control = sum % 11;
  if (control === 10) {
    sum = weights2.reduce((acc, w, i) => acc + w * digits[i], 0);
    control = sum % 11;
  }
  return control === digits[11];
}
