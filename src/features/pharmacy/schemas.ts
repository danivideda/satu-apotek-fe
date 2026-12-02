import { z } from 'zod'

export const PharmacyLandingUserSchema = z.object({
  id: z.number(),
  username: z.string(),
})

export const PharmacyLandingSchema = z.object({
  name: z.string(),
  users: z
    .array(PharmacyLandingUserSchema)
    .nullable()
    .transform((items) => items ?? []),
})

export type PharmacyLanding = z.infer<typeof PharmacyLandingSchema>

export const UserProfileSchema = z.object({
  ID: z.number().optional(),
  Username: z.string().optional(),
  PharmacyID: z.number().optional(),
  id: z.number().optional(),
  username: z.string().optional(),
})

export interface NormalizedUserProfile {
  id: number
  username: string
}

export function normalizeUserProfile(
  raw: z.infer<typeof UserProfileSchema>,
): NormalizedUserProfile {
  return {
    id: raw.ID ?? raw.id ?? 0,
    username: raw.Username ?? raw.username ?? 'Staf',
  }
}
