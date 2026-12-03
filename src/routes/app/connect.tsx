import { createFileRoute, redirect } from '@tanstack/react-router'
import { isPharmacyConnected } from '#/features/auth/guards'
import { PharmacyConnectView } from '#/features/pharmacy/components/pharmacy-connect-view'

export const Route = createFileRoute('/app/connect')({
  beforeLoad: async ({ context }) => {
    const connected = await isPharmacyConnected(context.queryClient)
    if (connected) {
      throw redirect({ to: '/app/landing' })
    }
  },
  component: PharmacyConnectView,
})
