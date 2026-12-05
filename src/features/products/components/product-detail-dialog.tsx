import { useForm } from '@tanstack/react-form'
import { useMutation, useQuery } from '@tanstack/react-query'
import { ArrowRightLeft, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '#/components/ui/dialog'
import { FormField } from '#/components/ui/form-field'
import { Input } from '#/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '#/components/ui/select'
import { Separator } from '#/components/ui/separator'
import { createProductConversion } from '#/features/products/api'
import { DrugCategoryBadge } from '#/features/products/components/drug-category-badge'
import { productUnitsQueryOptions } from '#/features/products/queries'
import { CreateConversionFormSchema, type ProductItem } from '#/features/products/schemas'
import { ApiError } from '#/lib/api-client'
import { formatRupiah } from '#/lib/format'
import { t } from '#/lib/i18n/index'

interface ProductDetailDialogProps {
  product: ProductItem | null
  onOpenChange: (open: boolean) => void
}

export function ProductDetailDialog({ product, onOpenChange }: ProductDetailDialogProps) {
  const { data: units = [] } = useQuery(productUnitsQueryOptions)

  const conversionMutation = useMutation({
    mutationFn: (payload: { productId: number; unitId: number; qty: number }) =>
      createProductConversion(payload.productId, {
        unit_id: payload.unitId,
        quantity_in_base_unit: payload.qty,
      }),
    onSuccess: () => {
      toast.success(t('products.detail.conversionCreated'))
      form.reset()
    },
    onError: (error) => {
      const message =
        error instanceof ApiError && error.serverMessage
          ? error.serverMessage
          : t('common.genericError')
      toast.error(message)
    },
  })

  const form = useForm({
    defaultValues: {
      unit_id: '',
      quantity_in_base_unit: '',
    },
    validators: {
      onSubmit: CreateConversionFormSchema,
    },
    onSubmit: async ({ value }) => {
      if (!product) return
      await conversionMutation.mutateAsync({
        productId: product.id,
        unitId: Number(value.unit_id),
        qty: Number(value.quantity_in_base_unit),
      })
    },
  })

  return (
    <Dialog open={product !== null} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        {product ? (
          <>
            <DialogHeader>
              <div className="flex flex-wrap items-center gap-2">
                <DialogTitle>{product.name}</DialogTitle>
                <DrugCategoryBadge code={product.category?.code} name={product.category?.name} />
                <Badge variant={product.is_active ? 'success' : 'secondary'}>
                  {product.is_active ? t('common.active') : t('common.inactive')}
                </Badge>
              </div>
              <DialogDescription>{t('products.detail.title')}</DialogDescription>
            </DialogHeader>

            <div className="grid grid-cols-2 gap-3 rounded-surface border border-border bg-muted/30 p-4 text-sm">
              <div>
                <p className="text-xs text-muted-foreground">{t('products.detail.skuLabel')}</p>
                <p className="mt-0.5 font-mono font-medium text-foreground">{product.sku || '—'}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{t('products.detail.barcodeLabel')}</p>
                <p className="mt-0.5 font-mono font-medium text-foreground">
                  {product.barcode || '—'}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{t('products.detail.priceLabel')}</p>
                <p className="mt-0.5 font-mono font-semibold text-foreground tabular-nums">
                  {formatRupiah(product.base_sell_price)}
                  {product.base_unit?.label ? ` / ${product.base_unit.label}` : ''}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">
                  {t('products.detail.minStockLabel')}
                </p>
                <p className="mt-0.5 font-mono font-medium text-foreground tabular-nums">
                  {product.min_stock} {product.base_unit?.label ?? ''}
                </p>
              </div>
            </div>

            <Separator />

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <ArrowRightLeft className="size-4 text-primary" />
                <div>
                  <h4 className="text-sm font-semibold text-foreground">
                    {t('products.detail.conversionsTitle')}
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    {t('products.detail.conversionsDesc')}
                  </p>
                </div>
              </div>

              <form
                className="grid gap-3 sm:grid-cols-2"
                onSubmit={(event) => {
                  event.preventDefault()
                  event.stopPropagation()
                  void form.handleSubmit()
                }}
              >
                <form.Field name="unit_id">
                  {(field) => {
                    const error = field.state.meta.errors[0]?.message
                    return (
                      <FormField
                        htmlFor="conversion-unit-id"
                        label={t('products.detail.conversionUnitLabel')}
                        error={error}
                        required
                      >
                        <Select
                          value={field.state.value}
                          onValueChange={(val) => field.handleChange(val)}
                        >
                          <SelectTrigger id="conversion-unit-id">
                            <SelectValue placeholder={t('products.form.baseUnitPlaceholder')} />
                          </SelectTrigger>
                          <SelectContent>
                            {units
                              .filter((unit) => unit.id !== product.base_unit?.id)
                              .map((unit) => (
                                <SelectItem key={unit.id} value={String(unit.id)}>
                                  {unit.name} ({unit.label})
                                </SelectItem>
                              ))}
                          </SelectContent>
                        </Select>
                      </FormField>
                    )
                  }}
                </form.Field>

                <form.Field name="quantity_in_base_unit">
                  {(field) => {
                    const error = field.state.meta.errors[0]?.message
                    return (
                      <FormField
                        htmlFor="conversion-qty"
                        label={t('products.detail.conversionQtyLabel')}
                        error={error}
                        required
                      >
                        <Input
                          id="conversion-qty"
                          name={field.name}
                          type="number"
                          min={1}
                          placeholder={t('products.detail.conversionQtyPlaceholder')}
                          value={field.state.value}
                          onBlur={field.handleBlur}
                          onChange={(e) => field.handleChange(e.target.value)}
                          aria-invalid={Boolean(error)}
                        />
                      </FormField>
                    )
                  }}
                </form.Field>

                <DialogFooter className="sm:col-span-2">
                  <Button variant="outline" onClick={() => onOpenChange(false)}>
                    {t('common.close')}
                  </Button>
                  <Button type="submit" disabled={conversionMutation.isPending}>
                    {conversionMutation.isPending ? (
                      <Loader2 className="size-4 animate-spin" />
                    ) : null}
                    <span>{t('products.detail.addConversion')}</span>
                  </Button>
                </DialogFooter>
              </form>
            </div>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  )
}
