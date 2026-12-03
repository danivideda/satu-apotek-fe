import { z } from 'zod'

export const DrugCategorySchema = z.object({
  id: z.number().optional(),
  code: z.string().optional(),
  name: z.string().optional(),
})

export const BaseUnitSchema = z.object({
  id: z.number().optional(),
  label: z.string().optional(),
  name: z.string().optional(),
})

export const ProductItemSchema = z.object({
  id: z.number(),
  name: z.string(),
  sku: z.string().default(''),
  barcode: z.string().default(''),
  min_stock: z.number().default(0),
  base_sell_price: z.string().default('0'),
  is_active: z.boolean().default(true),
  category: DrugCategorySchema.nullable().optional(),
  base_unit: BaseUnitSchema.nullable().optional(),
  created_at: z.string().optional(),
  updated_at: z.string().optional(),
})

export type ProductItem = z.infer<typeof ProductItemSchema>

export const PaginationMetaSchema = z.object({
  page: z.number(),
  size: z.number(),
  total: z.number(),
  total_pages: z.number(),
  has_next: z.boolean(),
  has_prev: z.boolean(),
})

export type PaginationMeta = z.infer<typeof PaginationMetaSchema>

export const ProductUnitSchema = z.object({
  id: z.number(),
  pharmacy_id: z.number().optional(),
  label: z.string(),
  name: z.string(),
  created_at: z.string().optional(),
  updated_at: z.string().optional(),
})

export type ProductUnit = z.infer<typeof ProductUnitSchema>

export const CreateProductFormSchema = z.object({
  name: z.string().trim().min(1, 'Nama produk wajib diisi.'),
  sku: z.string().trim(),
  barcode: z.string().trim(),
  category_id: z.string().min(1, 'Pilih golongan obat.'),
  base_unit_id: z.string().min(1, 'Pilih satuan dasar.'),
  min_stock: z.string().refine(
    (val) => {
      const parsed = Number(val)
      return Number.isInteger(parsed) && parsed >= 0
    },
    { message: 'Stok minimum harus berupa angka bulat 0 atau lebih.' },
  ),
  base_sell_price: z.string().refine(
    (val) => {
      const parsed = Number(val)
      return !Number.isNaN(parsed) && parsed >= 0
    },
    { message: 'Harga jual dasar harus berupa angka valid.' },
  ),
  is_active: z.boolean(),
})

export type CreateProductFormValues = z.infer<typeof CreateProductFormSchema>

export const CreateUnitSchema = z.object({
  name: z.string().trim().min(1, 'Nama satuan wajib diisi.'),
  label: z.string().trim().min(1, 'Kode singkat wajib diisi.').max(12, 'Maksimal 12 karakter.'),
})

export type CreateUnitInput = z.infer<typeof CreateUnitSchema>

export const CreateConversionFormSchema = z.object({
  unit_id: z.string().min(1, 'Pilih satuan konversi.'),
  quantity_in_base_unit: z.string().refine(
    (val) => {
      const parsed = Number(val)
      return Number.isInteger(parsed) && parsed > 0
    },
    { message: 'Jumlah harus berupa angka bulat lebih dari 0.' },
  ),
})

export interface DrugCategoryOption {
  id: number
  code: 'OB' | 'OBT' | 'OK'
  name: string
}

export const DEFAULT_DRUG_CATEGORIES: readonly DrugCategoryOption[] = [
  { id: 1, code: 'OB', name: 'Obat Bebas' },
  { id: 2, code: 'OBT', name: 'Obat Bebas Terbatas' },
  { id: 3, code: 'OK', name: 'Obat Keras' },
] as const
