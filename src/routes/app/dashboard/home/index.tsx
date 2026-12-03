import { createFileRoute } from '@tanstack/react-router'
import { PharmacyHomeView } from '#/features/pharmacy/components/pharmacy-home-view'

export const Route = createFileRoute('/app/dashboard/home/')({
  component: PharmacyHomeView,
})
