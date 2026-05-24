import type { SortDirection } from '@/shared/lib/sort-direction'

export function getSortDirectionLabel(sortDirection: SortDirection) {
  return sortDirection === 'desc' ? 'Сортировка: сначала новые' : 'Сортировка: сначала старые'
}