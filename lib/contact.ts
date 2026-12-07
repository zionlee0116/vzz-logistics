export const contact = {
  email: 'inbound@vzzlogistics.com',
  /** International number without spaces or a plus sign. Placeholder until a real number is supplied. */
  whatsappE164: '2370000000',
};

export function mailtoHref(subject?: string, body?: string) {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString().replace(/\+/g, '%20');
  return query ? `mailto:${contact.email}?${query}` : `mailto:${contact.email}`;
}

export function whatsappNumber() {
  return contact.whatsappE164.replace(/\D/g, '');
}

export function whatsappDisplay() {
  const digits = whatsappNumber();
  if (!digits) return '';
  if (digits.startsWith('237')) {
    const local = digits.slice(3);
    if (local.length === 9) return `+237 ${local.slice(0, 3)} ${local.slice(3, 6)} ${local.slice(6)}`;
    if (local.length === 7) return `+237 ${local.slice(0, 3)} ${local.slice(3)}`;
    return `+237 ${local}`;
  }
  return `+${digits}`;
}

export function whatsappHref(message: string) {
  const number = whatsappNumber();
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
