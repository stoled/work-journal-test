import { useShallow } from 'zustand/react/shallow'

import { useJournalPageStore } from './journal-page.store'
import { useJournalPageActions } from './use-journal-page-actions'

export function useCreateJournalEntryModel() {
  const { isCreateEntryDialogOpen, isSubmitting, startCreating, stopCreating } = useJournalPageStore(
    useShallow((state) => ({
      isCreateEntryDialogOpen: state.isCreateEntryDialogOpen,
      isSubmitting: state.isSubmitting,
      startCreating: state.startCreating,
      stopCreating: state.stopCreating,
    })),
  )

  const { handleCreateSubmit } = useJournalPageActions()

  return {
    isCreateEntryDialogOpen,
    isSubmitting,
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