import { useEffect, useRef, type RefObject } from 'react'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { I18nProvider, useI18n } from './i18n/I18nProvider'
import { NewClient } from './pages/NewClient'
import { PackPage } from './pages/Pack'
import { Review } from './pages/Review'
import { Settings } from './pages/Settings'
import { Approval, Home, Plan, Studio } from './pages/Work'
import { NAV, NAV_GROUPS, REVIEW_ROUTE } from './routes'
import { PROTOTYPE_URL } from './ui'

const PAGES: Record<string, () => React.JSX.Element> = {
  '/': Home,
  '/clients/new': NewClient,
  '/packs/fitness': PackPage,
  '/plan': Plan,
  '/studio': Studio,
  '/approval': Approval,
  '/settings': Settings,
}

function NotFound() {
  const { t } = useI18n()
  return (
    <>
      <div className="page-header">
        <h1>{t('notFound.title')}</h1>
      </div>
      <p>
        <Link to="/">{t('notFound.back')}</Link>
      </p>
    </>
  )
}

/** Tab title per page and language; focus moves to main after in-app navigation. */
function usePageChange(mainRef: RefObject<HTMLElement | null>) {
  const { t } = useI18n()
  const { pathname } = useLocation()
  const first = useRef(true)
  const item = NAV.find((n) => n.to === pathname)
  const page = item ? t(item.label) : t('notFound.title')
  useEffect(() => {
    document.title = `${page} · ContentOS`
  }, [page])
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    mainRef.current?.focus()
  }, [pathname, mainRef])
}

function Shell() {
  const { t } = useI18n()
  const mainRef = useRef<HTMLElement>(null)
  usePageChange(mainRef)
  return (
    <>
      <a className="skip-link" href="#main">{t('skip.main')}</a>
      <div className="app">
        <nav className="sidebar" aria-label={t('nav.label')}>
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">C</span>
            <span lang="en">ContentOS</span>
          </div>
          {NAV_GROUPS.map((g) => (
            <div className="nav-group" role="group" aria-labelledby={`nav-${g.id}`} key={g.id}>
              <div className="nav-section" id={`nav-${g.id}`}>
                {t(g.label)}
              </div>
              {NAV.filter((n) => n.group === g.id).map((n) => (
                <NavLink key={n.to} to={n.to} end={n.to === '/'} className="nav-link">
                  {t(n.label)}
                </NavLink>
              ))}
              {g.id === 'account' ? (
                <a className="nav-link nav-demo" href={PROTOTYPE_URL}>
                  {t('nav.demo')}
                </a>
              ) : null}
            </div>
          ))}
        </nav>
        <div className="main-col">
          {/* Language lives in Settings; the bar keeps the frame. */}
          <div className="topbar" />
          <main className="page" id="main" tabIndex={-1} ref={mainRef}>
            <Routes>
              {NAV.map((n) => {
                const Page = PAGES[n.to] ?? NotFound
                return <Route key={n.to} path={n.to} element={<Page />} />
              })}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </div>
      </div>
    </>
  )
}

export default function App() {
  return (
    <I18nProvider>
      <BrowserRouter>
        <Routes>
          <Route path={REVIEW_ROUTE.to} element={<Review />} />
          <Route path="*" element={<Shell />} />
        </Routes>
      </BrowserRouter>
    </I18nProvider>
  )
}
