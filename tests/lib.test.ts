import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { backgroundCss, backgroundIds, isBackgroundId } from '../src/lib/backgrounds.ts';
import { bookingBody, mailtoLink, readableDate, smsLink } from '../src/lib/booking.ts';
import { detailsFrom, emailAddress, fillDetails, hasPlaceholder, isPlaceholder, phoneDigits, textList, webUrl } from '../src/lib/content.ts';
import { parseMedia } from '../src/lib/media.ts';

const ID = 'aBcDeFgH_-1';

test('reads every common YouTube link shape', () => {
  for (const link of [
    `https://www.youtube.com/watch?v=${ID}&t=30s`,
    `https://m.youtube.com/watch?app=desktop&v=${ID}`,
    `https://music.youtube.com/watch?v=${ID}`,
    `https://youtu.be/${ID}?si=xyz`,
    `youtube.com/shorts/${ID}`,
    `https://www.youtube.com/live/${ID}`,
    `  https://www.youtube.com/embed/${ID}  `,
  ]) assert.equal(parseMedia(link)?.videoId, ID, link);
});

test('reads playlists, TikTok, Spotify and Apple Music', () => {
  assert.match(parseMedia('https://www.youtube.com/playlist?list=PL1234567890ab')!.embed, /videoseries\?list=PL1234567890ab$/);
  assert.equal(parseMedia('https://www.tiktok.com/@some.one/video/7717457856521456909?lang=en')!.embed, 'https://www.tiktok.com/player/v1/7717457856521456909?rel=0');
  assert.equal(parseMedia('https://open.spotify.com/intl-de/track/abc123?si=1')!.embed, 'https://open.spotify.com/embed/track/abc123');
  assert.equal(parseMedia('https://music.apple.com/us/album/x/123?i=456')!.embed, 'https://embed.music.apple.com/us/album/x/123?i=456');
});

test('rejects bad links instead of throwing', () => {
  for (const link of ['', null, undefined, 42, '[YouTube link]', 'nope', 'https://', 'javascript:alert(1)',
    'https://youtube.com/@channel', 'https://www.tiktok.com/@some.one', 'https://youtu.be/short', `https://youtube.com.evil.com/watch?v=${ID}`]) {
    assert.equal(parseMedia(link), null, String(link));
  }
});

test('cleans web addresses, phones and emails', () => {
  assert.equal(webUrl('instagram.com/someone'), 'https://instagram.com/someone');
  assert.equal(webUrl('javascript:alert(1)'), null);
  assert.equal(phoneDigits('(555) 010-0199'), '+15550100199');
  assert.equal(phoneDigits('+44 20 7946 0000'), '+442079460000');
  assert.equal(phoneDigits('[phone number]'), null);
  assert.equal(emailAddress(' a.b+c@example.com '), 'a.b+c@example.com');
  assert.equal(emailAddress('a@example.com?bcc=x@y.com'), null);
});

test('spots placeholders at any depth', () => {
  assert.ok(isPlaceholder('[Artist Name]'));
  assert.ok(!isPlaceholder('Live at the club [2026]'));
  assert.ok(hasPlaceholder({ a: ['ok', '[todo]'] }));
  assert.ok(!hasPlaceholder({ a: ['ok'], b: null }));
  assert.deepEqual(textList([' a ', '', null, 'b']), ['a', 'b']);
});

test('fills in shared details from the profile', () => {
  const details = detailsFrom({ name: 'Ann', city: 'Ybor', area: '{city}, FL', styles: ['Jazz', 'R&B', 'Blues'], links: [{ url: 'x' }] });
  assert.deepEqual(details, { name: 'Ann', city: 'Ybor', styles: 'jazz, R&B and blues', area: 'Ybor, FL' });
  assert.deepEqual(fillDetails({ a: ['{name} plays {styles} in {area}.'], n: 1 }, details), { a: ['Ann plays jazz, R&B and blues in Ybor, FL.'], n: 1 });
  assert.throws(() => fillDetails('{nmae}', details), /nmae/);
});

test('starts a text message to the first name', () => {
  assert.equal(smsLink('+15550100199', 'Ann Lee'), "sms:+15550100199?&body=Hi%20Ann%2C%20I'd%20like%20to%20book%20you%20for%20a%20gig.");
});

test('dates do not shift by time zone', () => {
  assert.equal(readableDate('2027-06-12'), 'Saturday, June 12, 2027');
});

test('email draft survives special characters and line breaks', () => {
  const booking = {
    name: 'Zoë & Søn #1', date: '2027-06-12', location: '5% Club? "A+B"',
    eventType: 'Wedding', message: 'Line one\nLine two & more = 100%\n\n🎷',
  };
  const query = mailtoLink('book+sax@example.com', booking).split('?').slice(1).join('?');
  const parts = Object.fromEntries(query.split('&').map((p) => p.split('=').map(decodeURIComponent)));
  assert.equal(parts.subject, 'Booking inquiry: Wedding, Saturday, June 12, 2027');
  assert.equal(parts.body, bookingBody(booking).replace(/\n/g, '\r\n'));
  assert.ok(!query.includes('+'), 'a raw plus sign can turn into a space');
});

test('every hero background has its pictures, and plain has none', () => {
  for (const id of backgroundIds.filter((b) => b !== 'none')) {
    for (const shape of ['wide', 'tall']) assert.ok(existsSync(`public/hero/${id}-${shape}.webp`), `${id}-${shape}`);
  }
  assert.equal(backgroundCss(['none']), '');
  assert.ok(!backgroundCss(['skyway']).includes('curtain'));
  assert.ok(!isBackgroundId('toString'));
});
