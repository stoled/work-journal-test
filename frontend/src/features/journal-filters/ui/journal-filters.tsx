import { Filter } from 'lucide-react'

import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card'

import { useJournalFilters } from '../model/use-journal-filters'
import { DateFilterControls } from './date-filter-controls'
import { SortDirectionButton } from './sort-direction-button'

export function JournalFilters() {
  const { selectedDate, sortDirection, onDateChange, onResetDate, onToggleSort } =
    useJournalFilters()

  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Filter size={14} />
          Фильтры
        </CardTitle>
      </CardHeader>

      <CardContent className="flex items-center justify-between gap-4 flex-wrap">
        <DateFilterControls
          selectedDate={selectedDate}
          onDateChange={onDateChange}
          onResetDate={onResetDate}
        />

        <SortDirectionButton sortDirection={sortDirection} onToggleSort={onToggleSort} />
      </CardContent>
    </Card>
  )
}
