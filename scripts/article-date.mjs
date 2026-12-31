const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
const MONTH = '(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\\.?';

// Builds YYYY-MM-DD, or YYYY-MM when the day is unknown. Returns '' for impossible or future dates.
function buildDate(year, month, day) {
  const parts = [String(year), String(month).padStart(2, '0')];
  if (day) parts.push(String(day).padStart(2, '0'));
  const date = parts.join('-');
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime()) || !parsed.toISOString().startsWith(date)) return '';
  // One day of slack, because the source may be in a time zone ahead of UTC.
  return Number(year) >= 1000 && parsed.getTime() <= Date.now() + 86_400_000 ? date : '';
}

function monthNumber(name) {
  return MONTHS.findIndex((month) => month.startsWith(name.slice(0, 3).toLowerCase())) + 1;
}

// Reads a date at the start of the text: ISO 8601, "July 2023", "July 4, 2023" or "4 July 2023".
export function parseDate(text) {
  const value = String(text ?? '').trim();
  let match = value.match(/^(\d{4})-(\d{2})(?:-(\d{2}))?(?!\d)/);
  if (match) return buildDate(match[1], match[2], match[3]);
  match = value.match(new RegExp(`^${MONTH}\\s+(?:(\\d{1,2})(?:st|nd|rd|th)?,?\\s+)?(\\d{4})\\b`, 'i'));
  if (match) return buildDate(match[3], monthNumber(match[1]), match[2]);
  match = value.match(new RegExp(`^(\\d{1,2})(?:st|nd|rd|th)?\\s+${MONTH},?\\s+(\\d{4})\\b`, 'i'));
  if (match) return buildDate(match[3], monthNumber(match[2]), match[1]);
  return '';
}

// Reads a date from a URL path such as /2003/12/slug or /2020/03/30/slug.
function dateFromUrl(url) {
  const match = String(url ?? '').match(/\/((?:19|20)\d{2})\/(\d{1,2})(?:\/(\d{1,2}))?(?=\/)/);
  return match ? buildDate(match[1], match[2], match[3]) : '';
}

// Reads a date that stands alone on one of the first lines, as in Paul Graham's essays.
function dateFromBody(body) {
  const lines = String(body ?? '').split('\n').map((line) => line.replace(/[*_]/g, '').trim()).filter(Boolean);
  for (const line of lines.slice(0, 5)) {
    if (line.length <= 30 && /\d{4}$/.test(line)) {
      const date = parseDate(line);
      if (date) return date;
    }
  }
  return '';
}

// Idle Words puts the month in the URL and the day in a "12.17." line above the text.
function addDayFromBody(date, body) {
  const match = String(body ?? '').slice(0, 1000).match(/^\W*(\d{2})\.(\d{2})\.\W*$/m);
  return match && date.endsWith(`-${match[1]}`) ? buildDate(date.slice(0, 4), match[1], match[2]) || date : date;
}

// The article's own date, or '' when the source does not give one.
export function findArticleDate({ published, url, body }) {
  const publishedDate = parseDate(published);
  const urlDate = dateFromUrl(url);
  if (publishedDate) {
    // Published times are often in UTC, which can be a day off from the date the site itself uses.
    const isDayOff = urlDate.length === 10 && Math.abs(new Date(publishedDate) - new Date(urlDate)) === 86_400_000;
    return isDayOff ? urlDate : publishedDate;
  }
  if (urlDate) return urlDate.length === 7 ? addDayFromBody(urlDate, body) : urlDate;
  return dateFromBody(body);
}
