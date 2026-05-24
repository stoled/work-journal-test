import { JournalFilters } from '@/features/journal-filters'

import { useJournalPage } from '../model/use-journal-page'

export function JournalFiltersSection() {
  const {
    selectedDate,
    sortDirection,
    entries,
    isEntriesLoading,
    isDateValid,
    setSelectedDate,
    resetSelectedDate,
    toggleSortDirection,
  } = useJournalPage()

  return (
    <JournalFilters
      selectedDate={selectedDate}
      sortDirection={sortDirection}
      isDateValid={isDateValid}
      resultsCount={entries.length}
      isLoading={isEntriesLoading}
      onDateChange={setSelectedDate}
      onResetDate={resetSelectedDate}
      onToggleSort={toggleSortDirection}
    />
  )
}