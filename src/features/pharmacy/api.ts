import { z } from 'zod'
import {
  type NormalizedUserProfile,
  normalizeUserProfile,
  type PharmacyLanding,
  PharmacyLandingSchema,
  UserProfileSchema,
} from '#/features/pharmacy/schemas'
import { apiRequest } from '#/lib/api-client'

const PharmacyLandingResponseSchema = z.object({
  data: PharmacyLandingSchema,
})

const UserProfileResponseSchema = z.object({
  data: z.object({
    userAuthCtx: UserProfileSchema,
  }),
})

export async function fetchPharmacyLanding(): Promise<PharmacyLanding> {
  const response = await apiRequest({
    path: '/pharmacy/landing',
    schema: PharmacyLandingResponseSchema,
  })
  return response.data
}

export async function fetchUserProfile(): Promise<NormalizedUserProfile> {
  const response = await apiRequest({
    path: '/user/users/profile',
    schema: UserProfileResponseSchema,
  })
  return normalizeUserProfile(response.data.userAuthCtx)
}
