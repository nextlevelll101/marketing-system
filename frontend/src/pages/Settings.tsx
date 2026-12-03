import { useState } from 'react'
import type { Agency } from '../api/types'
import { useApi } from '../api/useApi'
import { useI18n } from '../i18n/I18nProvider'
import type { MessageKey } from '../i18n/messages'
import { DataGate, PageHeader } from '../ui'
import { LangSwitch } from '../LangSwitch'

const TABS: { id: string; label: MessageKey }[] = [
  { id: 'team', label: 'settings.team' },
  { id: 'credits', label: 'settings.credits' },
  { id: 'languages', label: 'settings.languages' },
]

/** S11. Team and credits come from the agency account (slice 1); languages work now. */
export function Settings() {
  const { t } = useI18n()
  const [tab, setTab] = useState('team')
  const [agency, retry] = useApi<Agency>('/agency')
  return (
    <>
      <PageHeader title={t('nav.settings')} />
      <div className="tabs" role="tablist" aria-label={t('nav.settings')}>
        {TABS.map((x) => (
          <button key={x.id} className="tab" role="tab" type="button" id={`stab-${x.id}`} aria-controls="settings-panel" aria-selected={tab === x.id} onClick={() => setTab(x.id)}>
            {t(x.label)}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="settings-panel" aria-labelledby={`stab-${tab}`}>
        {tab === 'languages' ? (
          <div className="card stack" style={{ maxInlineSize: 480 }}>
            <span>{t('settings.langPerPerson')}</span>
            <LangSwitch />
            <span className="meta">{t('settings.digits')}</span>
          </div>
        ) : (
          <DataGate state={agency} retry={retry}>
            {(a) =>
              tab === 'team' ? (
                <div className="table-wrap">
                  <table className="index">
                    <tbody>
                      {a.team.map((m, i) => (
                        <tr key={`${m.name}-${i}`}>
                          <td dir="auto">{m.name}</td>
                          <td dir="auto">{m.role}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="card stat">
                  <span>{t('settings.credits')}</span>
                  <b>{a.credits.total - a.credits.used}</b>
                </div>
              )
            }
          </DataGate>
        )}
      </div>
    </>
  )
}
