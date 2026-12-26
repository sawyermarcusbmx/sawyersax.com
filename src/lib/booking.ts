export interface Booking {
  name: string;
  date: string;
  location: string;
  eventType: string;
  message: string;
}

/** "2027-06-12" -> "Saturday, June 12, 2027", without any time zone shift. */
export function readableDate(iso: string): string {
  const match = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return iso;
  const date = new Date(Date.UTC(+match[1]!, +match[2]! - 1, +match[3]!));
  return new Intl.DateTimeFormat('en-US', { dateStyle: 'full', timeZone: 'UTC' }).format(date);
}

export function bookingSubject(b: Booking): string {
  const what = b.eventType.trim() || 'Event';
  return `Booking inquiry: ${what}, ${readableDate(b.date.trim())}`;
}

export function bookingBody(b: Booking): string {
  const lines = [
    `Name: ${b.name.trim()}`,
    `Date: ${readableDate(b.date.trim())}`,
    `Location: ${b.location.trim()}`,
    `Event: ${b.eventType.trim() || 'Not specified'}`,
  ];
  if (b.message.trim()) lines.push('', b.message.trim());
  return lines.join('\n');
}

/** Line breaks are CRLF, as the mailto standard requires. */
export function mailtoLink(email: string, b: Booking): string {
  const body = bookingBody(b).replace(/\r\n|\r|\n/g, '\r\n');
  const to = encodeURIComponent(email).replace(/%40/g, '@');
  return `mailto:${to}?subject=${encodeURIComponent(bookingSubject(b))}&body=${encodeURIComponent(body)}`;
}

/** Opens a text with a first line written. iPhones and Androids disagree on the separator; both accept "?&". */
export function smsLink(phone: string, name: string): string {
  const first = name.trim().split(/\s+/)[0];
  return `sms:${phone}?&body=${encodeURIComponent(`Hi ${first}, I'd like to book you for a gig.`)}`;
}
