import { createFileRoute } from '@tanstack/react-router'
import { PharmaciesView } from '#/features/owner/components/pharmacies-view'
import { ownerPharmaciesQueryOptions } from '#/features/owner/queries'

export const Route = createFileRoute('/owner/dashboard/pharmacies/')({
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(ownerPharmaciesQueryOptions)
  },
  component: PharmaciesView,
})
