import { JournalFilters } from '@/features/journal-filters'

import { useJournalFiltersModel } from '../model'

export function JournalFiltersSection() {
  const filtersModel = useJournalFiltersModel()

  return <JournalFilters {...filtersModel} />
}