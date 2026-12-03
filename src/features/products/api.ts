import { z } from 'zod'
import {
  type CreateUnitInput,
  type PaginationMeta,
  PaginationMetaSchema,
  type ProductItem,
  ProductItemSchema,
  type ProductUnit,
  ProductUnitSchema,
} from '#/features/products/schemas'
import { ApiError, apiRequest } from '#/lib/api-client'

const ProductsListResponseSchema = z.object({
  data: z
    .array(ProductItemSchema)
    .nullable()
    .transform((items) => items ?? []),
  meta: PaginationMetaSchema,
})

const ProductUnitsResponseSchema = z.object({
  data: z
    .array(ProductUnitSchema)
    .nullable()
    .transform((items) => items ?? []),
})

const CreatedUnitResponseSchema = z.object({
  data: ProductUnitSchema,
})

export interface ProductListResult {
  items: ProductItem[]
  meta: PaginationMeta
}

export async function fetchProducts(page: number, size: number): Promise<ProductListResult> {
  try {
    const response = await apiRequest({
      path: `/user/products?page=${page}&size=${size}`,
      schema: ProductsListResponseSchema,
    })
    return {
      items: response.data,
      meta: response.meta,
    }
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return {
        items: [],
        meta: {
          page,
          size,
          total: 0,
          total_pages: 0,
          has_next: false,
          has_prev: false,
        },
      }
    }
    throw error
  }
}

export async function fetchProductUnits(): Promise<ProductUnit[]> {
  const response = await apiRequest({
    path: '/user/products/units',
    schema: ProductUnitsResponseSchema,
  })
  return response.data
}

export interface CreateProductPayload {
  name: string
  sku: string
  barcode: string
  category_id: number
  base_unit_id: number
  min_stock: number
  base_sell_price: string
  is_active: boolean
}

export async function createProduct(payload: CreateProductPayload): Promise<void> {
  await apiRequest({
    path: '/user/products/create',
    method: 'POST',
    payload,
    csrf: 'user',
  })
}

export async function createProductUnit(payload: CreateUnitInput): Promise<ProductUnit> {
  const response = await apiRequest({
    path: '/user/products/units/create',
    method: 'POST',
    payload: {
      name: payload.name.trim(),
      label: payload.label.trim().toUpperCase(),
    },
    csrf: 'user',
    schema: CreatedUnitResponseSchema,
  })
  return response.data
}

export async function createProductConversion(
  productId: number,
  payload: { unit_id: number; quantity_in_base_unit: number },
): Promise<void> {
  await apiRequest({
    path: `/user/products/${productId}/conversions/create`,
    method: 'POST',
    payload,
    csrf: 'user',
  })
}
