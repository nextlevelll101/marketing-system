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
            <div className="table-wrap">
              <table className="index client-table" aria-labelledby="clients-caption">
                <caption id="clients-caption" className="visually-hidden">
                  {t('home.clients')}
                </caption>
                <thead>
                  <tr>
                    <th scope="col">{t('home.colClient')}</th>
                    <th scope="col">{t('home.colNiche')}</th>
                    <th scope="col">
                      <span className="visually-hidden">{t('home.colActions')}</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {clients.map((c) => (
                    <tr key={c.id}>
                      <td>
                        <div className="row">
                          <span className="avatar" aria-hidden="true">
                            {c.name.charAt(0)}
                          </span>
                          <div>
                            <b dir="auto">{c.name}</b>
                            {c.handle ? (
                              <div className="meta">
                                <bdi>{c.handle}</bdi>
                              </div>
                            ) : null}
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="badge badge-niche">{c.niche === 'fitness' ? t('niche.fitness') : <bdi>{c.niche}</bdi>}</span>
                      </td>
                      <td className="cell-action">
                        <Link className="btn btn-secondary btn-sm" to="/plan" aria-label={`${t('home.open')} ${c.name}`}>
                          {t('home.open')}
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
