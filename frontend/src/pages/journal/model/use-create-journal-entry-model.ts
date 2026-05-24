import { useShallow } from 'zustand/react/shallow'

import { useJournalPageStore } from './journal-page.store'
import { useJournalPageActions } from './use-journal-page-actions'
import { useWorkTypesResource } from './use-journal-page-resources'

export function useCreateJournalEntryModel() {
  const {
    isCreateEntryDialogOpen,
    isSubmitting,
    submitError,
    startCreating,
    stopCreating,
  } = useJournalPageStore(
    useShallow((state) => ({
      isCreateEntryDialogOpen: state.isCreateEntryDialogOpen,
      isSubmitting: state.isSubmitting,
      submitError: state.submitError,
      startCreating: state.startCreating,
      stopCreating: state.stopCreating,
    })),
  )

  const workTypesQuery = useWorkTypesResource()
  const { handleCreateSubmit } = useJournalPageActions()

  return {
    workTypes: workTypesQuery.data ?? [],
    isCreateEntryDialogOpen,
    isSubmitting,
    submitError,
    onCreateClick: startCreating,
    onOpenChange: (open: boolean) => {
      if (open) {
        startCreating()
        return
      }

      stopCreating()
    },
    onSubmit: handleCreateSubmit,
    onCancel: stopCreating,
  }
}