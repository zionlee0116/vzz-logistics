const CSRF_COOKIE = 'vzz_csrf';
const API_PREFIX = '/api/v1';

export type InquiryPayload = {
  contactName: string;
  companyName?: string;
  phone: string;
  material?: string;
  quantityTruckloads: number;
  pickup: string;
  delivery: string;
  requiredDate: string;
  additionalInfo?: string;
};

export type InquiryResult = {
  id: string;
  code: string;
};

function readCookie(name: string) {
  if (typeof document === 'undefined') return '';
  const match = document.cookie.split('; ').find((row) => row.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.split('=').slice(1).join('=')) : '';
}

export function newInquiryKey() {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function parseTruckloads(raw: string): number | null {
  const match = raw.replace(',', '').match(/\d+/);
  if (!match) return null;
  const n = Number(match[0]);
  if (!Number.isInteger(n) || n < 1 || n > 50) return null;
  return n;
}

export async function createPublicInquiry(payload: InquiryPayload, idempotencyKey: string): Promise<InquiryResult> {
  const csrf = await fetch(`${API_PREFIX}/auth/csrf`, { credentials: 'include' });
  if (!csrf.ok) throw new Error('csrf');
  const csrfBody = (await csrf.json().catch(() => ({}))) as { csrfToken?: string };
  const res = await fetch(`${API_PREFIX}/public/inquiries`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'content-type': 'application/json',
      'x-vzz-csrf': csrfBody.csrfToken || readCookie(CSRF_COOKIE),
      'Idempotency-Key': idempotencyKey,
    },
    body: JSON.stringify(payload),
  });
  const body = await res.json().catch(() => ({})) as { message?: string | string[]; code?: string; id?: string };
  if (!res.ok || !body.code) {
    const message = Array.isArray(body.message) ? body.message.join(', ') : String(body.message || '');
    throw new Error(message || 'request');
  }
  return { id: String(body.id ?? ''), code: body.code };
}
