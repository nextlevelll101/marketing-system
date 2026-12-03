import { useLayoutEffect, useRef, useState } from 'react'
import { useI18n } from '../i18n/I18nProvider'
import type { MessageKey } from '../i18n/messages'
import type { Counted } from '../tone/countTone'

/** Fewer words than this and the counts say little; the screen asks for more captions. */
export const ENOUGH_WORDS = 150

function CountList({ label, items, onRemove }: { label: MessageKey; items: Counted[]; onRemove: (item: Counted) => void }) {
  const { t } = useI18n()
  const list = useRef<HTMLUListElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  // After a removal, focus stays in the list: on the chip that took the removed one's place, else the heading.
  const focusAt = useRef<number | null>(null)
  useLayoutEffect(() => {
    if (focusAt.current === null) return
    const buttons = list.current?.querySelectorAll('button') ?? []
    const next = buttons[Math.min(focusAt.current, buttons.length - 1)]
    ;(next ?? heading.current)?.focus()
    focusAt.current = null
  }, [items])
  return (
    <>
      <h3 className="tone-head" ref={heading} tabIndex={-1}>
        {t(label)}
      </h3>
      <ul className="chips tone-list" aria-label={t(label)} ref={list}>
        {items.map((w, i) => (
          <li className="chip" key={w.key}>
            <bdi dir="auto">{w.text}</bdi>
            <span className="badge" title={t('wiz.timesCount')}>
              {w.count}
            </span>
            <button
              type="button"
              className="tone-remove"
              aria-label={`${t('wiz.removeItem')} ${w.text}`}
              onClick={() => {
                focusAt.current = i
                onRemove(w)
              }}
            >
              ×
            </button>
          </li>
        ))}
      </ul>
    </>
  )
}

export function ToneCount({
  words,
  phrases,
  total,
  onRemove,
}: {
  words: Counted[]
  phrases: Counted[]
  total: number
  onRemove: (key: string) => void
}) {
  const { t } = useI18n()
  const [announce, setAnnounce] = useState('')
  if (total === 0) return null
  const remove = (item: Counted) => {
    setAnnounce(`${t('wiz.removed')} ${item.text}`)
    onRemove(item.key)
  }
  return (
    <div className="card stack tone-card">
      {total < ENOUGH_WORDS ? <p className="meta">{t('wiz.tooLittle')}</p> : null}
      <CountList label="wiz.topWords" items={words} onRemove={remove} />
      {phrases.length ? <CountList label="wiz.topPhrases" items={phrases} onRemove={remove} /> : <p className="meta">{t('wiz.noRepeats')}</p>}
      <p className="meta">{t('wiz.toneUse')}</p>
      <p className="visually-hidden" role="status">
        {announce}
      </p>
    </div>
  )
}
