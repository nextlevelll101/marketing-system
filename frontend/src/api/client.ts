/** Thin JSON client for the ContentOS API. Same origin through the Vite proxy. */
export class ApiError extends Error {
  readonly status: number
  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

export async function apiGet<T>(path: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(`/api${path}`, { credentials: 'same-origin', headers: { accept: 'application/json' }, signal })
  if (!res.ok) throw new ApiError(res.status, `GET ${path} failed with ${res.status}`)
  return (await res.json()) as T
}
