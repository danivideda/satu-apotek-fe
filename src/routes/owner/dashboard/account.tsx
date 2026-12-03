import { createFileRoute } from '@tanstack/react-router'
import { OwnerAccountView } from '#/features/owner/components/owner-account-view'
import { ownerProfileQueryOptions } from '#/features/owner/queries'
import { t } from '#/lib/i18n/index'

export const Route = createFileRoute('/owner/dashboard/account')({
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(ownerProfileQueryOptions)
    return { label: t('owner.nav.account') }
  },
  component: OwnerAccountView,
})
