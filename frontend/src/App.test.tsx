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

const sub = (id: string, ar: string, evidence: 'source' | 'estimate', url?: string) => ({
  id,
  name: { ar, en: id },
  who: { ar: `مين ${ar}`, en: 'who' },
  age: [25, 35],
  gender: 'fem',
  dialect: 'egyptian',
  place: { ar: 'القاهرة', en: 'Cairo' },
  pain: { ar: `مشكلة ${ar}`, en: 'pain' },
  promise: { ar: `بساعد ${ar}`, en: 'promise' },
  gap: { ar: `فرصة ${ar}`, en: 'gap' },
  evidence,
  sources: url ? [{ title: `مصدر ${ar}`, url }] : [],
})
const NICHES = [
  {
    id: 'fitness',
    name: { ar: 'فيتنس', en: 'Fitness' },
    live: true,
    subniches: [sub('women-only', 'تمرين للستات بس', 'source', 'https://example.com/women'), sub('postpartum', 'رجوع الجسم بعد الولادة', 'estimate')],
  },
  {
    id: 'medical',
    name: { ar: 'دكاترة وعيادات', en: 'Doctors and clinics' },
    live: false,
    note: { ar: 'بايلوت بس', en: 'Pilot only' },
    subniches: [sub('hair-transplant', 'زراعة الشعر', 'estimate')],
  },
]
const SUB_META = { version: '0.1.0', checked: '2026-12-06', markets: ['EG'], notice: { ar: 'دي إشارات مش دراسة سوق', en: 'Signals, not a study' } }

type Mode = 'nodb' | 'down' | 'clients'
function mockApi(mode: Mode = 'nodb') {
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } })
  const fetchMock = vi.fn(async (input: RequestInfo | URL, _init?: RequestInit) => {
    if (mode === 'down') throw new TypeError('network down')
    const url = String(input)
    if (url.endsWith('/api/packs/fitness')) return json(PACK)
    if (url.endsWith('/api/niches')) return json(NICHES)
    if (url.endsWith('/api/sub-niches/meta')) return json(SUB_META)
    if (url.endsWith('/api/health')) return json({ status: 'ok' })
    if (mode === 'clients' && url.endsWith('/api/clients'))
      return json([{ id: 'c1', name: 'جيم الاختبار', niche: 'fitness', handle: '@test.gym' }])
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

/** Language lives in Settings, under the Languages tab. */
async function toEnglish() {
  await userEvent.click(screen.getByRole('link', { name: 'الإعدادات' }))
  await userEvent.click(screen.getByRole('tab', { name: 'اللغات' }))
  await userEvent.click(screen.getByRole('button', { name: 'English' }))
}

describe('app shell', () => {
  it('starts in Arabic, right to left', async () => {
    mockApi()
    render(<App />)
    expect(document.documentElement.lang).toBe('ar')
    expect(document.documentElement.dir).toBe('rtl')
    expect(screen.getByRole('navigation', { name: 'التنقل' })).toBeInTheDocument()
    expect(screen.queryByRole('group', { name: 'لغة الواجهة' })).not.toBeInTheDocument()
  })

  it('switches to English, left to right, and remembers it', async () => {
    mockApi()
    render(<App />)
    await toEnglish()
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

  it('collapses the sidebar to icons, keeps link names, and remembers it', async () => {
    mockApi()
    render(<App />)
    const toggle = screen.getByRole('button', { name: 'صغّر القايمة الجانبية' })
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    await userEvent.click(toggle)
    const expand = screen.getByRole('button', { name: 'كبّر القايمة الجانبية' })
    expect(expand).toHaveAttribute('aria-expanded', 'false')
    expect(document.querySelector('.app')).toHaveAttribute('data-collapsed', 'true')
    const nav = screen.getByRole('navigation', { name: 'التنقل' })
    expect(within(nav).getByRole('link', { name: 'خطة الشهر' })).toBeInTheDocument()
    expect(localStorage.getItem('contentos.sidebar')).toBe('collapsed')
    cleanup()
    render(<App />)
    expect(screen.getByRole('button', { name: 'كبّر القايمة الجانبية' })).toBeInTheDocument()
  })

  it('groups the sidebar by job, in the order the work flows', () => {
    mockApi()
    render(<App />)
    const nav = screen.getByRole('navigation', { name: 'التنقل' })
    const links = (group: string) =>
      within(within(nav).getByRole('group', { name: group }))
        .getAllByRole('link')
        .map((a) => a.textContent)
    expect(links('الشغل اليومي')).toEqual(['الرئيسية', 'خطة الشهر', 'استوديو السكريبت', 'مسار الموافقات'])
    expect(links('العملاء')).toEqual(['عميل جديد', 'باكدج الفيتنس'])
    expect(links('الحساب')).toEqual(['الإعدادات', 'البروتوتايب (بيانات تجريبية)'])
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
    await toEnglish()
    await userEvent.click(screen.getByRole('link', { name: 'Script Studio' }))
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

  it('lists clients in a table with a header row', async () => {
    mockApi('clients')
    render(<App />)
    const table = await screen.findByRole('table', { name: 'العملاء' })
    const headers = within(table).getAllByRole('columnheader').map((h) => h.textContent)
    expect(headers.slice(0, 2)).toEqual(['العميل', 'التخصص'])
    const row = within(table).getAllByRole('row')[1]!
    expect(within(row).getByText('جيم الاختبار')).toBeInTheDocument()
    expect(within(row).getByText('@test.gym')).toBeInTheDocument()
    expect(within(row).getByText('فيتنس')).toBeInTheDocument()
    expect(within(row).getByRole('link', { name: 'افتح جيم الاختبار' })).toBeInTheDocument()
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

const next = () => userEvent.click(screen.getByRole('button', { name: 'التالي' }))

/** Steps: 1 niche, 2 audience segments, 3 goal, 4 platforms, 5 tone, 6 reference accounts, 7 approvers. Ends on step 4. */
async function toPlatforms() {
  window.history.pushState({}, '', '/clients/new')
  render(<App />)
  await userEvent.type(screen.getByLabelText('اسم العميل'), 'جيم تجربة')
  await userEvent.click(await screen.findByRole('button', { name: /فيتنس/ }))
  await next()
  await next()
  await userEvent.click(screen.getByRole('radio', { name: 'رسايل واستفسارات' }))
  await next()
}

describe('new client wizard', () => {
  it('lets you look at a niche that is not live yet but not go on with it', async () => {
    mockApi()
    window.history.pushState({}, '', '/clients/new')
    render(<App />)
    await userEvent.type(screen.getByLabelText('اسم العميل'), 'عيادة تجربة')
    await userEvent.click(await screen.findByRole('button', { name: /دكاترة وعيادات/ }))
    expect(screen.getByRole('group', { name: /التخصصات الفرعية/ })).toHaveTextContent('زراعة الشعر')
    await next()
    expect(screen.getByRole('alert')).toHaveTextContent('التخصص ده لسه مش متاح')
  })

  it('shows the sub-niches of the picked niche with their evidence, resets on change, and sends the pick on save', async () => {
    const fetchMock = mockApi()
    window.history.pushState({}, '', '/clients/new')
    render(<App />)
    await userEvent.type(screen.getByLabelText('اسم العميل'), 'جيم تجربة')
    expect(screen.queryByRole('group', { name: /التخصصات الفرعية/ })).not.toBeInTheDocument()
    await userEvent.click(await screen.findByRole('button', { name: /فيتنس/ }))
    const group = screen.getByRole('group', { name: /التخصصات الفرعية/ })
    expect(await within(group).findByText(/دي إشارات مش دراسة سوق/)).toBeInTheDocument()
    expect(within(group).getByRole('radio', { name: /عام/ })).toBeChecked()
    expect(within(group).getByText('عليه مصدر')).toBeInTheDocument()
    expect(within(group).getByText('مالقيناش مصدر')).toBeInTheDocument()
    expect(within(group).getByRole('link', { name: /مصدر تمرين للستات بس/ })).toHaveAttribute('href', 'https://example.com/women')
    await userEvent.click(within(group).getByRole('radio', { name: /تمرين للستات بس/ }))
    expect(within(group).getByRole('radio', { name: /تمرين للستات بس/ })).toBeChecked()

    await userEvent.click(screen.getByRole('button', { name: /دكاترة وعيادات/ }))
    await userEvent.click(screen.getByRole('button', { name: /فيتنس/ }))
    expect(screen.getByRole('radio', { name: /عام/ })).toBeChecked()
    await userEvent.click(screen.getByRole('radio', { name: /رجوع الجسم بعد الولادة/ }))
    expect(screen.getByText('بساعد رجوع الجسم بعد الولادة')).toBeInTheDocument()

    await next()
    expect(screen.getByLabelText('اسم الشريحة')).toHaveValue('رجوع الجسم بعد الولادة')
    expect(screen.getByText(/ملينا الشريحة من التخصص الفرعي/)).toBeInTheDocument()

    // Going back and changing the pick refills the segment; "General" clears it.
    await userEvent.click(screen.getByRole('button', { name: /رجوع/ }))
    await userEvent.click(screen.getByRole('radio', { name: /تمرين للستات بس/ }))
    await next()
    expect(screen.getByLabelText('اسم الشريحة')).toHaveValue('تمرين للستات بس')
    await userEvent.click(screen.getByRole('button', { name: /رجوع/ }))
    await userEvent.click(screen.getByRole('radio', { name: /عام/ }))
    await next()
    expect(screen.getByLabelText('اسم الشريحة')).toHaveValue('')
    expect(screen.queryByText(/ملينا الشريحة من التخصص الفرعي/)).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: /رجوع/ }))
    await userEvent.click(screen.getByRole('radio', { name: /رجوع الجسم بعد الولادة/ }))
    await next()
    await next()
    await userEvent.click(screen.getByRole('radio', { name: 'رسايل واستفسارات' }))
    for (let i = 0; i < 4; i++) await next()
    await userEvent.click(screen.getByRole('button', { name: 'خلّص واحفظ العميل' }))
    const post = fetchMock.mock.calls.find(([u, init]) => String(u).endsWith('/api/clients') && init?.method === 'POST')
    expect(JSON.parse(String(post?.[1]?.body))).toMatchObject({ niche: 'fitness', subniche: 'postpartum' })
  })

  it('says nothing was saved without a database', async () => {
    mockApi()
    await toPlatforms()
    for (let i = 0; i < 3; i++) await next()
    await userEvent.click(screen.getByRole('button', { name: 'خلّص واحفظ العميل' }))
    expect(await screen.findByText('مقدرناش نحفظ: قاعدة البيانات لسه مش متوصلة. مفيش حاجة اتحفظت.')).toBeInTheDocument()
  })

  it('needs the client goal before going on', async () => {
    mockApi()
    window.history.pushState({}, '', '/clients/new')
    render(<App />)
    await userEvent.type(screen.getByLabelText('اسم العميل'), 'جيم تجربة')
    await userEvent.click(await screen.findByRole('button', { name: /فيتنس/ }))
    await next()
    await next()
    await next()
    expect(screen.getByRole('alert')).toHaveTextContent('اختار هدف العميل الأول.')
  })

  it('keeps the three kinds of reference accounts apart, checks links, and sends goal and references on save', async () => {
    const fetchMock = mockApi()
    await toPlatforms()
    await next()
    await next()
    const own = screen.getByRole('region', { name: 'حساب العميل' })
    const rivals = screen.getByRole('region', { name: 'منافسين محليين' })
    const inspo = screen.getByRole('region', { name: 'حسابات إلهام' })
    expect(inspo).toHaveTextContent('مش طريقة الكلام')

    await userEvent.type(within(own).getByRole('textbox'), 'instagram.com/client{Enter}')
    expect(within(own).getByText('https://instagram.com/client')).toBeInTheDocument()
    await userEvent.type(within(rivals).getByRole('textbox'), 'https://www.tiktok.com/@rival{Enter}')
    await userEvent.type(within(rivals).getByRole('textbox'), 'https://tiktok.com/@rival/{Enter}')
    expect(within(rivals).getByRole('alert')).toHaveTextContent('الرابط ده متضاف قبل كده.')
    await userEvent.type(within(inspo).getByRole('textbox'), 'javascript:alert(1){Enter}')
    expect(within(inspo).getByRole('alert')).toHaveTextContent('الرابط ده مش صح.')
    await userEvent.clear(within(inspo).getByRole('textbox'))
    await userEvent.type(within(inspo).getByRole('textbox'), 'youtube.com/@foreign{Enter}')
    expect(within(inspo).getByText('YouTube')).toBeInTheDocument()

    await next()
    await userEvent.click(screen.getByRole('button', { name: 'خلّص واحفظ العميل' }))
    const post = fetchMock.mock.calls.find(([, init]) => init?.method === 'POST')
    const body = JSON.parse(String(post?.[1]?.body))
    expect(body.goal).toMatchObject({ type: 'leads', period: 'month' })
    expect(body.references.own).toEqual([{ url: 'https://instagram.com/client', platform: 'instagram' }])
    expect(body.references.competitors).toHaveLength(1)
    expect(body.references.inspiration).toEqual([{ url: 'https://youtube.com/@foreign', platform: 'youtube' }])
  })

  it('counts the coach top words and phrases only after consent, lets you remove one, and sends them on save', async () => {
    const fetchMock = mockApi()
    await toPlatforms()
    await next()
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

    await next()
    await next()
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
