import { Pencil, Trash2 } from 'lucide-react'

import type { JournalEntry } from '@/entities/journal-entry'
import { Button } from '@/shared/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card'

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
  editingEntryId,
  deletingEntryId,
  workTypeLabels,
  onEdit,
  onDelete,
}: JournalEntriesTableProps) {
  return (
    <Card className="min-w-0">
      <CardHeader>
        <CardTitle>Записи журнала</CardTitle>
        <CardDescription>
          Таблица и карточки используют одни и те же данные, чтобы список был удобен и на мобильных экранах.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {isLoading ? (
          <EmptyState message="Загружаем журнал работ из backend..." />
        ) : entries.length === 0 ? (
          <EmptyState message="Записей пока нет. Добавьте первую запись через кнопку создания." />
        ) : (
          <>
            <div className="grid gap-4 xl:hidden">
              {entries.map((entry) => (
                <Card key={entry.id} size="sm" className="border border-border/60 shadow-none">
                  <CardContent className="space-y-4 py-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <div className="font-medium">{entry.performedAt}</div>
                        <div className="text-sm text-muted-foreground">
                          {workTypeLabels[entry.workType] ?? entry.workType}
                        </div>
                      </div>
                      <div className="rounded-full bg-muted px-3 py-1 text-sm font-medium">
                        {formatVolume(entry.volume)} {entry.unit}
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground">Исполнитель: {entry.performerName}</div>
                    <div className="flex flex-wrap gap-2">
                      <Button type="button" variant="outline" size="sm" onClick={() => onEdit(entry)}>
                        <Pencil size={16} />
                        Редактировать
                      </Button>
                      <Button
                        type="button"
                        variant="destructive"
                        size="sm"
                        onClick={() => onDelete(entry)}
                        disabled={deletingEntryId === entry.id}
                      >
                        <Trash2 size={16} />
                        {deletingEntryId === entry.id ? 'Удаление...' : 'Удалить'}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="hidden overflow-x-auto xl:block">
              <table className="min-w-full border-separate border-spacing-0 overflow-hidden rounded-xl border border-border bg-background text-left text-sm">
                <thead className="bg-muted/50 text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3 font-medium">Дата</th>
                    <th className="px-4 py-3 font-medium">Вид работ</th>
                    <th className="px-4 py-3 font-medium">Объем</th>
                    <th className="px-4 py-3 font-medium">Исполнитель</th>
                    <th className="px-4 py-3 font-medium">Действия</th>
                  </tr>
                </thead>
                <tbody>
                  {entries.map((entry) => (
                    <tr key={entry.id} className="border-t border-border align-middle">
                      <td className="px-4 py-3 font-medium">{entry.performedAt}</td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {workTypeLabels[entry.workType] ?? entry.workType}
                      </td>
                      <td className="px-4 py-3">
                        {formatVolume(entry.volume)} {entry.unit}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">{entry.performerName}</td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-2">
                          <Button type="button" variant="outline" size="sm" onClick={() => onEdit(entry)}>
                            <Pencil size={16} />
                            {editingEntryId === entry.id ? 'Редактируется' : 'Редактировать'}
                          </Button>
                          <Button
                            type="button"
                            variant="destructive"
                            size="sm"
                            onClick={() => onDelete(entry)}
                            disabled={deletingEntryId === entry.id}
                          >
                            <Trash2 size={16} />
                            {deletingEntryId === entry.id ? 'Удаление...' : 'Удалить'}
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="rounded-xl border border-dashed border-border bg-muted/20 px-6 py-12 text-center text-sm text-muted-foreground">
      {message}
    </div>
  )
}

function formatVolume(value: number) {
  return new Intl.NumberFormat('ru-RU', {
    maximumFractionDigits: 2,
  }).format(value)
}