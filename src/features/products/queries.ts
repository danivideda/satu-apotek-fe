import { keepPreviousData, queryOptions } from '@tanstack/react-query'
import { fetchProducts, fetchProductUnits } from '#/features/products/api'

export const productsQueryKeys = {
  all: ['products'] as const,
  list: (page: number, size: number) => ['products', 'list', { page, size }] as const,
  units: ['products', 'units'] as const,
}

export function productsListQueryOptions(page: number, size: number) {
  return queryOptions({
    queryKey: productsQueryKeys.list(page, size),
    queryFn: () => fetchProducts(page, size),
    placeholderData: keepPreviousData,
  })
}

export const productUnitsQueryOptions = queryOptions({
  queryKey: productsQueryKeys.units,
  queryFn: fetchProductUnits,
})
