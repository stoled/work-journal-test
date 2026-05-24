import { Filter, SlidersHorizontal } from 'lucide-react'

import type { SortDirection } from '@/shared/lib/sort-direction'
import { Button } from '@/shared/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card'
import { DatePicker } from '@/shared/ui/date-picker'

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
  isDateValid,
  resultsCount,
  isLoading,
  onDateChange,
  onResetDate,
  onToggleSort,
}: JournalFiltersProps) {
  return (
    <Card>
      <CardHeader>
        <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
          <Filter size={14} />
          Фильтры
        </p>
        <div className="space-y-2">
          <CardTitle className="flex items-center gap-2">
            <SlidersHorizontal size={20} />
            Список журнала
          </CardTitle>
          <CardDescription>
            Фильтр по дате и сортировка сразу влияют на список записей из backend API.
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <label className="grid gap-2 text-sm font-medium text-foreground">
          <span>Дата выполнения</span>
          <DatePicker
            value={selectedDate}
            onChange={onDateChange}
            placeholder="Выберите дату фильтра"
          />
        </label>

        <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
          <span className="rounded-full bg-background px-3 py-1 ring-1 ring-border">
            {isDateValid ? 'Формат даты корректен' : 'Ожидается YYYY-MM-DD'}
          </span>
          <span className="rounded-full bg-background px-3 py-1 ring-1 ring-border">
            {isLoading ? 'Обновление списка...' : `Записей: ${resultsCount}`}
          </span>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button type="button" variant="outline" onClick={onToggleSort}>
            Сортировка: {sortDirection === 'desc' ? 'сначала новые' : 'сначала старые'}
          </Button>
          <Button type="button" variant="ghost" onClick={onResetDate}>
            Сбросить дату
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}