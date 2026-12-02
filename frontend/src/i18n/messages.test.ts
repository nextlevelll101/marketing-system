import { describe, expect, it } from 'vitest'
import { messages } from './messages'

const ARABIC = /[؀-ۿ]/

describe('message catalogue', () => {
  const entries = Object.entries(messages)

  it('has at least one key', () => {
    expect(entries.length).toBeGreaterThan(0)
  })

  it.each(entries)('%s has non-empty Arabic and English', (_key, m) => {
    expect(m.ar.trim()).not.toBe('')
    expect(m.en.trim()).not.toBe('')
  })

  it.each(entries)('%s: the Arabic string is Arabic and the English one is not', (_key, m) => {
    expect(m.ar).toMatch(ARABIC)
    expect(m.en).not.toMatch(ARABIC)
  })
})
