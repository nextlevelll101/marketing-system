import type { MessageKey } from './i18n/messages'

/**
 * The agency screens, tagged with the prototype's screen ids (S1...).
 * tools/check_parity.py reads this file and prototype/app.js and fails when an MVP screen
 * exists in one and not the other. S7 (review by link) lives outside the shell at /r/:token.
 */
export const NAV: { to: string; screen: string; label: MessageKey }[] = [
  { to: '/', screen: 'S1', label: 'nav.home' },
  { to: '/clients/new', screen: 'S2', label: 'nav.newClient' },
  { to: '/packs/fitness', screen: 'S3', label: 'nav.pack' },
  { to: '/plan', screen: 'S4', label: 'nav.plan' },
  { to: '/studio', screen: 'S5', label: 'nav.studio' },
  { to: '/approval', screen: 'S6', label: 'nav.approval' },
  { to: '/settings', screen: 'S11', label: 'nav.settings' },
]

export const REVIEW_ROUTE = { to: '/r/:token', screen: 'S7' }
