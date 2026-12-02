import { createFileRoute } from '@tanstack/react-router'
import { ProductsView } from '#/features/products/components/products-view'
import { productsListQueryOptions, productUnitsQueryOptions } from '#/features/products/queries'

export const Route = createFileRoute('/app/dashboard/master-produk/')({
  loader: async ({ context }) => {
    await Promise.all([
      context.queryClient.prefetchQuery(productsListQueryOptions(1, 20)),
      context.queryClient.prefetchQuery(productUnitsQueryOptions),
    ])
  },
  component: ProductsView,
})
