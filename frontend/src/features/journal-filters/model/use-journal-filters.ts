import { useShallow } from 'zustand/react/shallow'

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

  const parsedDate = dateFilterSchema.safeParse({ selectedDate })

  return {
    selectedDate,
    sortDirection,
    isDateValid: parsedDate.success,
    onDateChange: setSelectedDate,
    onResetDate: resetSelectedDate,
    onToggleSort: toggleSortDirection,
  }
}