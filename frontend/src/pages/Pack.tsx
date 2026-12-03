import { useState, type KeyboardEvent } from 'react'
import type { Pack } from '../api/types'
import { useApi } from '../api/useApi'
import { useI18n } from '../i18n/I18nProvider'
import type { MessageKey } from '../i18n/messages'
import { DataGate, NotLegal, PageHeader } from '../ui'

const TABS: { id: string; label: MessageKey }[] = [
  { id: 'pillars', label: 'pack.pillars' },
  { id: 'formats', label: 'pack.formats' },
  { id: 'dictionary', label: 'pack.dictionary' },
  { id: 'rules', label: 'pack.rules' },
  { id: 'path', label: 'pack.path' },
  { id: 'metrics', label: 'pack.metrics' },
]
/** Pack data may later come from the database: only https links are rendered as links. */
export function safeHttpsUrl(url: string): string | undefined {
  try {
    return new URL(url).protocol === 'https:' ? url : undefined
  } catch {
    return undefined
  }
}

const SEVERITY_BADGE = { warn: 'badge-warn', 'needs-approval': 'badge-stop', info: 'badge-info' } as const
const WORD_BADGE = { audience: ['badge-info', 'pack.audience'], banned: ['badge-stop', 'pack.banned'], sensitive: ['badge-warn', 'pack.sensitive'] } as const

/** S3. The real Fitness pack, read-only, from GET /api/packs/fitness. */
export function PackPage() {
  const { t, pick } = useI18n()
  const [state, retry] = useApi<Pack>('/packs/fitness')
  const [tab, setTab] = useState('pillars')

  /** Arrow keys follow reading direction: in Arabic, ArrowLeft is the next tab. Home and End jump to the ends. */
  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const i = TABS.findIndex((x) => x.id === tab)
    const forward = document.documentElement.dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight'
    const back = forward === 'ArrowLeft' ? 'ArrowRight' : 'ArrowLeft'
    const n = TABS.length
    const target = { [forward]: (i + 1) % n, [back]: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key]
    if (target === undefined) return
    e.preventDefault()
    const id = TABS[target]!.id
    setTab(id)
    document.getElementById(`tab-${id}`)?.focus()
  }

  const p0 = state.status === 'ok' ? state.data : null
  return (
    <>
      <PageHeader
        title={t('nav.pack')}
        sub={p0 ? `${t('pack.version')} ${p0.version}${p0.status === 'draft' ? ` · ${t('pack.draft')}` : ''}` : undefined}
        actions={p0 ? <span className="badge badge-niche">{pick(p0.name)}</span> : undefined}
      />
      <DataGate state={state} retry={retry} rows={3}>
      {(p) => (
        <>
          <div className="tabs" role="tablist" aria-label={t('pack.tabs')}>
            {TABS.map((x) => (
              <button
                key={x.id}
                className="tab"
                role="tab"
                type="button"
                id={`tab-${x.id}`}
                aria-controls="pack-panel"
                aria-selected={tab === x.id}
                tabIndex={tab === x.id ? 0 : -1}
                onKeyDown={onTabKey}
                onClick={() => setTab(x.id)}
              >
                {t(x.label)}
              </button>
            ))}
          </div>
          <div role="tabpanel" id="pack-panel" aria-labelledby={`tab-${tab}`}>
            {tab === 'pillars' && (
              <div className="stack">
                {p.pillars.map((x) => (
                  <div className="card spread" key={x.id}>
                    <div>
                      <b>{pick(x.name)}</b>
                      {x.why ? <p className="meta">{pick(x.why)}</p> : null}
                    </div>
                    <span>
                      {t('pack.share')} {x.share}%
                    </span>
                  </div>
                ))}
              </div>
            )}
            {tab === 'formats' && (
              <div className="grid grid-2">
                {p.formats.map((f) => (
                  <div className="card stack" key={f.id}>
                    <div className="spread">
                      <b>{pick(f.name)}</b>
                      <span className="badge">
                        {f.length_s} {t('pack.seconds')}
                      </span>
                    </div>
                    <p className="meta">
                      <b>{t('pack.hook')}:</b> {pick(f.hook)}
                    </p>
                    <p className="meta">
                      <b>{t('pack.body')}:</b> {pick(f.body)}
                    </p>
                    <p className="meta">
                      <b>{t('pack.cta')}:</b> {pick(f.cta)}
                    </p>
                  </div>
                ))}
              </div>
            )}
            {tab === 'dictionary' && (
              <div className="table-wrap">
                <table className="index">
                  <thead>
                    <tr>
                      <th>{t('pack.instead')}</th>
                      <th>{t('pack.say')}</th>
                      <th>{t('pack.type')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {p.dictionary.map((d, i) => (
                      <tr key={`${d.instead}-${i}`}>
                        <td lang="ar" dir="rtl">{d.instead}</td>
                        <td lang="ar" dir="rtl">{d.say ?? '—'}</td>
                        <td>
                          <span className={`badge ${WORD_BADGE[d.type][0]}`}>{t(WORD_BADGE[d.type][1])}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {tab === 'rules' && (
              <>
                <div className="table-wrap">
                  <table className="index">
                    <thead>
                      <tr>
                        <th lang="en">ID</th>
                        <th>{t('pack.rule')}</th>
                        <th>{t('pack.severity')}</th>
                        <th>{t('pack.jurisdiction')}</th>
                        <th>{t('pack.checked')}</th>
                        <th>{t('pack.source')}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {p.rules.map((r) => (
                        <tr key={r.id}>
                          <td className="mono">
                            <bdi>{r.id}</bdi>
                          </td>
                          <td>{pick(r.title)}</td>
                          <td>
                            <span className={`badge ${SEVERITY_BADGE[r.severity]}`}>{t(`sev.${r.severity}`)}</span>
                          </td>
                          <td>
                            <bdi>{r.jurisdiction.join(', ')}</bdi>
                          </td>
                          <td>
                            <bdi>{r.sources[0]?.checked ?? '—'}</bdi>
                          </td>
                          <td>
                            {r.sources[0] ? (
                              <a href={safeHttpsUrl(r.sources[0].url)} target="_blank" rel="noopener noreferrer" aria-label={`${t('pack.source')} ${r.id}`}>
                                {t('pack.source')}
                              </a>
                            ) : (
                              '—'
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <NotLegal />
                <p className="meta">{pick(p.notice)}</p>
              </>
            )}
            {tab === 'path' && (
              <ol className="stepper stepper-vertical">
                {p.approval_path.map((s, i) => (
                  <li key={s.id} data-state="done">
                    {i + 1}. {pick(s.name)}
                    {s.merge_when_same_person_as ? ` (${t('pack.mergeNote')})` : ''}
                  </li>
                ))}
              </ol>
            )}
            {tab === 'metrics' && (
              <div className="stack">
                {p.metrics.map((m) => (
                  <div className="card" key={m.id}>
                    <b>{pick(m.name)}</b>
                    <p className="meta">
                      {t('pack.howMeasured')} {pick(m.how)}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
      </DataGate>
    </>
  )
}
