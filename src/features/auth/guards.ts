import type { QueryClient } from '@tanstack/react-query'
import { redirect } from '@tanstack/react-router'
import { checkOwnerSession, checkPharmacySession, checkUserSession } from '#/features/auth/api'

const AUTH_CHECK_STALE_TIME_MS = 15_000

export const authQueryKeys = {
  owner: ['auth', 'owner', 'check'] as const,
  pharmacy: ['auth', 'pharmacy', 'check'] as const,
  user: ['auth', 'user', 'check'] as const,
}

export async function isOwnerAuthenticated(queryClient: QueryClient): Promise<boolean> {
  return queryClient.fetchQuery({
    queryKey: authQueryKeys.owner,
    queryFn: checkOwnerSession,
    staleTime: AUTH_CHECK_STALE_TIME_MS,
  })
}

export async function isPharmacyConnected(queryClient: QueryClient): Promise<boolean> {
  return queryClient.fetchQuery({
    queryKey: authQueryKeys.pharmacy,
    queryFn: checkPharmacySession,
    staleTime: AUTH_CHECK_STALE_TIME_MS,
  })
}

export async function isUserAuthenticated(queryClient: QueryClient): Promise<boolean> {
  return queryClient.fetchQuery({
    queryKey: authQueryKeys.user,
    queryFn: checkUserSession,
    staleTime: AUTH_CHECK_STALE_TIME_MS,
  })
}

export function clearNonAuthQueries(queryClient: QueryClient): void {
  queryClient.removeQueries({
    predicate: (query) => query.queryKey[0] !== 'auth',
  })
}

export async function requireOwnerAuth(queryClient: QueryClient): Promise<void> {
  const ok = await isOwnerAuthenticated(queryClient)
  if (!ok) {
    clearNonAuthQueries(queryClient)
    throw redirect({ to: '/login' })
  }
}

export async function requireOwnerGuest(queryClient: QueryClient): Promise<void> {
  const ok = await isOwnerAuthenticated(queryClient)
  if (ok) {
    throw redirect({ to: '/owner/dashboard/pharmacies' })
  }
}

export async function requirePharmacyConnected(queryClient: QueryClient): Promise<void> {
  const ok = await isPharmacyConnected(queryClient)
  if (!ok) {
    clearNonAuthQueries(queryClient)
    throw redirect({ to: '/app/connect' })
  }
}

/**
 * Checks user session sequentially (never concurrently with pharmacy check)
 * because the backend rotates session cookies on resolve.
 */
export async function requireUserAuth(queryClient: QueryClient): Promise<void> {
  const userOk = await isUserAuthenticated(queryClient)
  if (userOk) {
    return
  }

  clearNonAuthQueries(queryClient)
  const pharmacyOk = await isPharmacyConnected(queryClient)
  if (!pharmacyOk) {
    throw redirect({ to: '/app/connect' })
  }

  throw redirect({ to: '/app/landing' })
}
