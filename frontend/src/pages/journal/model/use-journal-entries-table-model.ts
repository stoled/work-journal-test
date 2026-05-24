import { useMemo } from 'react'
import { useShallow } from 'zustand/react/shallow'

import { useJournalPageStore } from './journal-page.store'
import { useJournalPageActions } from './use-journal-page-actions'
import { useJournalEntriesResource, useWorkTypesResource } from './use-journal-page-resources'

export function useJournalEntriesTableModel() {
  const { editingEntry, deletingEntryId, startEditing } = useJournalPageStore(
    useShallow((state) => ({
      editingEntry: state.editingEntry,
      deletingEntryId: state.deletingEntryId,
      startEditing: state.startEditing,
    })),
  )

  const entriesQuery = useJournalEntriesResource()
  const workTypesQuery = useWorkTypesResource()
  const { handleDelete } = useJournalPageActions()

  const workTypeLabels = useMemo(
    () =>
      Object.fromEntries(
        (workTypesQuery.data ?? []).map((workType) => [workType.value, workType.label]),
      ),
    [workTypesQuery.data],
  )

  return {
    entries: entriesQuery.data ?? [],
    isLoading: entriesQuery.isPending || entriesQuery.isFetching,
    editingEntryId: editingEntry?.id ?? null,
    deletingEntryId,
    workTypeLabels,
    onEdit: startEditing,
    onDelete: handleDelete,
  }
}