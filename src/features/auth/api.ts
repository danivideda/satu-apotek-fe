import { z } from 'zod'
import type { OwnerLoginInput, PharmacyConnectInput, UserLoginInput } from '#/features/auth/schemas'
import { apiRequest } from '#/lib/api-client'

const RegisterResponseSchema = z.object({
  data: z.object({
    username: z.string(),
  }),
})

export async function checkOwnerSession(): Promise<boolean> {
  try {
    await apiRequest({ path: '/auth/owners/check' })
    return true
  } catch {
    return false
  }
}

export async function loginOwner(input: OwnerLoginInput): Promise<void> {
  await apiRequest({
    path: '/auth/owners/login',
    method: 'POST',
    payload: input,
  })
}

export async function registerOwner(input: {
  username: string
  email: string
  password: string
}): Promise<{ username: string }> {
  const result = await apiRequest({
    path: '/auth/owners/register',
    method: 'POST',
    payload: input,
    schema: RegisterResponseSchema,
  })
  return result.data
}

export async function logoutOwner(): Promise<void> {
  await apiRequest({
    path: '/auth/owners/logout',
    method: 'POST',
    csrf: 'owner',
  })
}

export async function checkPharmacySession(): Promise<boolean> {
  try {
    await apiRequest({ path: '/auth/pharmacies/check' })
    return true
  } catch {
    return false
  }
}

export async function connectPharmacy(input: PharmacyConnectInput): Promise<void> {
  await apiRequest({
    path: '/auth/pharmacies/connect',
    method: 'POST',
    payload: { code: input.code.toLowerCase() },
  })
}

export async function checkUserSession(): Promise<boolean> {
  try {
    await apiRequest({ path: '/auth/users/check' })
    return true
  } catch {
    return false
  }
}

export async function loginUser(input: UserLoginInput): Promise<void> {
  await apiRequest({
    path: '/auth/users/login',
    method: 'POST',
    payload: input,
  })
}

export async function logoutUser(): Promise<void> {
  await apiRequest({
    path: '/auth/users/logout',
    method: 'POST',
    csrf: 'user',
  })
}
