import type { JournalEntry } from '@/entities/journal-entry'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card'

import { EmptyState } from './empty-state'
import { JournalEntryCard } from './journal-entry-card'

type JournalEntriesTableProps = {
  entries: JournalEntry[]
  isLoading: boolean
  editingEntryId: number | null
  deletingEntryId: number | null
  workTypeLabels: Record<string, string>
  onEdit: (entry: JournalEntry) => void
  onDelete: (entry: JournalEntry) => void
}

export function JournalEntriesTable({
  entries,
  isLoading,
  editingEntryId: _editingEntryId,
  deletingEntryId,
  workTypeLabels,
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
          </div>
        )}
      </CardContent>
    </Card>
  )
}
