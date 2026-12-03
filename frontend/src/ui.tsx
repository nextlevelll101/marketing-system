import type { ReactNode } from 'react'
import type { ApiState } from './api/useApi'
import { useI18n } from './i18n/I18nProvider'
import type { MessageKey } from './i18n/messages'

/** Bilingual text that comes from the API (pack data). Rendered as text, never HTML. */
export type Bilingual = { ar: string; en: string }

export const PROTOTYPE_URL = '/prototype/index.html'

export function PageHeader({ title, sub, actions }: { title: string; sub?: ReactNode; actions?: ReactNode }) {
  return (
    <header className="page-header">
      <div>
        <h1>{title}</h1>
        {sub ? <p>{sub}</p> : null}
      </div>
      {actions ? <div className="row">{actions}</div> : null}
    </header>
  )
}

export function Skeleton({ rows = 2 }: { rows?: number }) {
  const { t } = useI18n()
  return (
    <div className="stack" aria-busy="true" role="status">
      <span className="visually-hidden">{t('state.loading')}</span>
      {Array.from({ length: rows }, (_, i) => (
        <div className="card stack" key={i}>
          <div className="skeleton" style={{ inlineSize: '40%' }} />
          <div className="skeleton" />
          <div className="skeleton" style={{ inlineSize: '70%' }} />
        </div>
      ))}
    </div>
  )
}

export function ErrorBox({ onRetry, message }: { onRetry?: () => void; message?: MessageKey }) {
  const { t } = useI18n()
  return (
    <div className="error-box card" role="alert">
      <h2>{t('state.errorTitle')}</h2>
      <p className="muted">{t(message ?? 'state.errorBody')}</p>
      {onRetry ? (
        <button className="btn btn-primary" type="button" onClick={onRetry}>
          {t('state.retry')}
        </button>
      ) : null}
    </div>
  )
}

export function DatabaseMissing() {
  const { t } = useI18n()
  return (
    <div className="empty">
      <h2>{t('db.title')}</h2>
      <p>{t('db.body')}</p>
      <a className="btn btn-secondary" href={PROTOTYPE_URL}>
        {t('db.demo')}
      </a>
    </div>
  )
}

export function NotBuilt() {
  const { t } = useI18n()
  return (
    <div className="empty">
      <h2>{t('notBuilt.title')}</h2>
      <p>{t('notBuilt.body')}</p>
    </div>
  )
}

/** Renders loading, error, no-database and not-built states; calls children only with real data. */
export function DataGate<T>({ state, retry, rows, children }: { state: ApiState<T>; retry: () => void; rows?: number; children: (data: T) => ReactNode }) {
  switch (state.status) {
    case 'loading':
      return <Skeleton rows={rows} />
    case 'nodb':
      return <DatabaseMissing />
    case 'notbuilt':
      return <NotBuilt />
    case 'error':
      return <ErrorBox onRetry={retry} />
    case 'ok':
      return <>{children(state.data)}</>
  }
}

export function NotLegal() {
  const { t } = useI18n()
  return <p className="not-legal">{t('notLegal')}</p>
}
