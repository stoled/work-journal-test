import { useShallow } from 'zustand/react/shallow'

import { dateFilterSchema } from './date-filter.schema'
import { useJournalPageStore } from './journal-page.store'
import { useJournalEntriesResource } from './use-journal-page-resources'

export function useJournalFiltersModel() {
  const { selectedDate, sortDirection } = useJournalPageStore(
    useShallow((state) => ({
      selectedDate: state.selectedDate,
      sortDirection: state.sortDirection,
    })),
  )

  const { setSelectedDate, resetSelectedDate, toggleSortDirection } = useJournalPageStore(
    useShallow((state) => ({
      setSelectedDate: state.setSelectedDate,
      resetSelectedDate: state.resetSelectedDate,
      toggleSortDirection: state.toggleSortDirection,
    })),
  )

  const entriesQuery = useJournalEntriesResource()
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