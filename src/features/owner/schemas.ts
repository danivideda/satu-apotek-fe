import { z } from 'zod'
import { t } from '#/lib/i18n/index'

const ALPHANUM_SPACE_REGEX = /^[a-zA-Z0-9 ]+$/

export const OwnerProfileSchema = z.object({
  id: z.number(),
  email: z.string(),
  username: z.string(),
  created_at: z.string().optional(),
  updated_at: z.string().optional(),
})

export type OwnerProfile = z.infer<typeof OwnerProfileSchema>

export const PharmacySummarySchema = z.object({
  app_id: z.string(),
  name: z.string(),
  address: z.string().nullable().optional(),
})

export type PharmacySummary = z.infer<typeof PharmacySummarySchema>

export const StaffUserSchema = z.object({
  id: z.number().optional(),
  username: z.string(),
})

export type StaffUser = z.infer<typeof StaffUserSchema>

export const PharmacyDetailSchema = PharmacySummarySchema.extend({
  created_at: z.string().optional(),
  updated_at: z.string().optional(),
  users: z
    .array(StaffUserSchema)
    .nullable()
    .transform((users) => users ?? []),
})

export type PharmacyDetail = z.infer<typeof PharmacyDetailSchema>

export const PharmacyCodeSchema = z.object({
  code: z.string(),
  expires_at: z.string(),
})

export type PharmacyCode = z.infer<typeof PharmacyCodeSchema>

export const CreatePharmacySchema = z.object({
  apotek_name: z
    .string()
    .trim()
    .min(1, 'Nama apotek wajib diisi.')
    .max(100, 'Nama apotek maksimal 100 karakter.')
    .regex(ALPHANUM_SPACE_REGEX, t('owner.pharmacyNameHint')),
})

export type CreatePharmacyInput = z.infer<typeof CreatePharmacySchema>

export const CreateStaffUserSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3, t('auth.validation.usernameMin'))
    .max(20, t('auth.validation.usernameMax'))
    .regex(/^[a-zA-Z0-9]+$/, t('auth.validation.usernameAlphanum')),
  password: z
    .string()
    .min(6, t('auth.validation.passwordMin'))
    .max(64, t('auth.validation.passwordMax'))
    .regex(/^\S+$/, t('auth.validation.passwordNoSpaces')),
})

export type CreateStaffUserInput = z.infer<typeof CreateStaffUserSchema>
