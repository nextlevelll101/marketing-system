import { describe, expect, it } from 'vitest'
import { countTone, normalise } from './countTone'

describe('normalise', () => {
  it('folds alef forms, taa marbuta, alef maqsura, tashkeel and tatweel', () => {
    expect(normalise('أإآا')).toBe('اااا')
    expect(normalise('عضلة')).toBe('عضله')
    expect(normalise('على')).toBe('علي')
    expect(normalise('يَلّا')).toBe('يلا')
    expect(normalise('يـــلا')).toBe('يلا')
    expect(normalise('Cardio')).toBe('cardio')
  })
})

describe('countTone', () => {
  it('returns nothing for empty or blank text', () => {
    expect(countTone('')).toEqual({ words: [], phrases: [], total: 0 })
    expect(countTone('   \n ')).toEqual({ words: [], phrases: [], total: 0 })
  })

  it('counts content words across spelling variants and shows the most used form', () => {
    const r = countTone('عضلة قوية. العضلة. عضله عضلة')
    const top = r.words.find((w) => w.key === 'عضله')
    expect(top).toEqual({ key: 'عضله', text: 'عضلة', count: 3 })
  })

  it('drops stop words, numbers, links, mentions and one-letter tokens', () => {
    const r = countTone('في ده اللي و 12 ٣٠ https://instagram.com/p/abc www.x.com @coach_x ك يلا')
    expect(r.words.map((w) => w.key)).toEqual(['يلا'])
  })

  it('keeps hashtag words without the hash and counts English mixed in', () => {
    const r = countTone('#cardio Cardio reps يلا reps')
    expect(r.words.slice(0, 2)).toEqual([
      { key: 'cardio', text: 'cardio', count: 2 },
      { key: 'reps', text: 'reps', count: 2 },
    ])
  })

  it('caps words at 10, ordered by count then first use', () => {
    const text = 'الف باء تاء ثاء جيم حاء خاء دال ذال راء زاي سين شين ' + 'سين '.repeat(3) + 'باء'
    const r = countTone(text)
    expect(r.words).toHaveLength(10)
    expect(r.words[0]?.key).toBe('سين')
    expect(r.words[1]?.key).toBe('باء')
    expect(r.words[2]?.key).toBe('الف')
  })

  it('finds phrases said at least twice, keeps the longest, never across sentences', () => {
    const r = countTone('يلا بينا نتمرن النهارده. يلا بينا نتمرن تاني! مرة واحدة بس')
    expect(r.phrases[0]).toEqual({ key: 'يلا بينا نتمرن', text: 'يلا بينا نتمرن', count: 2 })
    expect(r.phrases.map((p) => p.key)).not.toContain('يلا بينا')
    expect(r.phrases.map((p) => p.key)).not.toContain('مره واحده')
    expect(countTone('بينا نتمرن. يلا').phrases).toEqual([])
    expect(countTone('نتمرن. يلا نتمرن. يلا').phrases).toEqual([])
  })

  it('skips phrases made only of stop words and caps at 5', () => {
    const r = countTone('في ده في ده. ' + ['اا بب', 'تت ثث', 'جج حح', 'خخ دد', 'ذذ رر', 'زز سس'].map((p) => `${p}. ${p}.`).join(' '))
    expect(r.phrases.map((p) => p.key)).not.toContain('في ده')
    expect(r.phrases).toHaveLength(5)
  })

  it('counts a joined waw before the article as the same word, but leaves other words alone', () => {
    const r = countTone('الجيم والجيم وجبة وجبة وزن')
    expect(r.words[0]).toEqual({ key: 'الجيم', text: 'الجيم', count: 2 })
    expect(r.words.map((w) => w.key)).toContain('وجبه')
    expect(r.words.map((w) => w.key)).toContain('وزن')
  })

  it('keeps the shadda in the shown word but not in the key', () => {
    const r = countTone('بطّل بطّل')
    expect(r.words[0]).toEqual({ key: 'بطل', text: 'بطّل', count: 2 })
  })

  it('ignores everyday Egyptian function words', () => {
    const r = countTone('يا جماعة أول يوم ليا ومش فاهم أي حاجة خالص بقى يا شباب')
    expect(r.words.map((w) => w.key)).not.toEqual(expect.arrayContaining(['يا']))
    for (const w of ['يا', 'ليا', 'اي', 'خالص', 'بقي']) expect(r.words.map((x) => x.key)).not.toContain(w)
  })

  it('reports how many words were read', () => {
    expect(countTone('يلا بينا في الجيم').total).toBe(4)
  })
})
