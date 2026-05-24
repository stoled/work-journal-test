import { useDeferredValue } from 'react'
import { useShallow } from 'zustand/react/shallow'

import { useJournalEntriesQuery } from '@/entities/journal-entry'
import { useWorkTypesQuery } from '@/entities/work-type'

import { useJournalPageStore } from './journal-page.store'

export function useJournalEntriesResource() {
  const { selectedDate, sortDirection } = useJournalPageStore(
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