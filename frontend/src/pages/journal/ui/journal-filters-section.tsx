import { JournalFilters } from '@/features/journal-filters'

import { useJournalFiltersModel } from '../model/use-journal-page'

export function JournalFiltersSection() {
  const filtersModel = useJournalFiltersModel()

  return <JournalFilters {...filtersModel} />
}