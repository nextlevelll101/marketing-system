import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'

const PACK = {
  id: 'fitness',
  version: '0.1.0',
  status: 'draft',
  name: { ar: 'فيتنس', en: 'Fitness' },
  notice: { ar: 'التنبيهات دي للمساعدة', en: 'These warnings help with review.' },
  pillars: [{ id: 'technique', name: { ar: 'تكنيك التمارين', en: 'Exercise technique' }, share: 35, why: { ar: 'سبب', en: 'Why' } }],
  formats: [
    {
      id: 'technique-30s',
      pillar: 'technique',
      name: { ar: 'تكنيك في 30 ثانية', en: 'Technique in 30 seconds' },
      length_s: 30,
      hook: { ar: 'هوك', en: 'Hook idea' },
      body: { ar: 'محتوى', en: 'Body idea' },
      cta: { ar: 'كول', en: 'CTA idea' },
    },
  ],
  dictionary: [{ instead: 'تكرارات', say: 'عدات', type: 'audience', dialect: 'egyptian', note: { ar: 'ملاحظة', en: 'Note' } }],
  rules: [
    {
      id: 'fit-promise-weight-001',
      severity: 'warn',
      jurisdiction: ['EG', 'Meta'],
      title: { ar: 'وعد برقم في نزول الوزن', en: 'Numeric weight-loss promise' },
      message: { ar: 'رسالة', en: 'Message' },
      sources: [{ url: 'https://example.org/meta', checked: '2026-12-03' }],
    },
  ],
  approval_path: [{ id: 'team', name: { ar: 'موافقة الفريق', en: 'Team sign-off' }, who: 'agency', required: true }],
  metrics: [{ id: 'inquiries', name: { ar: 'رسايل استفسار', en: 'Inquiry messages' }, how: { ar: 'كود واتساب', en: 'WhatsApp code' } }],
}

const NICHES = [
  { id: 'fitness', name: { ar: 'فيتنس', en: 'Fitness' }, live: true },
  { id: 'medical', name: { ar: 'دكاترة وعيادات', en: 'Doctors and clinics' }, live: false, note: { ar: 'بايلوت بس', en: 'Pilot only' } },
]

type Mode = 'nodb' | 'down'
function mockApi(mode: Mode = 'nodb') {
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } })
  const fetchMock = vi.fn(async (input: RequestInfo | URL, _init?: RequestInit) => {
    if (mode === 'down') throw new TypeError('network down')
    const url = String(input)
    if (url.endsWith('/api/packs/fitness')) return json(PACK)
    if (url.endsWith('/api/niches')) return json(NICHES)
    if (url.endsWith('/api/health')) return json({ status: 'ok' })
    return json({ error: 'database_not_connected' }, 503)
  })
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

beforeEach(() => {
  localStorage.clear()
  window.history.pushState({}, '', '/')
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe('app shell', () => {
  it('starts in Arabic, right to left', async () => {
    mockApi()
    render(<App />)
    expect(document.documentElement.lang).toBe('ar')
    expect(document.documentElement.dir).toBe('rtl')
    expect(screen.getByRole('navigation', { name: 'التنقل' })).toBeInTheDocument()
  })

  it('switches to English, left to right, and remembers it', async () => {
    mockApi()
    render(<App />)
    await userEvent.click(screen.getByRole('button', { name: 'English' }))
    expect(document.documentElement.lang).toBe('en')
    expect(document.documentElement.dir).toBe('ltr')
    expect(screen.getByRole('navigation', { name: 'Navigation' })).toBeInTheDocument()
    expect(localStorage.getItem('contentos.lang')).toBe('en')
  })

  it('lists the same MVP screens as the prototype', () => {
    mockApi()
    render(<App />)
    const nav = screen.getByRole('navigation', { name: 'التنقل' })
    for (const name of ['الرئيسية', 'عميل جديد', 'باكدج الفيتنس', 'خطة الشهر', 'استوديو السكريبت', 'مسار الموافقات', 'الإعدادات']) {
      expect(within(nav).getByRole('link', { name })).toBeInTheDocument()
    }
  })

  it('marks the current page, names it in the h1 and tab title, and moves focus to main', async () => {
    mockApi()
    render(<App />)
    expect(screen.getByRole('link', { name: 'الرئيسية' })).toHaveAttribute('aria-current', 'page')
    expect(document.title).toBe('الرئيسية · ContentOS')
    await userEvent.click(screen.getByRole('link', { name: 'استوديو السكريبت' }))
    expect(screen.getByRole('heading', { level: 1, name: 'استوديو السكريبت' })).toBeInTheDocument()
    expect(document.title).toBe('استوديو السكريبت · ContentOS')
    expect(document.activeElement).toBe(screen.getByRole('main'))
    await userEvent.click(screen.getByRole('button', { name: 'English' }))
    expect(document.title).toBe('Script Studio · ContentOS')
  })

  it('shows a not-found page for an unknown route', async () => {
    mockApi()
    window.history.pushState({}, '', '/nope')
    render(<App />)
    expect(await screen.findByRole('heading', { name: 'الصفحة دي مش موجودة' })).toBeInTheDocument()
  })
})

describe('real data only', () => {
  it.each(['/', '/plan', '/studio', '/approval', '/settings'])('%s says the database is not connected, with no sample data', async (path) => {
    mockApi('nodb')
    window.history.pushState({}, '', path)
    render(<App />)
    expect(await screen.findByRole('heading', { name: 'قاعدة البيانات لسه مش متوصلة' })).toBeInTheDocument()
    expect(screen.queryByText(/سارة|استوديو الحركة|باور زون/)).not.toBeInTheDocument()
  })

  it('offers a retry when the server is unreachable', async () => {
    const fetchMock = mockApi('down')
    render(<App />)
    const retry = await screen.findByRole('button', { name: 'جرّب تاني' })
    const calls = fetchMock.mock.calls.length
    await userEvent.click(retry)
    expect(fetchMock.mock.calls.length).toBeGreaterThan(calls)
  })
})

describe('Fitness pack screen', () => {
  it('shows the real pack from the API, tab by tab, with the not-legal-advice note on rules', async () => {
    mockApi()
    window.history.pushState({}, '', '/packs/fitness')
    render(<App />)
    expect(await screen.findByText('تكنيك التمارين')).toBeInTheDocument()
    expect(screen.getByText(/0\.1\.0/)).toBeInTheDocument()
    await userEvent.click(screen.getByRole('tab', { name: 'قواعد المراجعة' }))
    expect(screen.getByText('fit-promise-weight-001')).toBeInTheDocument()
    expect(screen.getByText('التنبيهات دي للمساعدة ومش استشارة قانونية.')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('tab', { name: 'القاموس' }))
    expect(screen.getByText('عدات')).toBeInTheDocument()
  })

  it('moves between tabs with arrow keys, mirrored in right-to-left, and keeps one tab stop', async () => {
    mockApi()
    window.history.pushState({}, '', '/packs/fitness')
    render(<App />)
    const first = await screen.findByRole('tab', { name: 'المحاور' })
    const tabs = screen.getAllByRole('tab')
    expect(tabs.filter((x) => x.tabIndex === 0)).toEqual([first])
    first.focus()
    await userEvent.keyboard('{ArrowLeft}')
    expect(screen.getByRole('tab', { name: 'أشكال السكريبت' })).toHaveFocus()
    expect(screen.getByRole('tab', { name: 'أشكال السكريبت' })).toHaveAttribute('aria-selected', 'true')
    await userEvent.keyboard('{ArrowRight}')
    expect(first).toHaveFocus()
    await userEvent.keyboard('{End}')
    expect(tabs[tabs.length - 1]).toHaveFocus()
    await userEvent.keyboard('{Home}')
    expect(first).toHaveFocus()
  })
})

describe('new client wizard', () => {
  it('loads niches, keeps unpublished ones disabled, and says nothing was saved without a database', async () => {
    mockApi()
    window.history.pushState({}, '', '/clients/new')
    render(<App />)
    expect(await screen.findByRole('button', { name: /دكاترة وعيادات/ })).toBeDisabled()
    await userEvent.type(screen.getByLabelText('اسم العميل'), 'جيم تجربة')
    await userEvent.click(screen.getByRole('button', { name: /فيتنس/ }))
    for (let i = 0; i < 4; i++) await userEvent.click(screen.getByRole('button', { name: 'التالي' }))
    await userEvent.click(screen.getByRole('button', { name: 'خلّص واحفظ العميل' }))
    expect(await screen.findByText('مقدرناش نحفظ: قاعدة البيانات لسه مش متوصلة. مفيش حاجة اتحفظت.')).toBeInTheDocument()
  })

  it('counts the coach top words and phrases only after consent, lets you remove one, and sends them on save', async () => {
    const fetchMock = mockApi()
    window.history.pushState({}, '', '/clients/new')
    render(<App />)
    await userEvent.type(screen.getByLabelText('اسم العميل'), 'جيم تجربة')
    await userEvent.click(await screen.findByRole('button', { name: /فيتنس/ }))
    for (let i = 0; i < 3; i++) await userEvent.click(screen.getByRole('button', { name: 'التالي' }))
    const box = screen.getByLabelText('روابط آخر بوستات أو كابشنز ملزوقة')
    await userEvent.click(box)
    await userEvent.paste('يلا بينا نتمرن. يلا بينا نتمرن! الكارديو مهم والكارديو حلو https://instagram.com/p/x')
    expect(screen.queryByRole('heading', { name: 'أكتر الكلمات اللي بتتكرر' })).not.toBeInTheDocument()

    await userEvent.click(screen.getByRole('checkbox'))
    const words = screen.getByRole('list', { name: 'أكتر الكلمات اللي بتتكرر' })
    expect(within(words).getByText('الكارديو')).toBeInTheDocument()
    expect(within(words).queryByText(/instagram|https/)).not.toBeInTheDocument()
    const phrases = screen.getByRole('list', { name: 'جمل بتتكرر' })
    expect(within(phrases).getByText('يلا بينا نتمرن')).toBeInTheDocument()

    await userEvent.click(within(words).getByRole('button', { name: 'شيل يلا' }))
    expect(within(words).queryByText('يلا')).not.toBeInTheDocument()
    expect(within(words).getAllByRole('button')[0]).toHaveFocus()
    expect(screen.getByRole('status')).toHaveTextContent('اتشالت: يلا')

    await userEvent.click(screen.getByRole('button', { name: 'التالي' }))
    await userEvent.click(screen.getByRole('button', { name: 'خلّص واحفظ العميل' }))
    const post = fetchMock.mock.calls.find(([, init]) => init?.method === 'POST')
    const body = JSON.parse(String(post?.[1]?.body))
    expect(body.tone.top_words).toContain('الكارديو')
    expect(body.tone.top_words).not.toContain('يلا')
    expect(body.tone.top_phrases).toContain('يلا بينا نتمرن')
  })
})

describe('review by link', () => {
  it('opens outside the agency shell and says when a link is not available', async () => {
    mockApi()
    window.history.pushState({}, '', '/r/k7Qm2xP9')
    render(<App />)
    expect(await screen.findByRole('heading', { name: 'الرابط ده مش متاح' })).toBeInTheDocument()
    expect(screen.queryByRole('navigation', { name: 'التنقل' })).not.toBeInTheDocument()
  })
})
