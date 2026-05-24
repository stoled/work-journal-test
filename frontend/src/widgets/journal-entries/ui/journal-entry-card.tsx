import { Pencil, Trash2 } from 'lucide-react'

import type { JournalEntry } from '@/entities/journal-entry'
import { formatHumanDate } from '@/shared/lib/date'
import { Button } from '@/shared/ui/button'
import { Card, CardContent } from '@/shared/ui/card'

type JournalEntryCardProps = {
  entry: JournalEntry
  deletingEntryId: number | null
  workTypeLabel: string
  onEdit: (entry: JournalEntry) => void
  onDelete: (entry: JournalEntry) => void
}

export function JournalEntryCard({
  entry,
  deletingEntryId,
  workTypeLabel,
  onEdit,
  onDelete,
}: JournalEntryCardProps) {
  return (
    <Card>
      <CardContent className="flex flex-col gap-2">
        <div className="font-semibold">{workTypeLabel}</div>

        <div>Дата выполнения: {formatHumanDate(entry.performedAt)}</div>

        <div>
          Объём работ: {formatVolume(entry.volume)} {entry.unit}
        </div>

        <div>Исполнитель: {entry.performerName}</div>

        <div className="flex flex-wrap gap-2 justify-between">
          <Button type="button" variant="outline" onClick={() => onEdit(entry)}>
            <Pencil size={16} />
            Редактировать
          </Button>

          <Button
            type="button"
            variant="destructive"
            onClick={() => onDelete(entry)}
            disabled={deletingEntryId === entry.id}
          >
            <Trash2 size={16} />
            {deletingEntryId === entry.id ? 'Удаление...' : 'Удалить'}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

function formatVolume(value: number) {
  return new Intl.NumberFormat('ru-RU', {
    maximumFractionDigits: 2,
  }).format(value)
}