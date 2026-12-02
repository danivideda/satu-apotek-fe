import { createFileRoute, Outlet } from '@tanstack/react-router'
import { t } from '#/lib/i18n/index'

export const Route = createFileRoute('/owner/dashboard/pharmacies')({
  loader: () => ({ label: t('owner.nav.pharmacies') }),
  component: () => <Outlet />,
})
