/** Link for calling a number as typed. Drops any extension, which would otherwise be dialled too. */
export function phoneHref(phone: string) {
  const digits = phone.split(/ext|x|#|,|;/i)[0].replace(/[^\d+]/g, "");
  return digits ? `tel:${digits}` : undefined;
}
