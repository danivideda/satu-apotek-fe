import { createFileRoute } from '@tanstack/react-router'
import { OwnerBillingView } from '#/features/owner/components/owner-billing-view'
import { t } from '#/lib/i18n/index'

export const Route = createFileRoute('/owner/dashboard/billing')({
  loader: () => ({ label: t('owner.nav.billing') }),
  component: OwnerBillingView,
})
