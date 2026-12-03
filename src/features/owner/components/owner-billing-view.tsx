import { CreditCard } from 'lucide-react'
import { PageHeader } from '#/components/layout/page-header'
import { Badge } from '#/components/ui/badge'
import { EmptyState } from '#/components/ui/empty-state'
import { t } from '#/lib/i18n/index'

export function OwnerBillingView() {
  return (
    <div className="space-y-6">
      <PageHeader
        title={t('owner.billing.title')}
        description={t('owner.billing.desc')}
        actions={<Badge variant="secondary">{t('common.comingSoon')}</Badge>}
      />

      <EmptyState
        icon={<CreditCard className="size-5" />}
        title={t('owner.billing.placeholderTitle')}
        description={t('owner.billing.placeholderDesc')}
      />
    </div>
  )
}
