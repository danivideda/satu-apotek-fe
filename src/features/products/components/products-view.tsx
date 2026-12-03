import { useForm } from '@tanstack/react-form'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import {
  type ColumnDef,
  flexRender,
  rowPaginationFeature,
  tableFeatures,
  useTable,
} from '@tanstack/react-table'
import { ChevronLeft, ChevronRight, Layers, Loader2, Package, Plus, Ruler } from 'lucide-react'
import { useMemo, useState } from 'react'
import { toast } from 'sonner'
import { PageHeader } from '#/components/layout/page-header'
import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '#/components/ui/dialog'
import { EmptyState, Skeleton } from '#/components/ui/empty-state'
import { FormField } from '#/components/ui/form-field'
import { Input } from '#/components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '#/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '#/components/ui/tabs'
import { createProductUnit } from '#/features/products/api'
import { DrugCategoryBadge } from '#/features/products/components/drug-category-badge'
import { ProductDetailDialog } from '#/features/products/components/product-detail-dialog'
import {
  productsListQueryOptions,
  productsQueryKeys,
  productUnitsQueryOptions,
} from '#/features/products/queries'
import { CreateUnitSchema, type ProductItem } from '#/features/products/schemas'
import { ApiError } from '#/lib/api-client'
import { formatRupiah } from '#/lib/format'
import { t } from '#/lib/i18n/index'

const DEFAULT_PAGE_SIZE = 20

const productTableFeatures = tableFeatures({
  rowPaginationFeature,
})

export function ProductsView() {
  const [page, setPage] = useState(1)
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null)

  const {
    data: productList,
    isPending: isProductsPending,
    isError: isProductsError,
    isFetching: isProductsFetching,
    refetch: refetchProducts,
  } = useQuery(productsListQueryOptions(page, DEFAULT_PAGE_SIZE))

  const columns = useMemo<ColumnDef<typeof productTableFeatures, ProductItem>[]>(
    () => [
      {
        accessorKey: 'name',
        header: () => t('products.columns.name'),
        cell: ({ row }) => (
          <div className="min-w-[180px]">
            <p className="font-medium text-foreground">{row.original.name}</p>
            {row.original.barcode ? (
              <p className="font-mono text-xs text-muted-foreground">{row.original.barcode}</p>
            ) : null}
          </div>
        ),
      },
      {
        accessorKey: 'sku',
        header: () => t('products.columns.sku'),
        cell: ({ row }) => (
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
            {row.original.sku || '—'}
          </code>
        ),
      },
      {
        id: 'category',
        header: () => t('products.columns.category'),
        cell: ({ row }) => (
          <DrugCategoryBadge
            code={row.original.category?.code}
            name={row.original.category?.name}
          />
        ),
      },
      {
        id: 'unit',
        header: () => t('products.columns.unit'),
        cell: ({ row }) => (
          <span className="text-sm text-foreground">
            {row.original.base_unit?.name ?? '—'}{' '}
            {row.original.base_unit?.label ? (
              <span className="font-mono text-xs text-muted-foreground">
                ({row.original.base_unit.label})
              </span>
            ) : null}
          </span>
        ),
      },
      {
        accessorKey: 'min_stock',
        header: () => t('products.columns.minStock'),
        cell: ({ row }) => (
          <span className="font-mono text-sm tabular-nums text-foreground">
            {row.original.min_stock}
          </span>
        ),
      },
      {
        accessorKey: 'base_sell_price',
        header: () => t('products.columns.price'),
        cell: ({ row }) => (
          <span className="font-mono text-sm font-medium tabular-nums text-foreground">
            {formatRupiah(row.original.base_sell_price)}
          </span>
        ),
      },
      {
        accessorKey: 'is_active',
        header: () => t('products.columns.status'),
        cell: ({ row }) => (
          <Badge variant={row.original.is_active ? 'success' : 'secondary'}>
            {row.original.is_active ? t('common.active') : t('common.inactive')}
          </Badge>
        ),
      },
    ],
    [],
  )

  const tableData = productList?.items ?? []
  const meta = productList?.meta

  const table = useTable<typeof productTableFeatures, ProductItem>({
    features: productTableFeatures,
    data: tableData,
    columns,
    manualPagination: true,
    pageCount: meta?.total_pages ?? 0,
  })

  return (
    <div className="space-y-6">
      <PageHeader
        title={t('products.title')}
        description={t('products.desc')}
        actions={
          <Button asChild>
            <Link to="/app/dashboard/master-produk/add">
              <Plus className="size-4" />
              <span>{t('products.addProduct')}</span>
            </Link>
          </Button>
        }
      />

      <Tabs defaultValue="products">
        <TabsList>
          <TabsTrigger value="products">
            <Package className="size-4" />
            <span>{t('products.tabProducts')}</span>
          </TabsTrigger>
          <TabsTrigger value="units">
            <Ruler className="size-4" />
            <span>{t('products.tabUnits')}</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="products" className="space-y-4">
          {isProductsPending ? (
            <div className="space-y-2">
              <Skeleton className="h-11 w-full" />
              <Skeleton className="h-64 w-full rounded-xl" />
            </div>
          ) : isProductsError ? (
            <EmptyState
              icon={<Package className="size-5" />}
              title={t('common.genericError')}
              description={t('products.desc')}
              action={
                <Button variant="outline" onClick={() => void refetchProducts()}>
                  {t('common.retry')}
                </Button>
              }
            />
          ) : tableData.length === 0 ? (
            <EmptyState
              icon={<Package className="size-5" />}
              title={t('products.emptyTitle')}
              description={t('products.emptyDesc')}
              action={
                <Button asChild>
                  <Link to="/app/dashboard/master-produk/add">
                    <Plus className="size-4" />
                    <span>{t('products.addProduct')}</span>
                  </Link>
                </Button>
              }
            />
          ) : (
            <div className="space-y-4">
              <div className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
                <Table>
                  <TableHeader>
                    {table.getHeaderGroups().map((headerGroup) => (
                      <TableRow key={headerGroup.id}>
                        {headerGroup.headers.map((header) => (
                          <TableHead key={header.id}>
                            {header.isPlaceholder
                              ? null
                              : flexRender(header.column.columnDef.header, header.getContext())}
                          </TableHead>
                        ))}
                      </TableRow>
                    ))}
                  </TableHeader>
                  <TableBody>
                    {table.getRowModel().rows.map((row) => (
                      <TableRow
                        key={row.id}
                        className="cursor-pointer"
                        onClick={() => setSelectedProduct(row.original)}
                      >
                        {row.getAllCells().map((cell) => (
                          <TableCell key={cell.id}>
                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                          </TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {meta ? (
                <div className="flex flex-col items-center justify-between gap-3 text-sm sm:flex-row">
                  <p className="text-muted-foreground tabular-nums">
                    {t('common.totalItems', { count: meta.total })} —{' '}
                    {t('common.pageOf', {
                      page: meta.page,
                      total: Math.max(1, meta.total_pages),
                    })}
                  </p>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={!meta.has_prev || isProductsFetching}
                      onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                    >
                      <ChevronLeft className="size-4" />
                      <span>{t('common.previous')}</span>
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={!meta.has_next || isProductsFetching}
                      onClick={() => setPage((prev) => prev + 1)}
                    >
                      <span>{t('common.next')}</span>
                      <ChevronRight className="size-4" />
                    </Button>
                  </div>
                </div>
              ) : null}
            </div>
          )}
        </TabsContent>

        <TabsContent value="units">
          <ProductUnitsPanel />
        </TabsContent>
      </Tabs>

      <ProductDetailDialog
        product={selectedProduct}
        onOpenChange={(open) => {
          if (!open) setSelectedProduct(null)
        }}
      />
    </div>
  )
}

function ProductUnitsPanel() {
  const { data: units = [], isPending, isError, refetch } = useQuery(productUnitsQueryOptions)

  if (isPending) {
    return <Skeleton className="h-56 w-full rounded-xl" />
  }

  if (isError) {
    return (
      <EmptyState
        icon={<Layers className="size-5" />}
        title={t('common.genericError')}
        description={t('products.units.desc')}
        action={
          <Button variant="outline" onClick={() => void refetch()}>
            {t('common.retry')}
          </Button>
        }
      />
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-sm text-muted-foreground">{t('products.units.desc')}</p>
        <CreateUnitDialog />
      </div>

      {units.length === 0 ? (
        <EmptyState
          icon={<Ruler className="size-5" />}
          title={t('products.units.emptyTitle')}
          description={t('products.units.emptyDesc')}
          action={<CreateUnitDialog />}
        />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {units.map((unit) => (
            <div
              key={unit.id}
              className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3.5 shadow-xs"
            >
              <span className="font-medium text-foreground">{unit.name}</span>
              <code className="rounded bg-secondary px-2 py-0.5 font-mono text-xs font-semibold text-secondary-foreground">
                {unit.label}
              </code>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function CreateUnitDialog() {
  const [open, setOpen] = useState(false)
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: createProductUnit,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: productsQueryKeys.units })
      toast.success(t('products.units.unitCreated'))
      setOpen(false)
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
      name: '',
      label: '',
    },
    validators: {
      onSubmit: CreateUnitSchema,
    },
    onSubmit: async ({ value }) => {
      await mutation.mutateAsync(value)
    },
  })

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Plus className="size-4" />
          <span>{t('products.units.addUnit')}</span>
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('products.units.addUnitTitle')}</DialogTitle>
          <DialogDescription>{t('products.units.addUnitDesc')}</DialogDescription>
        </DialogHeader>

        <form
          className="space-y-4"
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
                  htmlFor="unit-name"
                  label={t('products.units.nameLabel')}
                  error={error}
                  required
                >
                  <Input
                    id="unit-name"
                    name={field.name}
                    placeholder={t('products.units.namePlaceholder')}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    aria-invalid={Boolean(error)}
                  />
                </FormField>
              )
            }}
          </form.Field>

          <form.Field name="label">
            {(field) => {
              const error = field.state.meta.errors[0]?.message
              return (
                <FormField
                  htmlFor="unit-label"
                  label={t('products.units.labelLabel')}
                  error={error}
                  required
                >
                  <Input
                    id="unit-label"
                    name={field.name}
                    placeholder={t('products.units.labelPlaceholder')}
                    className="font-mono uppercase"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    aria-invalid={Boolean(error)}
                  />
                </FormField>
              )
            }}
          </form.Field>

          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              {t('common.cancel')}
            </Button>
            <Button type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? <Loader2 className="size-4 animate-spin" /> : null}
              <span>{t('products.units.addUnit')}</span>
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
