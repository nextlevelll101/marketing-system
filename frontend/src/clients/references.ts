/**
 * Reference accounts per client, in three lists with different jobs:
 * own (the client's voice), competitors (local voice, audience words, pillar shares),
 * inspiration (structure, hooks and marketing technique only, never wording).
 * Links are stored, never fetched here.
 */

export const REF_KINDS = ['own', 'competitors', 'inspiration'] as const
export type RefKind = (typeof REF_KINDS)[number]
export const REF_LIMITS: Record<RefKind, number> = { own: 3, competitors: 10, inspiration: 10 }

export const REF_PLATFORMS = ['instagram', 'tiktok', 'youtube', 'facebook', 'x', 'other'] as const
export type RefPlatform = (typeof REF_PLATFORMS)[number]
export type Ref = { url: string; platform: RefPlatform }
export type References = Record<RefKind, Ref[]>
export const EMPTY_REFS: References = { own: [], competitors: [], inspiration: [] }

const HOSTS: [RefPlatform, string[]][] = [
  ['instagram', ['instagram.com']],
  ['tiktok', ['tiktok.com']],
  ['youtube', ['youtube.com', 'youtu.be']],
  ['facebook', ['facebook.com', 'fb.com']],
  ['x', ['x.com', 'twitter.com']],
]

function platformOf(host: string): RefPlatform {
  for (const [platform, domains] of HOSTS) if (domains.some((d) => host === d || host.endsWith(`.${d}`))) return platform
  return 'other'
}

/** An https link to a web page, with its platform; null for anything else. A missing scheme becomes https. */
export function parseRef(input: string): Ref | null {
  const raw = input.trim()
  if (!raw) return null
  const withScheme = /^[a-z][a-z0-9+.-]*:/i.test(raw) ? raw : `https://${raw}`
  let u: URL
  try {
    u = new URL(withScheme)
  } catch {
    return null
  }
  if (u.protocol !== 'https:' || !u.hostname.includes('.') || u.username || u.password) return null
  // Raw IP addresses are not account pages. The server repeats these checks before anything is ever fetched.
  if (/^\d+(\.\d+){3}$/.test(u.hostname) || u.hostname.startsWith('[')) return null
  return { url: u.href, platform: platformOf(u.hostname.toLowerCase()) }
}

function sameLink(a: string, b: string): boolean {
  const key = (s: string) => {
    const u = new URL(s)
    return `${u.hostname.toLowerCase().replace(/^www\./, '')}${u.pathname.toLowerCase().replace(/\/+$/, '')}`
  }
  return key(a) === key(b)
}

export type AddResult = { ok: true; list: Ref[] } | { ok: false; error: 'bad' | 'dup' | 'full' }

export function addRef(list: Ref[], input: string, limit: number): AddResult {
  const ref = parseRef(input)
  if (!ref) return { ok: false, error: 'bad' }
  if (list.some((r) => sameLink(r.url, ref.url))) return { ok: false, error: 'dup' }
  if (list.length >= limit) return { ok: false, error: 'full' }
  return { ok: true, list: [...list, ref] }
}

export const GOALS = ['leads', 'sales', 'growth', 'trust', 'launch'] as const
export type GoalType = (typeof GOALS)[number]
export const PERIODS = ['month', 'quarter', 'half'] as const
export type GoalPeriod = (typeof PERIODS)[number]
export type Goal = { type: GoalType | null; detail: string; period: GoalPeriod; target: string }
export const EMPTY_GOAL: Goal = { type: null, detail: '', period: 'month', target: '' }
