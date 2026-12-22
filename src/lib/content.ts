/** Text wrapped in [square brackets] is a placeholder waiting for real content. */
export function isPlaceholder(value: unknown): boolean {
  return typeof value === 'string' && /^\s*\[.*\]\s*$/s.test(value);
}

export function hasPlaceholder(value: unknown): boolean {
  if (value && typeof value === 'object') return Object.values(value).some(hasPlaceholder);
  return isPlaceholder(value);
}

/** Trimmed text, or '' for anything that is not text. */
export function text(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

/** Trimmed, non-empty strings from a list that may be missing or messy. */
export function textList(value: unknown): string[] {
  return Array.isArray(value) ? value.map(text).filter(Boolean) : [];
}

/** A normalised http(s) address, or null. Adds https:// when it was left off. */
export function webUrl(value: unknown): string | null {
  let raw = text(value);
  if (!raw || isPlaceholder(raw) || /\s/.test(raw)) return null;
  if (!/^[a-z][a-z0-9+.-]*:/i.test(raw)) raw = `https://${raw}`;
  try {
    const url = new URL(raw);
    return /^https?:$/.test(url.protocol) && url.hostname.includes('.') ? url.href : null;
  } catch {
    return null;
  }
}

/** Digits for tel: and sms: links, or null when it is not a usable number. */
export function phoneDigits(value: unknown): string | null {
  const raw = text(value);
  if (isPlaceholder(raw)) return null;
  const digits = raw.replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 15) return null;
  if (raw.startsWith('+')) return `+${digits}`;
  if (digits.length === 10) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith('1')) return `+${digits}`;
  return digits;
}

export function emailAddress(value: unknown): string | null {
  const raw = text(value);
  return /^[^\s@<>?&,;:"]+@[^\s@<>?&,;:"]+\.[^\s@<>?&,;:"]+$/.test(raw) ? raw : null;
}
