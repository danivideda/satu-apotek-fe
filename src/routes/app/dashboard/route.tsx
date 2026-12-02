import { createFileRoute, Outlet } from '@tanstack/react-router'
import { requireUserAuth } from '#/features/auth/guards'
import { PharmacyShell } from '#/features/pharmacy/components/pharmacy-shell'
import { pharmacyLandingQueryOptions, userProfileQueryOptions } from '#/features/pharmacy/queries'

export const Route = createFileRoute('/app/dashboard')({
  beforeLoad: async ({ context }) => {
    await requireUserAuth(context.queryClient)
  },
  loader: async ({ context }) => {
    await Promise.all([
      context.queryClient.prefetchQuery(pharmacyLandingQueryOptions),
      context.queryClient.prefetchQuery(userProfileQueryOptions),
    ])
  },
  component: () => (
    <PharmacyShell>
      <Outlet />
    </PharmacyShell>
  ),
})
