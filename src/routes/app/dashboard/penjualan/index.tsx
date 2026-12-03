import { createFileRoute } from '@tanstack/react-router'
import { PharmacySalesView } from '#/features/pharmacy/components/pharmacy-sales-view'
import { t } from '#/lib/i18n/index'

export const Route = createFileRoute('/app/dashboard/penjualan/')({
  loader: () => ({ label: t('pharmacy.nav.sales') }),
  component: PharmacySalesView,
})
