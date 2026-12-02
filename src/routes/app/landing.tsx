import { createFileRoute, redirect } from '@tanstack/react-router'
import { isUserAuthenticated, requirePharmacyConnected } from '#/features/auth/guards'
import { PharmacyLandingView } from '#/features/pharmacy/components/pharmacy-landing-view'
import { pharmacyLandingQueryOptions } from '#/features/pharmacy/queries'

export const Route = createFileRoute('/app/landing')({
  beforeLoad: async ({ context }) => {
    await requirePharmacyConnected(context.queryClient)
    const userOk = await isUserAuthenticated(context.queryClient)
    if (userOk) {
      throw redirect({ to: '/app/dashboard/home' })
    }
  },
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(pharmacyLandingQueryOptions)
  },
  component: PharmacyLandingView,
})
