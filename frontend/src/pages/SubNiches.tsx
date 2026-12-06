import type { SubNiche, SubNichesMeta } from '../api/types'
import { useApi } from '../api/useApi'
import { useI18n } from '../i18n/I18nProvider'
import type { MessageKey } from '../i18n/messages'
import { safeHttpsUrl } from './Pack'

/** "From 25 to 35" in either language; digits stay left to right. */
export function ageRange([lo, hi]: [number, number], t: (k: MessageKey) => string): string {
  return `${t('sub.from')} ${lo} ${t('sub.to')} ${hi} ${t('sub.years')}`
}

/** Pick one sub-niche (or none) inside the chosen niche. Research data, shown as text only. */
export function SubNichePicker({
  nicheId,
  items,
  value,
  onChange,
}: {
  nicheId: string
  items: SubNiche[]
  value: string | null
  onChange: (id: string | null) => void
}) {
  const { t, pick } = useI18n()
  const [meta] = useApi<SubNichesMeta>('/sub-niches/meta')
  const name = `subniche-${nicheId}`
  if (items.length === 0) return null
  return (
    <fieldset className="plain-fieldset sub-niches">
      <legend className="field-legend">{t('sub.title')}</legend>
      <p className="meta">{t('sub.help')}</p>
      {meta.status === 'ok' ? (
        <p className="meta">
          {pick(meta.data.notice)} {t('sub.checked')}: <bdi dir="ltr">{meta.data.checked}</bdi>
        </p>
      ) : null}
      <label className="chip sub-general" data-checked={value === null}>
        <input type="radio" name={name} checked={value === null} onChange={() => onChange(null)} />
        {t('sub.general')}
      </label>
      <ul className="sub-list">
        {items.map((s) => {
          const id = `${name}-${s.id}`
          return (
            <li key={s.id} className="card sub-card" data-checked={value === s.id}>
              {/* The label stretches over the whole card (CSS), so any click on it picks this one. */}
              <label className="sub-pick">
                <input
                  type="radio"
                  name={name}
                  checked={value === s.id}
                  onChange={() => onChange(s.id)}
                  aria-describedby={`${id}-tags ${id}-who ${id}-promise`}
                />
                <b>{pick(s.name)}</b>
                <span className={s.evidence === 'source' ? 'badge badge-ok' : 'badge badge-soon'}>
                  {t(s.evidence === 'source' ? 'sub.sourced' : 'sub.estimate')}
                </span>
                {s.legal_review ? <span className="badge badge-warn">{t('sub.legal')}</span> : null}
              </label>
              {/* Three parts: who they are, what you say to them, then the details. */}
              <section className="sub-part" aria-labelledby={`${id}-who-h`}>
                <h4 className="sub-h" id={`${id}-who-h`}>
                  {t('sub.who')}
                </h4>
                <ul className="sub-tags" id={`${id}-tags`}>
                  <li>{ageRange(s.age, t)}</li>
                  <li>{t(s.gender === 'any' ? 'sub.anyGender' : s.gender === 'fem' ? 'sub.women' : 'sub.men')}</li>
                  <li>{t(`dialect.${s.dialect}`)}</li>
                  <li>{pick(s.place)}</li>
                </ul>
                <p className="sub-who" id={`${id}-who`}>
                  {pick(s.who)}
                </p>
              </section>
              <section className="sub-pitch" aria-labelledby={`${id}-pitch-h`}>
                <h4 className="sub-h" id={`${id}-pitch-h`}>
                  {t('sub.promise')}
                </h4>
                <p id={`${id}-promise`}>{pick(s.promise)}</p>
              </section>
              {/* The rest stays one tap away so six cards fit on a phone. */}
              <details className="sub-more">
                <summary>{t('sub.more')}</summary>
                <dl className="sub-facts">
                  <dt>{t('sub.pain')}</dt>
                  <dd>{pick(s.pain)}</dd>
                  <dt>{t('sub.gap')}</dt>
                  <dd>{pick(s.gap)}</dd>
                </dl>
                {s.sources.length > 0 ? (
                  <ul className="sub-sources">
                    {s.sources.map((src) => {
                      const href = safeHttpsUrl(src.url)
                      return href ? (
                        <li key={src.url}>
                          <a href={href} target="_blank" rel="noopener noreferrer" dir="auto">
                            {src.title}
                            <span className="visually-hidden"> ({t('sub.newTab')})</span>
                          </a>
                        </li>
                      ) : null
                    })}
                  </ul>
                ) : null}
              </details>
            </li>
          )
        })}
      </ul>
    </fieldset>
  )
}
