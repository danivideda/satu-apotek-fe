import { useForm } from '@tanstack/react-form'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Link, useNavigate } from '@tanstack/react-router'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '#/components/layout/page-header'
import { Button } from '#/components/ui/button'
import { Card, CardContent } from '#/components/ui/card'
import { FormField } from '#/components/ui/form-field'
import { Input } from '#/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '#/components/ui/select'
import { Switch } from '#/components/ui/switch'
import { createProduct } from '#/features/products/api'
import { productsQueryKeys, productUnitsQueryOptions } from '#/features/products/queries'
import { CreateProductFormSchema, DEFAULT_DRUG_CATEGORIES } from '#/features/products/schemas'
import { ApiError } from '#/lib/api-client'
import { t } from '#/lib/i18n/index'

export function ProductCreateView() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { data: units = [] } = useQuery(productUnitsQueryOptions)

  const mutation = useMutation({
    mutationFn: createProduct,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: productsQueryKeys.all })
      toast.success(t('products.productCreated'))
      await navigate({ to: '/app/dashboard/master-produk' })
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
      name: '',
      sku: '',
      barcode: '',
      category_id: '',
      base_unit_id: '',
      min_stock: '0',
      base_sell_price: '0',
      is_active: true,
    },
    validators: {
      onSubmit: CreateProductFormSchema,
    },
    onSubmit: async ({ value }) => {
      await mutation.mutateAsync({
        name: value.name.trim(),
        sku: value.sku.trim(),
        barcode: value.barcode.trim(),
        category_id: Number(value.category_id),
        base_unit_id: Number(value.base_unit_id),
        min_stock: Number(value.min_stock),
        base_sell_price: value.base_sell_price.trim() || '0',
        is_active: value.is_active,
      })
    },
  })

  return (
    <div className="space-y-6">
      <PageHeader
        title={t('products.addProductTitle')}
        description={t('products.addProductDesc')}
        actions={
          <Button variant="outline" asChild>
            <Link to="/app/dashboard/master-produk">
              <ArrowLeft className="size-4" />
              <span>{t('common.back')}</span>
            </Link>
          </Button>
        }
      />

      <Card className="max-w-2xl">
        <CardContent className="pt-6">
          <form
            className="space-y-5"
            onSubmit={(event) => {
              event.preventDefault()
              event.stopPropagation()
              void form.handleSubmit()
            }}
          >
            <form.Field name="name">
              {(field) => {
                const error = field.state.meta.errors[0]?.message
                return (
                  <FormField
                    htmlFor="product-name"
                    label={t('products.form.nameLabel')}
                    error={error}
                    required
                  >
                    <Input
                      id="product-name"
                      name={field.name}
                      placeholder={t('products.form.namePlaceholder')}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      aria-invalid={Boolean(error)}
                    />
                  </FormField>
                )
              }}
            </form.Field>

            <div className="grid gap-4 sm:grid-cols-2">
              <form.Field name="sku">
                {(field) => (
                  <FormField htmlFor="product-sku" label={t('products.form.skuLabel')}>
                    <Input
                      id="product-sku"
                      name={field.name}
                      placeholder={t('products.form.skuPlaceholder')}
                      className="font-mono"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                    />
                  </FormField>
                )}
              </form.Field>

              <form.Field name="barcode">
                {(field) => (
                  <FormField htmlFor="product-barcode" label={t('products.form.barcodeLabel')}>
                    <Input
                      id="product-barcode"
                      name={field.name}
                      placeholder={t('products.form.barcodePlaceholder')}
                      className="font-mono"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                    />
                  </FormField>
                )}
              </form.Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <form.Field name="category_id">
                {(field) => {
                  const error = field.state.meta.errors[0]?.message
                  return (
                    <FormField
                      htmlFor="product-category"
                      label={t('products.form.categoryLabel')}
                      error={error}
                      required
                    >
                      <Select
                        value={field.state.value}
                        onValueChange={(val) => field.handleChange(val)}
                      >
                        <SelectTrigger id="product-category">
                          <SelectValue placeholder={t('products.form.categoryPlaceholder')} />
                        </SelectTrigger>
                        <SelectContent>
                          {DEFAULT_DRUG_CATEGORIES.map((category) => (
                            <SelectItem key={category.id} value={String(category.id)}>
                              {category.code} — {category.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormField>
                  )
                }}
              </form.Field>

              <form.Field name="base_unit_id">
                {(field) => {
                  const error = field.state.meta.errors[0]?.message
                  return (
                    <FormField
                      htmlFor="product-base-unit"
                      label={t('products.form.baseUnitLabel')}
                      error={error}
                      required
                    >
                      <Select
                        value={field.state.value}
                        onValueChange={(val) => field.handleChange(val)}
                      >
                        <SelectTrigger id="product-base-unit">
                          <SelectValue placeholder={t('products.form.baseUnitPlaceholder')} />
                        </SelectTrigger>
                        <SelectContent>
                          {units.map((unit) => (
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
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <form.Field name="min_stock">
                {(field) => {
                  const error = field.state.meta.errors[0]?.message
                  return (
                    <FormField
                      htmlFor="product-min-stock"
                      label={t('products.form.minStockLabel')}
                      error={error}
                    >
                      <Input
                        id="product-min-stock"
                        name={field.name}
                        type="number"
                        min={0}
                        className="font-mono tabular-nums"
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        aria-invalid={Boolean(error)}
                      />
                    </FormField>
                  )
                }}
              </form.Field>

              <form.Field name="base_sell_price">
                {(field) => {
                  const error = field.state.meta.errors[0]?.message
                  return (
                    <FormField
                      htmlFor="product-base-price"
                      label={t('products.form.baseSellPriceLabel')}
                      error={error}
                    >
                      <Input
                        id="product-base-price"
                        name={field.name}
                        type="number"
                        min={0}
                        placeholder={t('products.form.baseSellPricePlaceholder')}
                        className="font-mono tabular-nums"
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        aria-invalid={Boolean(error)}
                      />
                    </FormField>
                  )
                }}
              </form.Field>
            </div>

            <form.Field name="is_active">
              {(field) => (
                <div className="flex items-center justify-between rounded-surface border border-border bg-muted/30 p-4">
                  <div className="space-y-0.5">
                    <label
                      htmlFor="product-active-switch"
                      className="text-sm font-medium text-foreground"
                    >
                      {t('products.form.isActiveLabel')}
                    </label>
                    <p className="text-xs text-muted-foreground">
                      {t('products.form.isActiveDesc')}
                    </p>
                  </div>
                  <Switch
                    id="product-active-switch"
                    checked={field.state.value}
                    onCheckedChange={(checked) => field.handleChange(checked)}
                  />
                </div>
              )}
            </form.Field>

            <div className="flex items-center justify-end gap-3 border-t border-border pt-4">
              <Button variant="outline" asChild>
                <Link to="/app/dashboard/master-produk">{t('common.cancel')}</Link>
              </Button>
              <Button type="submit" disabled={mutation.isPending}>
                {mutation.isPending ? <Loader2 className="size-4 animate-spin" /> : null}
                <span>{t('products.form.submit')}</span>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
