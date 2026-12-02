import { queryOptions } from '@tanstack/react-query'
import { fetchPharmacyLanding, fetchUserProfile } from '#/features/pharmacy/api'

export const pharmacyQueryKeys = {
  landing: ['pharmacy', 'landing'] as const,
  userProfile: ['user', 'profile'] as const,
}

export const pharmacyLandingQueryOptions = queryOptions({
  queryKey: pharmacyQueryKeys.landing,
  queryFn: fetchPharmacyLanding,
})

export const userProfileQueryOptions = queryOptions({
  queryKey: pharmacyQueryKeys.userProfile,
  queryFn: fetchUserProfile,
})
