import { parseCookie } from 'cookie'
import type { z } from 'zod'
import { env } from '#/lib/env'

export type CsrfScope = 'owner' | 'user' | 'none'

export class ApiError extends Error {
  readonly status: number
  readonly serverMessage: string | null

  constructor(status: number, serverMessage: string | null, message?: string) {
    super(message ?? serverMessage ?? `Permintaan gagal dengan status ${status}`)
    this.name = 'ApiError'
    this.status = status
    this.serverMessage = serverMessage
  }
}

export interface ApiRequestOptions<TSchema extends z.ZodType | undefined = undefined> {
  path: string
  method?: 'GET' | 'POST'
  payload?: unknown
  csrf?: CsrfScope
  schema?: TSchema
  signal?: AbortSignal
}

function readCsrfCookie(scope: CsrfScope): string {
  if (scope === 'none' || typeof document === 'undefined') {
    return ''
  }
  const cookieName = scope === 'owner' ? 'owner_csrf' : 'user_csrf'
  return parseCookie(document.cookie)[cookieName] ?? ''
}

async function extractErrorMessage(response: Response): Promise<string | null> {
  try {
    const body = (await response.json()) as { error?: unknown }
    return typeof body.error === 'string' ? body.error : null
  } catch {
    return null
  }
}

export async function apiRequest<TSchema extends z.ZodType>(
  options: ApiRequestOptions<TSchema> & { schema: TSchema },
): Promise<z.infer<TSchema>>
export async function apiRequest(
  options: ApiRequestOptions<undefined> & { schema?: undefined },
): Promise<void>
export async function apiRequest<TSchema extends z.ZodType | undefined>({
  path,
  method = 'GET',
  payload,
  csrf = 'none',
  schema,
  signal,
}: ApiRequestOptions<TSchema>): Promise<unknown> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  }

  if (method === 'POST' && csrf !== 'none') {
    headers['X-CSRF-Token'] = readCsrfCookie(csrf)
  }

  const response = await fetch(`${env.VITE_API_URL}${path}`, {
    method,
    headers,
    body: method === 'POST' && payload !== undefined ? JSON.stringify(payload) : undefined,
    credentials: 'include',
    signal,
  })

  if (!response.ok) {
    const serverMessage = await extractErrorMessage(response)
    throw new ApiError(response.status, serverMessage)
  }

  if (response.status === 204 || !schema) {
    return undefined
  }

  const json: unknown = await response.json()
  return schema.parse(json)
}
