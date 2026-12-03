import { createFileRoute, Outlet } from '@tanstack/react-router'
import { t } from '#/lib/i18n/index'

export const Route = createFileRoute('/app/dashboard/home')({
  loader: () => ({ label: t('pharmacy.nav.home') }),
  component: () => <Outlet />,
})
