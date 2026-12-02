import { afterEach, describe, expect, it, vi } from 'vitest'
import { z } from 'zod'
import { type ApiError, apiRequest } from '#/lib/api-client'

describe('apiRequest', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    document.cookie = 'owner_csrf=; max-age=0'
    document.cookie = 'user_csrf=; max-age=0'
  })

  it('parses a JSON response with the provided Zod schema', async () => {
    const schema = z.object({ data: z.object({ name: z.string() }) })
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ data: { name: 'Apotek Sehat' } }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    )

    const result = await apiRequest({ path: '/owner/pharmacies', schema })

    expect(result).toEqual({ data: { name: 'Apotek Sehat' } })
    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('/owner/pharmacies'),
      expect.objectContaining({
        method: 'GET',
        credentials: 'include',
      }),
    )
  })

  it('injects X-CSRF-Token header for POST requests using the selected cookie scope', async () => {
    document.cookie = 'owner_csrf=secret-owner-token'
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response(null, { status: 204 }))

    await apiRequest({
      path: '/owner/pharmacies/create',
      method: 'POST',
      payload: { apotek_name: 'Apotek Baru' },
      csrf: 'owner',
    })

    const [, init] = fetchMock.mock.calls[0]
    expect(init?.headers).toEqual({
      'Content-Type': 'application/json',
      'X-CSRF-Token': 'secret-owner-token',
    })
  })

  it('throws ApiError with status and server error message on non-ok response', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ error: 'invalid credentials' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      }),
    )

    await expect(apiRequest({ path: '/auth/owners/login', method: 'POST' })).rejects.toMatchObject({
      name: 'ApiError',
      status: 400,
      serverMessage: 'invalid credentials',
    } satisfies Partial<ApiError>)
  })
})
