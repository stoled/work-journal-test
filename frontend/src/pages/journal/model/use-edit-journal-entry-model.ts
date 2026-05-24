import { useShallow } from 'zustand/react/shallow'

import { useJournalPageStore } from './journal-page.store'
import { useJournalPageActions } from './use-journal-page-actions'
import { useWorkTypesResource } from './use-journal-page-resources'

export function useEditJournalEntryModel() {
  const { editingEntry, isSubmitting, submitError, stopEditing } = useJournalPageStore(
    useShallow((state) => ({
      editingEntry: state.editingEntry,
      isSubmitting: state.isSubmitting,
      submitError: state.submitError,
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
    submitError,
    onOpenChange: (open: boolean) => {
      if (!open) {
        stopEditing()
      }
    },
    onSubmit: handleEditSubmit,
    onCancel: stopEditing,
  }
}