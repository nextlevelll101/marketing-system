import type { MessageKey } from './i18n/messages'
import type { IconName } from './icons'

/**
 * The agency screens, tagged with the prototype's screen ids (S1...).
 * tools/check_parity.py reads this file and prototype/app.js and fails when an MVP screen
 * exists in one and not the other. S7 (review by link) lives outside the shell at /r/:token.
 */
export type NavGroup = 'work' | 'clients' | 'account'

/** Sidebar groups, in the order the work flows. The prototype uses the same groups. */
export const NAV_GROUPS: { id: NavGroup; label: MessageKey }[] = [
  { id: 'work', label: 'nav.groupWork' },
  { id: 'clients', label: 'nav.groupClients' },
  { id: 'account', label: 'nav.groupAccount' },
]

export const NAV: { to: string; screen: string; label: MessageKey; group: NavGroup; icon: IconName }[] = [
  { to: '/', screen: 'S1', label: 'nav.home', group: 'work', icon: 'home' },
  { to: '/plan', screen: 'S4', label: 'nav.plan', group: 'work', icon: 'plan' },
  { to: '/studio', screen: 'S5', label: 'nav.studio', group: 'work', icon: 'studio' },
  { to: '/approval', screen: 'S6', label: 'nav.approval', group: 'work', icon: 'approval' },
  { to: '/clients/new', screen: 'S2', label: 'nav.newClient', group: 'clients', icon: 'newClient' },
  { to: '/packs/fitness', screen: 'S3', label: 'nav.pack', group: 'clients', icon: 'pack' },
  { to: '/settings', screen: 'S11', label: 'nav.settings', group: 'account', icon: 'settings' },
]

export const REVIEW_ROUTE = { to: '/r/:token', screen: 'S7' }
