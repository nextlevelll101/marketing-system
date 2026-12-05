/**
 * One line-icon set (24 px grid, 2 px stroke, round joins), drawn for ContentOS.
 * prototype/app.js keeps the same paths in its ICONS map; tools/check_parity.py compares them.
 * None of these icons point in a direction, so none mirror in RTL.
 */
export const ICONS = {
  home: 'M3 10.5 12 3l9 7.5V21H3z M9 21v-6h6v6',
  plan: 'M4 5h16v16H4z M4 10h16 M8 3v4 M16 3v4',
  studio: 'M4 20h4L19 9l-4-4L4 16z M14 6l4 4',
  approval: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M8 12l3 3 5-6',
  review: 'M7 2h10v20H7z M11 18h2',
  newClient: 'M15 20a6 6 0 0 0-12 0 M9 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M19 8v6 M16 11h6',
  pack: 'M3 7l9-4 9 4v10l-9 4-9-4z M3 7l9 4 9-4 M12 11v10',
  settings: 'M4 6h9 M17 6h3 M4 12h3 M11 12h9 M4 18h11 M19 18h1 M15 4v4 M9 10v4 M17 16v4',
  states: 'M12 3l9 5-9 5-9-5z M3 13l9 5 9-5',
  video: 'M3 6h13v12H3z M16 10l5-3v10l-5-3z',
  portal: 'M4 4h16v16H4z M4 9h16 M9 9v11',
  report: 'M4 20V11 M10 20V4 M16 20v-7 M3 20h18',
  demo: 'M9 3h6 M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3',
  panel: 'M3 4h18v16H3z M9 4v16',
} as const

export type IconName = keyof typeof ICONS

export function Icon({ name }: { name: IconName }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  )
}
