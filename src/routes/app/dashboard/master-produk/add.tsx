import { createFileRoute } from '@tanstack/react-router'
import { ProductCreateView } from '#/features/products/components/product-create-view'
import { productUnitsQueryOptions } from '#/features/products/queries'
import { t } from '#/lib/i18n/index'

export const Route = createFileRoute('/app/dashboard/master-produk/add')({
  loader: async ({ context }) => {
    await context.queryClient.prefetchQuery(productUnitsQueryOptions)
    return { label: t('products.addProduct') }
  },
  component: ProductCreateView,
})
