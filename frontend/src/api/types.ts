import type { Bilingual } from '../ui'

/** Shapes served by GET /api/packs/{niche} (backend/src/contentos/packs.py). */
export type Severity = 'info' | 'warn' | 'needs-approval'
export type Pack = {
  id: string
  version: string
  status: string
  name: Bilingual
  notice: Bilingual
  pillars: { id: string; name: Bilingual; share: number; why?: Bilingual }[]
  formats: { id: string; pillar: string; name: Bilingual; length_s: number; hook: Bilingual; body: Bilingual; cta: Bilingual }[]
  dictionary: { instead: string; say: string | null; type: 'audience' | 'banned' | 'sensitive'; dialect?: string; note?: Bilingual }[]
  rules: { id: string; severity: Severity; jurisdiction: string[]; title: Bilingual; message: Bilingual; sources: { url: string; checked: string }[] }[]
  approval_path: { id: string; name: Bilingual; who: string; required: boolean; merge_when_same_person_as?: string }[]
  metrics: { id: string; name: Bilingual; how: Bilingual }[]
}

/** A narrower audience inside a niche (packs/sub-niches.json). "estimate" means no figure backs it. */
export type SubNiche = {
  id: string
  name: Bilingual
  /** One exact person, so a brand and its hooks can speak to them. */
  who: Bilingual
  age: [number, number]
  gender: 'masc' | 'fem' | 'any'
  dialect: 'egyptian' | 'gulf'
  place: Bilingual
  pain: Bilingual
  /** A positioning line: who you help, to get what. */
  promise: Bilingual
  gap: Bilingual
  evidence: 'source' | 'estimate'
  /** Medical: nothing from this sub-niche is used before a lawyer reviews it. */
  legal_review?: boolean
  sources: { title: string; url: string }[]
}
export type SubNichesMeta = { version: string; checked: string; markets: string[]; notice: Bilingual }
export type Niche = { id: string; name: Bilingual; live: boolean; note?: Bilingual; subniches: SubNiche[] }

/** GET /api/clients, once the database exists (slice 3). */
export type ClientSummary = { id: string; name: string; niche: string; handle?: string }

/** GET /api/agency, once accounts exist (slice 1). */
export type Agency = {
  name: string
  credits: { used: number; total: number }
  team: { name: string; role: string; kind: 'member' | 'reviewer' }[]
}
