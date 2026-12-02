import { Badge } from '#/components/ui/badge'

interface DrugCategoryBadgeProps {
  code?: string | null
  name?: string | null
}

export function DrugCategoryBadge({ code, name }: DrugCategoryBadgeProps) {
  const normalized = (code ?? '').toUpperCase()

  if (normalized === 'OB') {
    return (
      <Badge variant="drugOb" title={name ?? 'Obat Bebas'}>
        <span className="size-2 rounded-full bg-drug-ob" aria-hidden="true" />
        <span>OB</span>
      </Badge>
    )
  }

  if (normalized === 'OBT') {
    return (
      <Badge variant="drugObt" title={name ?? 'Obat Bebas Terbatas'}>
        <span className="size-2 rounded-full bg-drug-obt" aria-hidden="true" />
        <span>OBT</span>
      </Badge>
    )
  }

  if (normalized === 'OK') {
    return (
      <Badge variant="drugOk" title={name ?? 'Obat Keras'}>
        <span
          className="inline-flex size-3.5 items-center justify-center rounded-full bg-drug-ok text-[9px] font-bold text-white"
          aria-hidden="true"
        >
          K
        </span>
        <span>OK</span>
      </Badge>
    )
  }

  return <Badge variant="outline">{code || name || '—'}</Badge>
}
