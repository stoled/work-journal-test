import { useQuery } from '@tanstack/react-query'

import { apiRequest } from '@/shared/api/http'

import type { WorkTypeOption } from '../model/types'

export function getWorkTypes() {
  return apiRequest<WorkTypeOption[]>('/work-types')
}

export const workTypesQueryKey = ['work-types'] as const

export function useWorkTypesQuery() {
  return useQuery({
    queryKey: workTypesQueryKey,
    queryFn: getWorkTypes,
    staleTime: Number.POSITIVE_INFINITY,
  })
}