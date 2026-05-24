import { useShallow } from 'zustand/react/shallow'

import { useJournalPageStore } from './journal-page.store'
import { useJournalPageActions } from './use-journal-page-actions'
import { useWorkTypesResource } from './use-journal-page-resources'

export function useEditJournalEntryModel() {
  const { editingEntry, isSubmitting, stopEditing } = useJournalPageStore(
    useShallow((state) => ({
      editingEntry: state.editingEntry,
      isSubmitting: state.isSubmitting,
      stopEditing: state.stopEditing,
    })),
  )

  const workTypesQuery = useWorkTypesResource()
  const { handleEditSubmit } = useJournalPageActions()

  return {
    workTypes: workTypesQuery.data ?? [],
    editingEntry,
    isEditDialogOpen: Boolean(editingEntry),
    isSubmitting,
    onOpenChange: (open: boolean) => {
      if (!open) {
        stopEditing()
      }
    },
    onSubmit: handleEditSubmit,
    onCancel: stopEditing,
  }
}