/** Thin JSON client for the ContentOS API. Same origin (Vite proxy locally, Vercel rewrite in production). */
export class ApiError extends Error {
  readonly status: number
  readonly code: string | null
  constructor(status: number, code: string | null, message: string) {
    super(message)
    this.status = status
    this.code = code
  }
}

/** The server holds no client data until Postgres is connected; screens show that, never sample data. */
export const isDatabaseMissing = (e: unknown) => e instanceof ApiError && e.code === 'database_not_connected'
export const isNotBuilt = (e: unknown) => e instanceof ApiError && e.code === 'not_built_yet'

async function request<T>(method: 'GET' | 'POST', path: string, body?: unknown, signal?: AbortSignal): Promise<T> {
  const res = await fetch(`/api${path}`, {
    method,
    credentials: 'same-origin',
    headers: body === undefined ? { accept: 'application/json' } : { accept: 'application/json', 'content-type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal,
  })
  if (!res.ok) {
    let code: string | null = null
    try {
      const data = (await res.json()) as { error?: unknown }
      if (typeof data.error === 'string') code = data.error
    } catch {
      // Not JSON: keep the status only.
    }
    throw new ApiError(res.status, code, `${method} ${path} failed with ${res.status}`)
  }
  return (await res.json()) as T
}

export const apiGet = <T,>(path: string, signal?: AbortSignal) => request<T>('GET', path, undefined, signal)
export const apiPost = <T,>(path: string, body: unknown) => request<T>('POST', path, body)
