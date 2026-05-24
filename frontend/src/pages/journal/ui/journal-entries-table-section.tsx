import { JournalEntriesTable } from '@/entities/journal-entry'

import { useJournalPage } from '../model/use-journal-page'

export function JournalEntriesTableSection() {
  const {
    entries,
    editingEntry,
    deletingEntryId,
    isEntriesLoading,
    workTypeLabels,
    startEditing,
    handleDelete,
  } = useJournalPage()

  return (
    <JournalEntriesTable
      entries={entries}
      isLoading={isEntriesLoading}
      editingEntryId={editingEntry?.id ?? null}
      deletingEntryId={deletingEntryId}
      workTypeLabels={workTypeLabels}
      onEdit={startEditing}
      onDelete={handleDelete}
    />
  )
}