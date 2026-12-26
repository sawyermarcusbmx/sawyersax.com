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

/** "Jazz", "Blues", "R&B" becomes "jazz, blues and R&B", for use inside a sentence. */
function inSentence(items: string[]): string {
  const words = items.map((item) => (/^\p{Lu}\p{Ll}/u.test(item) ? item[0].toLowerCase() + item.slice(1) : item));
  return words.length < 2 ? words.join('') : `${words.slice(0, -1).join(', ')} and ${words.at(-1)}`;
}

/** Swaps every {key} in any text inside `value` for that detail. An unknown key is a typo, so it throws. */
export function fillDetails<T>(value: T, details: Record<string, string>): T {
  if (typeof value === 'string') {
    return value.replace(/\{(\w+)\}/g, (token, key) => {
      if (!Object.hasOwn(details, key)) throw new Error(`content/: ${token} is not a detail in profile.json. Use one of: ${Object.keys(details).join(', ')}.`);
      return details[key];
    }) as T;
  }
  if (Array.isArray(value)) return value.map((v) => fillDetails(v, details)) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fillDetails(v, details)])) as T;
  }
  return value;
}

/** The details other content can use as {key}: each plain text or list of texts at the top of profile.json. */
export function detailsFrom(profile: Record<string, unknown>): Record<string, string> {
  const plain: Record<string, string> = {};
  const built: Record<string, string> = {};
  for (const [key, value] of Object.entries(profile)) {
    const isList = Array.isArray(value) && value.every((v) => typeof v === 'string');
    if (typeof value !== 'string' && !isList) continue;
    const words = isList ? inSentence(textList(value)) : text(value);
    (/\{\w+\}/.test(words) ? built : plain)[key] = words;
  }
  return { ...plain, ...fillDetails(built, plain) };
}
