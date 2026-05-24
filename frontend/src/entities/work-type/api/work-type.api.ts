import { apiRequest } from '@/shared/api/http'

import type { WorkTypeOption } from '../model/types'

export function getWorkTypes() {
  return apiRequest<WorkTypeOption[]>('/work-types')
}