import { useDeferredValue } from 'react'
import { useShallow } from 'zustand/react/shallow'

import { useJournalEntriesQuery } from '@/entities/journal-entry'

import { dateFilterSchema } from './date-filter.schema'
import { useJournalFiltersStore } from './journal-filters.store'

export function useJournalFilters() {
  const { selectedDate, sortDirection } = useJournalFiltersStore(
    useShallow((state) => ({
      selectedDate: state.selectedDate,
      sortDirection: state.sortDirection,
    })),
  )

  const { setSelectedDate, resetSelectedDate, toggleSortDirection } = useJournalFiltersStore(
    useShallow((state) => ({
      setSelectedDate: state.setSelectedDate,
      resetSelectedDate: state.resetSelectedDate,
      toggleSortDirection: state.toggleSortDirection,
    })),
  )

  const deferredSelectedDate = useDeferredValue(selectedDate)
  const deferredSortDirection = useDeferredValue(sortDirection)
  const entriesQuery = useJournalEntriesQuery({
    performedAt: deferredSelectedDate || undefined,
    sort: deferredSortDirection,
  })
  const parsedDate = dateFilterSchema.safeParse({ selectedDate })

  return {
    selectedDate,
    sortDirection,
    isLoading: entriesQuery.isPending || entriesQuery.isFetching,
    resultsCount: entriesQuery.data?.length ?? 0,
    isDateValid: parsedDate.success,
    onDateChange: setSelectedDate,
    onResetDate: resetSelectedDate,
    onToggleSort: toggleSortDirection,
  }
}