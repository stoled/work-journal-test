import { useDeferredValue } from 'react'
import { useShallow } from 'zustand/react/shallow'

import { useJournalEntriesQuery } from '@/entities/journal-entry'
import { useJournalFiltersStore } from '@/features/journal-filters'
import { useWorkTypesQuery } from '@/entities/work-type'

export function useJournalEntriesResource() {
  const { selectedDate, sortDirection } = useJournalFiltersStore(
    useShallow((state) => ({
      selectedDate: state.selectedDate,
      sortDirection: state.sortDirection,
    })),
  )

  const deferredSelectedDate = useDeferredValue(selectedDate)
  const deferredSortDirection = useDeferredValue(sortDirection)

  return useJournalEntriesQuery({
    performedAt: deferredSelectedDate || undefined,
    sort: deferredSortDirection,
  })
}

export function useWorkTypesResource() {
  return useWorkTypesQuery()
}