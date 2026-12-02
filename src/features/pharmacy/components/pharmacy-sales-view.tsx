import { ShoppingCart } from 'lucide-react'
import { PageHeader } from '#/components/layout/page-header'
import { Badge } from '#/components/ui/badge'
import { EmptyState } from '#/components/ui/empty-state'
import { t } from '#/lib/i18n/index'

export function PharmacySalesView() {
  return (
    <div className="space-y-6">
      <PageHeader
        title={t('pharmacy.sales.title')}
        description={t('pharmacy.sales.desc')}
        actions={<Badge variant="secondary">{t('common.comingSoon')}</Badge>}
      />

      <EmptyState
        icon={<ShoppingCart className="size-5" />}
        title={t('pharmacy.sales.placeholderTitle')}
        description={t('pharmacy.sales.placeholderDesc')}
      />
    </div>
  )
}
