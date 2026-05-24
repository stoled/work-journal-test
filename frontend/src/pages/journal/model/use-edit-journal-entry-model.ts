import { useShallow } from 'zustand/react/shallow'

import { useJournalPageStore } from './journal-page.store'
import { useJournalPageActions } from './use-journal-page-actions'

export function useEditJournalEntryModel() {
  const { editingEntry, isSubmitting, stopEditing } = useJournalPageStore(
    useShallow((state) => ({
      editingEntry: state.editingEntry,
      isSubmitting: state.isSubmitting,
      stopEditing: state.stopEditing,
    })),
  )

  const { handleEditSubmit } = useJournalPageActions()

  return {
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