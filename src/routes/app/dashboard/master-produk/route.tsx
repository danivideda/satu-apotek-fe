import { createFileRoute, Outlet } from '@tanstack/react-router'
import { t } from '#/lib/i18n/index'

export const Route = createFileRoute('/app/dashboard/master-produk')({
  loader: () => ({ label: t('pharmacy.nav.products') }),
  component: () => <Outlet />,
})
