import { useId, useState, type FormEvent } from 'react'
import { addRef, GOALS, PERIODS, REF_KINDS, REF_LIMITS, type Goal, type RefKind, type RefPlatform, type References } from '../clients/references'
import { useI18n } from '../i18n/I18nProvider'
import type { MessageKey } from '../i18n/messages'

const PLATFORM_NAMES: Record<Exclude<RefPlatform, 'other'>, string> = {
  instagram: 'Instagram',
  tiktok: 'TikTok',
  youtube: 'YouTube',
  facebook: 'Facebook',
  x: 'X',
}

/** Wizard step 3: the goal the client works towards for the whole strategy. */
export function GoalStep({ goal, setGoal }: { goal: Goal; setGoal: (g: Goal) => void }) {
  const { t } = useI18n()
  const set = <K extends keyof Goal>(k: K, v: Goal[K]) => setGoal({ ...goal, [k]: v })
  return (
    <div className="stack">
      <p className="muted">{t('wiz.goalHelp')}</p>
      <fieldset className="stack plain-fieldset">
        <legend className="field-legend">{t('wiz.goalType')}</legend>
        <div className="chips">
          {GOALS.map((g) => (
            <label key={g} className="chip" data-checked={goal.type === g}>
              <input type="radio" name="goal" className="visually-hidden" checked={goal.type === g} onChange={() => set('type', g)} />
              {t(`goal.${g}`)}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid grid-2">
        <label className="field">
          {t('wiz.goalDetail')}
          <input className="input" value={goal.detail} onChange={(e) => set('detail', e.target.value)} placeholder={t('wiz.goalDetailHint')} dir="auto" maxLength={300} />
        </label>
        <label className="field">
          {t('wiz.goalTarget')}
          <input className="input" value={goal.target} onChange={(e) => set('target', e.target.value)} placeholder={t('wiz.goalTargetHint')} dir="auto" maxLength={120} />
        </label>
        <label className="field">
          {t('wiz.goalPeriod')}
          <select className="select" value={goal.period} onChange={(e) => set('period', e.target.value as Goal['period'])}>
            {PERIODS.map((p) => (
              <option key={p} value={p}>
                {t(`period.${p}`)}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  )
}

const ERRORS: Record<'bad' | 'dup' | 'full', MessageKey> = { bad: 'refs.bad', dup: 'refs.dup', full: 'refs.full' }

function RefList({ kind, refs, setRefs }: { kind: RefKind; refs: References; setRefs: (r: References) => void }) {
  const { t } = useI18n()
  const id = useId()
  const [input, setInput] = useState('')
  const [error, setError] = useState<MessageKey | null>(null)
  const list = refs[kind]
  const add = (e: FormEvent) => {
    e.preventDefault()
    const r = addRef(list, input, REF_LIMITS[kind])
    if (!r.ok) {
      setError(ERRORS[r.error])
      return
    }
    setError(null)
    setInput('')
    setRefs({ ...refs, [kind]: r.list })
  }
  return (
    <section className="card stack" aria-labelledby={`${id}-h`}>
      <div>
        <h3 id={`${id}-h`} className="tone-head">
          {t(`refs.${kind}`)}
        </h3>
        <p className="meta">{t(`refs.${kind}Why`)}</p>
      </div>
      {list.length === 0 ? <p className="meta">{t('refs.empty')}</p> : null}
      <ul className="ref-list">
        {list.map((r, i) => (
          <li key={r.url} className="spread">
            <span className="row">
              <span className="badge">{r.platform === 'other' ? t('refs.other') : <bdi>{PLATFORM_NAMES[r.platform]}</bdi>}</span>
              <bdi dir="ltr" className="ref-url">
                {r.url}
              </bdi>
            </span>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              aria-label={`${t('wiz.removeItem')} ${r.url}`}
              onClick={() => setRefs({ ...refs, [kind]: list.filter((_, j) => j !== i) })}
            >
              {t('wiz.removeItem')}
            </button>
          </li>
        ))}
      </ul>
      <form className="row" onSubmit={add}>
        <input
          className="input"
          dir="ltr"
          inputMode="url"
          aria-label={`${t('refs.link')} · ${t(`refs.${kind}`)}`}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-e` : undefined}
          value={input}
          onChange={(e) => {
            setInput(e.target.value)
            setError(null)
          }}
          maxLength={300}
          placeholder="https://"
        />
        <button className="btn btn-secondary btn-sm" type="submit">
          {t('refs.add')}
        </button>
      </form>
      {error ? (
        <p className="meta ref-error" id={`${id}-e`} role="alert">
          {t(error)}
        </p>
      ) : null}
    </section>
  )
}

/** Wizard step 6: three lists of reference accounts, each with its own job. */
export function ReferencesStep({ refs, setRefs }: { refs: References; setRefs: (r: References) => void }) {
  const { t } = useI18n()
  return (
    <div className="stack">
      <p className="muted">{t('wiz.refsHelp')}</p>
      <div className="banner" role="note">
        <p>{t('wiz.refsAlign')}</p>
      </div>
      {REF_KINDS.map((k) => (
        <RefList key={k} kind={k} refs={refs} setRefs={setRefs} />
      ))}
    </div>
  )
}
