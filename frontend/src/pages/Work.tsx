import { Link } from 'react-router-dom'
import type { ClientSummary } from '../api/types'
import { useApi } from '../api/useApi'
import { useI18n } from '../i18n/I18nProvider'
import type { MessageKey } from '../i18n/messages'
import { DataGate, NotBuilt, PageHeader } from '../ui'

function NoClients() {
  const { t } = useI18n()
  return (
    <div className="empty">
      <h2>{t('home.empty')}</h2>
      <p>{t('home.emptyBody')}</p>
      <Link className="btn btn-primary" to="/clients/new">
        {t('home.addClient')}
      </Link>
    </div>
  )
}

/** S1. Real clients from the API; no sample rows. */
export function Home() {
  const { t } = useI18n()
  const [state, retry] = useApi<ClientSummary[]>('/clients')
  return (
    <>
      <PageHeader
        title={t('nav.home')}
        sub={t('home.sub')}
        actions={
          <Link className="btn btn-primary" to="/clients/new">
            {t('nav.newClient')}
          </Link>
        }
      />
      <DataGate state={state} retry={retry} rows={3}>
        {(clients) =>
          clients.length === 0 ? (
            <NoClients />
          ) : (
            <div className="stack">
              {clients.map((c) => (
                <div className="card client-row" key={c.id}>
                  <div className="row">
                    <span className="avatar avatar-lg" aria-hidden="true">
                      {c.name.charAt(0)}
                    </span>
                    <div>
                      <b>{c.name}</b>
                      {c.handle ? (
                        <div className="meta">
                          <bdi>{c.handle}</bdi>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        }
      </DataGate>
    </>
  )
}

/** S4, S5, S6: work on a client's month. They need a client, so they start from the client list. */
function ClientWork({ title }: { title: MessageKey }) {
  const { t } = useI18n()
  const [state, retry] = useApi<ClientSummary[]>('/clients')
  return (
    <>
      <PageHeader title={t(title)} />
      <DataGate state={state} retry={retry}>
        {(clients) => (clients.length === 0 ? <NoClients /> : <NotBuilt />)}
      </DataGate>
    </>
  )
}

export const Plan = () => <ClientWork title="nav.plan" />
export const Studio = () => <ClientWork title="nav.studio" />
export const Approval = () => <ClientWork title="nav.approval" />
