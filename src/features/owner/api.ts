import { z } from 'zod'
import {
  type CreatePharmacyInput,
  type OwnerProfile,
  OwnerProfileSchema,
  type PharmacyCode,
  PharmacyCodeSchema,
  type PharmacyDetail,
  PharmacyDetailSchema,
  type PharmacySummary,
  PharmacySummarySchema,
} from '#/features/owner/schemas'
import { ApiError, apiRequest } from '#/lib/api-client'

const OwnerProfileResponseSchema = z.object({
  data: OwnerProfileSchema,
})

const PharmaciesResponseSchema = z.object({
  data: z
    .array(PharmacySummarySchema)
    .nullable()
    .transform((items) => items ?? []),
})

const PharmacyDetailResponseSchema = z.object({
  data: PharmacyDetailSchema,
})

const PharmacyCodeResponseSchema = z.object({
  data: PharmacyCodeSchema,
})

const CreatedPharmacyResponseSchema = z.object({
  data: z.object({
    app_id: z.string(),
    name: z.string(),
  }),
})

const CreatedUserResponseSchema = z.object({
  data: z.object({
    username: z.string(),
  }),
})

export async function fetchOwnerProfile(): Promise<OwnerProfile> {
  const response = await apiRequest({
    path: '/owner/profile',
    schema: OwnerProfileResponseSchema,
  })
  return response.data
}

export async function fetchOwnerPharmacies(): Promise<PharmacySummary[]> {
  const response = await apiRequest({
    path: '/owner/pharmacies',
    schema: PharmaciesResponseSchema,
  })
  return response.data
}

export async function fetchPharmacyDetail(appId: string): Promise<PharmacyDetail> {
  const response = await apiRequest({
    path: `/owner/pharmacies/${appId}`,
    schema: PharmacyDetailResponseSchema,
  })
  return response.data
}

export async function fetchPharmacyCode(appId: string): Promise<PharmacyCode | null> {
  try {
    const response = await apiRequest({
      path: `/owner/pharmacies/${appId}/code`,
      schema: PharmacyCodeResponseSchema,
    })
    return response.data
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return null
    }
    throw error
  }
}

export async function createPharmacy(
  input: CreatePharmacyInput,
): Promise<{ app_id: string; name: string }> {
  const response = await apiRequest({
    path: '/owner/pharmacies/create',
    method: 'POST',
    payload: input,
    csrf: 'owner',
    schema: CreatedPharmacyResponseSchema,
  })
  return response.data
}

export async function generatePharmacyCode(appId: string): Promise<PharmacyCode> {
  const response = await apiRequest({
    path: `/owner/pharmacies/${appId}/code/create`,
    method: 'POST',
    csrf: 'owner',
    schema: PharmacyCodeResponseSchema,
  })
  return response.data
}

export async function createStaffUser(input: {
  username: string
  password: string
  app_id: string
}): Promise<{ username: string }> {
  const response = await apiRequest({
    path: '/owner/users/create',
    method: 'POST',
    payload: input,
    csrf: 'owner',
    schema: CreatedUserResponseSchema,
  })
  return response.data
}
