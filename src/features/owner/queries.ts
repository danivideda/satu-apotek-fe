import { queryOptions } from '@tanstack/react-query'
import {
  fetchOwnerPharmacies,
  fetchOwnerProfile,
  fetchPharmacyCode,
  fetchPharmacyDetail,
} from '#/features/owner/api'

export const ownerQueryKeys = {
  profile: ['owner', 'profile'] as const,
  pharmacies: ['owner', 'pharmacies'] as const,
  pharmacyDetail: (appId: string) => ['owner', 'pharmacies', appId] as const,
  pharmacyCode: (appId: string) => ['owner', 'pharmacies', appId, 'code'] as const,
}

export const ownerProfileQueryOptions = queryOptions({
  queryKey: ownerQueryKeys.profile,
  queryFn: fetchOwnerProfile,
})

export const ownerPharmaciesQueryOptions = queryOptions({
  queryKey: ownerQueryKeys.pharmacies,
  queryFn: fetchOwnerPharmacies,
})

export function ownerPharmacyDetailQueryOptions(appId: string) {
  return queryOptions({
    queryKey: ownerQueryKeys.pharmacyDetail(appId),
    queryFn: () => fetchPharmacyDetail(appId),
  })
}

export function ownerPharmacyCodeQueryOptions(appId: string) {
  return queryOptions({
    queryKey: ownerQueryKeys.pharmacyCode(appId),
    queryFn: () => fetchPharmacyCode(appId),
    refetchOnWindowFocus: true,
  })
}
