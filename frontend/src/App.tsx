import { useEffect, useRef, useState, type RefObject } from 'react'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { apiGet } from './api/client'
import { I18nProvider, useI18n, type Lang } from './i18n/I18nProvider'
import type { MessageKey } from './i18n/messages'

const NAV: { to: string; label: MessageKey }[] = [
  { to: '/', label: 'nav.home' },
  { to: '/clients', label: 'nav.clients' },
  { to: '/plan', label: 'nav.plan' },
  { to: '/studio', label: 'nav.studio' },
  { to: '/reviews', label: 'nav.reviews' },
]

function LangSwitch() {
  const { lang, setLang, t } = useI18n()
  const options: { value: Lang; label: string }[] = [
    { value: 'ar', label: 'عربي' },
    { value: 'en', label: 'English' },
  ]
  return (
    <div className="lang-switch" role="group" aria-label={t('lang.label')}>
      {options.map((o) => (
        <button key={o.value} type="button" lang={o.value} aria-pressed={lang === o.value} onClick={() => setLang(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  )
}

type Health = 'checking' | 'ok' | 'down'

function HealthBanner() {
  const { t } = useI18n()
  const [health, setHealth] = useState<Health>('checking')
  useEffect(() => {
    const ac = new AbortController()
    apiGet<{ status: string }>('/health', ac.signal)
      .then((r) => setHealth(r.status === 'ok' ? 'ok' : 'down'))
      .catch((e: unknown) => {
        if (!(e instanceof DOMException && e.name === 'AbortError')) setHealth('down')
      })
    return () => ac.abort()
  }, [])
  if (health === 'checking') return <p className="meta" role="status">{t('health.checking')}</p>
  if (health === 'ok')
    return (
      <div className="banner banner-ok" role="status">
        <p>{t('health.ok')}</p>
      </div>
    )
  return (
    <div className="banner banner-stop" role="alert">
      <div>
        <p><b>{t('health.down')}</b></p>
        <p>{t('health.downHelp')}</p>
      </div>
    </div>
  )
}

function Home() {
  const { t } = useI18n()
  return (
    <>
      <div className="page-header">
        <div>
          <h1>{t('home.title')}</h1>
          <p>{t('home.sub')}</p>
        </div>
      </div>
      <HealthBanner />
    </>
  )
}

function Soon({ title }: { title: MessageKey }) {
  const { t } = useI18n()
  return (
    <>
      <div className="page-header">
        <h1>{t(title)}</h1>
      </div>
      <div className="empty">
        <h2>{t('soon.title')}</h2>
        <p>{t('soon.body')}</p>
      </div>
    </>
  )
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
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} className="nav-link">
              {t(n.label)}
            </NavLink>
          ))}
        </nav>
        <div className="main-col">
          <div className="topbar">
            <LangSwitch />
          </div>
          <main className="page" id="main" tabIndex={-1} ref={mainRef}>
            <Routes>
              <Route path="/" element={<Home />} />
              {NAV.filter((n) => n.to !== '/').map((n) => (
                <Route key={n.to} path={n.to} element={<Soon title={n.label} />} />
              ))}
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
        <Shell />
      </BrowserRouter>
    </I18nProvider>
  )
}
