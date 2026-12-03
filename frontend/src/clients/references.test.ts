import { describe, expect, it } from 'vitest'
import { addRef, parseRef } from './references'

describe('parseRef', () => {
  it.each([
    ['https://www.instagram.com/coach.x/', 'instagram'],
    ['https://instagram.com/coach.x', 'instagram'],
    ['https://www.tiktok.com/@coach', 'tiktok'],
    ['https://www.youtube.com/@coach', 'youtube'],
    ['https://youtu.be/abc', 'youtube'],
    ['https://m.facebook.com/coach', 'facebook'],
    ['https://x.com/coach', 'x'],
    ['https://example.org/blog', 'other'],
  ])('%s is %s', (url, platform) => {
    expect(parseRef(url)?.platform).toBe(platform)
  })

  it('adds https when the scheme is missing and trims spaces', () => {
    expect(parseRef('  instagram.com/coach  ')).toEqual({ url: 'https://instagram.com/coach', platform: 'instagram' })
  })

  it('rejects anything that is not an https web link', () => {
    for (const bad of ['', 'hello', 'javascript:alert(1)', 'http://instagram.com/x', 'ftp://x.com/a', 'https://', 'data:text/html,x', 'https://user:pw@instagram.com/x', 'https://10.0.0.1/x', 'https://[::1]/x'])
      expect(parseRef(bad)).toBeNull()
  })

  it('does not take instagram.com.evil.io for Instagram', () => {
    expect(parseRef('https://instagram.com.evil.io/x')?.platform).toBe('other')
  })
})

describe('addRef', () => {
  it('adds a valid link', () => {
    expect(addRef([], 'instagram.com/a', 10)).toEqual({ ok: true, list: [{ url: 'https://instagram.com/a', platform: 'instagram' }] })
  })

  it('refuses a duplicate, ignoring case, www and a trailing slash', () => {
    const list = [{ url: 'https://instagram.com/a', platform: 'instagram' as const }]
    expect(addRef(list, 'https://www.Instagram.com/a/', 10)).toEqual({ ok: false, error: 'dup' })
  })

  it('refuses a bad link and a full list', () => {
    expect(addRef([], 'nope', 10)).toEqual({ ok: false, error: 'bad' })
    const full = [{ url: 'https://x.com/a', platform: 'x' as const }]
    expect(addRef(full, 'https://x.com/b', 1)).toEqual({ ok: false, error: 'full' })
  })
})
