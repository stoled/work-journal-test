import { useMemo } from 'react'
import { useShallow } from 'zustand/react/shallow'

import { useJournalPageStore } from './journal-page.store'
import { useJournalEntriesResource, useWorkTypesResource } from './use-journal-page-resources'

export function useJournalEntriesTableModel() {
  const { editingEntry, deletingEntryId, startDeleting, startEditing } = useJournalPageStore(
    useShallow((state) => ({
      editingEntry: state.editingEntry,
      deletingEntryId: state.deletingEntryId,
      startDeleting: state.startDeleting,
      startEditing: state.startEditing,
    })),
  )

  const entriesQuery = useJournalEntriesResource()
  const workTypesQuery = useWorkTypesResource()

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
    onDelete: startDeleting,
  }
}