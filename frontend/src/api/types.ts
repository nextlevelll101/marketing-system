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

export type Niche = { id: string; name: Bilingual; live: boolean; note?: Bilingual }

/** GET /api/clients, once the database exists (slice 3). */
export type ClientSummary = { id: string; name: string; niche: string; handle?: string }

/** GET /api/agency, once accounts exist (slice 1). */
export type Agency = {
  name: string
  credits: { used: number; total: number }
  team: { name: string; role: string; kind: 'member' | 'reviewer' }[]
}
