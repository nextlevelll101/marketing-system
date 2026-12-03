import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useApi } from '../api/useApi'
import { useI18n } from '../i18n/I18nProvider'
import { LangSwitch } from '../LangSwitch'
import { NotBuilt, Skeleton } from '../ui'

/**
 * S7. Opened by a coach, doctor or client from an expiring link, without logging in.
 * Lives outside the agency shell. Until links exist (slice 6), every token is unavailable.
 */
export function Review() {
  const { t } = useI18n()
  const { token = '' } = useParams()
  const [state] = useApi<unknown>(`/review/${encodeURIComponent(token)}`)
  useEffect(() => {
    document.title = `${t('review.title')} · ContentOS`
  }, [t])
  return (
    <div className="phone-wrap">
      <div className="row" style={{ justifyContent: 'center', marginBlockEnd: 12 }}>
        <LangSwitch />
      </div>
      <main className="phone" id="main" tabIndex={-1} aria-label={t('review.phone')}>
        <div className="phone-inner">
          {state.status === 'loading' || state.status === 'ok' ? <h1 className="visually-hidden">{t('review.title')}</h1> : null}
          {state.status === 'loading' ? (
            <Skeleton rows={2} />
          ) : state.status === 'ok' ? (
            <NotBuilt />
          ) : (
            <div className="error-box">
              <h1 style={{ fontSize: 'var(--text-lg)' }}>{t('review.unavailable')}</h1>
              <p className="muted">{t('review.unavailableBody')}</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
