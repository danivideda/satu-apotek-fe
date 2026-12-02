import { createFileRoute, redirect } from '@tanstack/react-router'
import { PharmacyDetailView } from '#/features/owner/components/pharmacy-detail-view'
import {
  ownerPharmacyCodeQueryOptions,
  ownerPharmacyDetailQueryOptions,
} from '#/features/owner/queries'

export const Route = createFileRoute('/owner/dashboard/pharmacies/$appID')({
  loader: async ({ context, params }) => {
    try {
      const [detail] = await Promise.all([
        context.queryClient.ensureQueryData(ownerPharmacyDetailQueryOptions(params.appID)),
        context.queryClient.prefetchQuery(ownerPharmacyCodeQueryOptions(params.appID)),
      ])
      return { label: detail.name }
    } catch {
      throw redirect({ to: '/owner/dashboard/pharmacies' })
    }
  },
  component: PharmacyDetailRoute,
})

function PharmacyDetailRoute() {
  const { appID } = Route.useParams()
  return <PharmacyDetailView appId={appID} />
}
