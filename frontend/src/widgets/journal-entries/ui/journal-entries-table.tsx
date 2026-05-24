import type { JournalEntry } from '@/entities/journal-entry'
import { Button } from '@/shared/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card'

import { EmptyState } from './empty-state'
import { JournalEntryCard } from './journal-entry-card'

type JournalEntriesTableProps = {
  entries: JournalEntry[]
  isLoading: boolean
  totalEntries: number
  hasMore: boolean | undefined
  isLoadingMore: boolean
  editingEntryId: number | null
  deletingEntryId: number | null
  workTypeLabels: Record<string, string>
  onLoadMore: () => void
  onEdit: (entry: JournalEntry) => void
  onDelete: (entry: JournalEntry) => void
}

export function JournalEntriesTable({
  entries,
  isLoading,
  totalEntries,
  hasMore,
  isLoadingMore,
  editingEntryId: _editingEntryId,
  deletingEntryId,
  workTypeLabels,
  onLoadMore,
  onEdit,
  onDelete,
}: JournalEntriesTableProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Записи журнала</CardTitle>
      </CardHeader>

      <CardContent>
        {isLoading ? (
          <EmptyState message="Загружаем журнал работ из backend..." />
        ) : entries.length === 0 ? (
          <EmptyState message="Записей пока нет. Добавьте первую запись через кнопку создания." />
        ) : (
          <div className="grid gap-4">
            {entries.map((entry) => (
              <JournalEntryCard
                key={entry.id}
                entry={entry}
                deletingEntryId={deletingEntryId}
                workTypeLabel={workTypeLabels[entry.workType] ?? entry.workType}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}

            <div className="flex flex-col gap-3 rounded-xl border border-dashed border-border bg-muted/10 px-4 py-4 text-sm">
              <div className="text-muted-foreground">
                Показано {entries.length} из {totalEntries} записей.
              </div>

              {hasMore ? (
                <div>
                  <Button type="button" variant="outline" onClick={onLoadMore} disabled={isLoadingMore}>
                    {isLoadingMore ? 'Загружаем ещё...' : 'Показать ещё'}
                  </Button>
                </div>
              ) : null}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
