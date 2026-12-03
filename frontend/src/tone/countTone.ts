/**
 * Counts a coach's most used words and repeated phrases in pasted captions.
 * Runs in the browser: no AI, no credits, nothing fetched. Links are removed, never opened.
 */

export type Counted = { key: string; text: string; count: number }
export type ToneCount = { words: Counted[]; phrases: Counted[]; total: number }

export const TOP_WORDS = 10
export const TOP_PHRASES = 5
const MIN_REPEATS = 2

// Tashkeel (U+064B to U+065F), superscript alef and tatweel.
const MARKS = /[\u064B-\u065F\u0670\u0640]/g
// The same without the shadda (U+0651): the shown form keeps it, since بطّل is not بطل.
const VOWELS = /[\u064B-\u0650\u0652-\u065F\u0670\u0640]/g

// A joined waw before the article is the same word (wal-gym is al-gym). Other prefixes stay: many words start with them.
const WAW_ARTICLE = /^و(?=[اأإآ]ل.)/

/** The comparison key: Arabic spelling variants folded, English lower-cased. */
export function normalise(word: string): string {
  return word
    .replace(MARKS, '')
    .replace(WAW_ARTICLE, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .toLowerCase()
}

/** The form shown to the user: marks removed, spelling kept. */
function surface(word: string): string {
  return word.replace(VOWELS, '').replace(WAW_ARTICLE, '').toLowerCase()
}

// Function words (Egyptian and Modern Standard Arabic, plus common English), stored normalised.
const STOP = new Set(
  [
    'في', 'من', 'على', 'علي', 'عن', 'الى', 'إلى', 'لـ', 'مع', 'ده', 'دي', 'دا', 'دول', 'اللي', 'الي', 'التي', 'الذي', 'هو', 'هي', 'هم',
    'انا', 'أنا', 'احنا', 'إحنا', 'انت', 'إنت', 'انتي', 'انتو', 'انتم', 'و', 'او', 'أو', 'بس', 'لو', 'كل', 'كده', 'كدا', 'ان', 'إن', 'أن',
    'مش', 'لا', 'ما', 'مفيش', 'فيه', 'فيها', 'فيك', 'ليه', 'لية', 'عشان', 'علشان', 'يعني', 'كان', 'كانت', 'يكون', 'تكون', 'هذا', 'هذه',
    'ذلك', 'تلك', 'ثم', 'بعد', 'قبل', 'عند', 'عندك', 'عندي', 'لك', 'لي', 'له', 'لها', 'بي', 'بيه', 'بها', 'زي', 'برضه', 'برده', 'اه',
    'ايه', 'إيه', 'مين', 'فين', 'امتى', 'إمتى', 'ازاي', 'إزاي', 'قد', 'لم', 'لن', 'هل', 'حتى', 'لما', 'كمان', 'لسه', 'خلاص', 'انه', 'إنه',
    'انها', 'إنها', 'the', 'a', 'an', 'and', 'or', 'of', 'to', 'in', 'on', 'for', 'is', 'it', 'you', 'i', 'my', 'your', 'this', 'that',
    'with', 'at', 'be', 'are', 'we', 'me',
    'يا', 'اي', 'أي', 'ليا', 'ليك', 'ليكي', 'ليها', 'ليهم', 'عليك', 'عليه', 'عليها', 'علينا', 'معاك', 'معايا', 'منه', 'منها', 'هما', 'بتاع', 'بتاعة', 'بتاعت', 'هنا', 'هناك', 'كنت', 'بقى', 'بقي', 'اوي', 'أوي', 'جدا', 'خالص', 'مثلا',
  ].map(normalise),
)

const LINK = /(?:https?:\/\/|www\.)\S+/giu
const MENTION = /@[\p{L}\p{N}_.]+/gu
const SENTENCE_END = /[.!?؟،,؛;:\n\r()[\]{}"“”«»…]+/u
const TOKEN = /[\p{L}\p{M}]+/gu

type Tally = { count: number; first: number; forms: Map<string, number> }

function add(map: Map<string, Tally>, key: string, form: string, order: number) {
  const t = map.get(key) ?? { count: 0, first: order, forms: new Map<string, number>() }
  t.count += 1
  t.forms.set(form, (t.forms.get(form) ?? 0) + 1)
  map.set(key, t)
}

function mostUsedForm(forms: Map<string, number>): string {
  let best = ''
  let n = 0
  for (const [form, c] of forms) if (c > n) [best, n] = [form, c]
  return best
}

function ranked(map: Map<string, Tally>): Counted[] {
  return [...map.entries()]
    .sort(([, a], [, b]) => b.count - a.count || a.first - b.first)
    .map(([key, t]) => ({ key, text: mostUsedForm(t.forms), count: t.count }))
}

export function countTone(text: string): ToneCount {
  const clean = text.replace(LINK, ' ').replace(MENTION, ' ')
  const words = new Map<string, Tally>()
  const grams = new Map<string, Tally>()
  let total = 0
  let order = 0

  for (const sentence of clean.split(SENTENCE_END)) {
    const raw = sentence.match(TOKEN) ?? []
    const tokens = raw.map((w) => ({ key: normalise(w), form: surface(w) })).filter((w) => w.key.length > 0)
    total += tokens.length
    tokens.forEach((w, i) => {
      order += 1
      if (w.key.length > 1 && !STOP.has(w.key)) add(words, w.key, w.form, order)
      for (let n = 2; n <= 4 && i + n <= tokens.length; n++) {
        const slice = tokens.slice(i, i + n)
        if (slice.every((s) => STOP.has(s.key) || s.key.length < 2)) continue
        add(grams, slice.map((s) => s.key).join(' '), slice.map((s) => s.form).join(' '), order)
      }
    })
  }

  const repeated = ranked(grams)
    .filter((p) => p.count >= MIN_REPEATS)
    .sort((a, b) => b.count - a.count || b.key.split(' ').length - a.key.split(' ').length)
  const phrases: Counted[] = []
  for (const p of repeated) {
    // A shorter phrase inside a longer one said just as often adds nothing.
    if (phrases.some((q) => q.count === p.count && ` ${q.key} `.includes(` ${p.key} `))) continue
    phrases.push(p)
    if (phrases.length === TOP_PHRASES) break
  }

  return { words: ranked(words).slice(0, TOP_WORDS), phrases, total }
}
