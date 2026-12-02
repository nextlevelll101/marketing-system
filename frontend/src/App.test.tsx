import { cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'

function mockHealth(ok: boolean) {
  vi.stubGlobal('fetch', vi.fn(async () =>
    ok
      ? new Response(JSON.stringify({ status: 'ok' }), { status: 200, headers: { 'content-type': 'application/json' } })
      : Promise.reject(new TypeError('network down')),
  ))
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
    mockHealth(true)
    render(<App />)
    expect(document.documentElement.lang).toBe('ar')
    expect(document.documentElement.dir).toBe('rtl')
    expect(screen.getByRole('navigation', { name: 'التنقل' })).toBeInTheDocument()
    await screen.findByText('السيرفر شغال')
  })

  it('switches to English, left to right, and remembers it', async () => {
    mockHealth(true)
    render(<App />)
    await userEvent.click(screen.getByRole('button', { name: 'English' }))
    expect(document.documentElement.lang).toBe('en')
    expect(document.documentElement.dir).toBe('ltr')
    expect(screen.getByRole('navigation', { name: 'Navigation' })).toBeInTheDocument()
    expect(localStorage.getItem('contentos.lang')).toBe('en')
  })

  it('says so when the backend is unreachable', async () => {
    mockHealth(false)
    render(<App />)
    await screen.findByText('السيرفر مش بيرد')
  })

  it('marks the current page in the navigation', async () => {
    mockHealth(true)
    render(<App />)
    await waitFor(() => expect(screen.getByRole('link', { name: 'الرئيسية' })).toHaveAttribute('aria-current', 'page'))
  })

  it('names each section in an h1 and the tab title, and moves focus to main on navigation', async () => {
    mockHealth(true)
    render(<App />)
    expect(document.title).toBe('الرئيسية · ContentOS')
    await userEvent.click(screen.getByRole('link', { name: 'الاستوديو' }))
    expect(screen.getByRole('heading', { level: 1, name: 'الاستوديو' })).toBeInTheDocument()
    expect(document.title).toBe('الاستوديو · ContentOS')
    expect(document.activeElement).toBe(screen.getByRole('main'))
    await userEvent.click(screen.getByRole('button', { name: 'English' }))
    expect(document.title).toBe('Studio · ContentOS')
  })

  it('shows a not-found page for an unknown route', async () => {
    mockHealth(true)
    window.history.pushState({}, '', '/nope')
    render(<App />)
    expect(await screen.findByRole('heading', { name: 'الصفحة دي مش موجودة' })).toBeInTheDocument()
  })
})
