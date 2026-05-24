import { Filter } from 'lucide-react'

import type { SortDirection } from '@/shared/lib/sort-direction'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card'

import { DateFilterControls } from './date-filter-controls'
import { SortDirectionButton } from './sort-direction-button'

type JournalFiltersProps = {
  selectedDate: string
  sortDirection: SortDirection
  isDateValid: boolean
  resultsCount: number
  isLoading: boolean
  onDateChange: (value: string) => void
  onResetDate: () => void
  onToggleSort: () => void
}

export function JournalFilters({
  selectedDate,
  sortDirection,
  onDateChange,
  onResetDate,
  onToggleSort,
}: JournalFiltersProps) {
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
