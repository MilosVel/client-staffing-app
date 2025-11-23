export function formatPhoneNumber(number: string) {
  const numbersOnly = number.replace(/\D/g, '');

  return numbersOnly
    .replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3')
    .slice(0, 14);
}

export function sanitizePhoneInput(formattedNumber: string) {
  const sanitizedInput = formattedNumber.replace(/\D/g, '');
  return `+1${sanitizedInput}`;
}

export function removeLeadingOneFromPhone(serverPhoneNumber = '') {
  const strippedNumber = serverPhoneNumber.startsWith('+1')
    ? serverPhoneNumber.slice(2)
    : serverPhoneNumber;
  return formatPhoneNumber(strippedNumber);
}
