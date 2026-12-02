import { z } from 'zod'
import { t } from '#/lib/i18n/index'

const ALPHANUM_REGEX = /^[a-zA-Z0-9]+$/
const NO_WHITESPACE_REGEX = /^\S+$/
const HEX_CODE_REGEX = /^[0-9a-fA-F]{6}$/

export const OwnerLoginSchema = z.object({
  email: z.string().trim().email(t('auth.validation.emailInvalid')),
  password: z
    .string()
    .min(6, t('auth.validation.passwordMin'))
    .max(64, t('auth.validation.passwordMax'))
    .regex(NO_WHITESPACE_REGEX, t('auth.validation.passwordNoSpaces')),
})

export type OwnerLoginInput = z.infer<typeof OwnerLoginSchema>

export const OwnerRegisterSchema = z
  .object({
    username: z
      .string()
      .trim()
      .min(3, t('auth.validation.usernameMin'))
      .max(20, t('auth.validation.usernameMax'))
      .regex(ALPHANUM_REGEX, t('auth.validation.usernameAlphanum')),
    email: z.string().trim().email(t('auth.validation.emailInvalid')),
    password: z
      .string()
      .min(6, t('auth.validation.passwordMin'))
      .max(64, t('auth.validation.passwordMax'))
      .regex(NO_WHITESPACE_REGEX, t('auth.validation.passwordNoSpaces')),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: t('auth.validation.passwordMismatch'),
  })

export type OwnerRegisterInput = z.infer<typeof OwnerRegisterSchema>

export const PharmacyConnectSchema = z.object({
  code: z.string().trim().regex(HEX_CODE_REGEX, t('pharmacy.connectValidation')),
})

export type PharmacyConnectInput = z.infer<typeof PharmacyConnectSchema>

export const UserLoginSchema = z.object({
  user_id: z.number().int().positive(),
  password: z.string().min(1, t('auth.validation.passwordMin')),
})

export type UserLoginInput = z.infer<typeof UserLoginSchema>
