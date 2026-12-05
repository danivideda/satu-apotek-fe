import { Cross } from 'lucide-react'
import { cn } from '#/lib/cn'
import { t } from '#/lib/i18n/index'

interface BrandMarkProps {
  subtitle?: string
  className?: string
}

export function BrandMark({ subtitle, className }: BrandMarkProps) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <div className="flex size-8 shrink-0 items-center justify-center rounded-control bg-primary text-primary-foreground shadow-control">
        <Cross className="size-4 stroke-[2.5]" />
      </div>
      <div className="flex flex-col leading-tight">
        <span className="text-sm font-bold tracking-tight text-foreground">{t('brand.name')}</span>
        {subtitle ? (
          <span className="text-[11px] font-medium text-muted-foreground">{subtitle}</span>
        ) : null}
      </div>
    </div>
  )
}
