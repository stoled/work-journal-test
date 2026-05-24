import { useShallow } from 'zustand/react/shallow'

import { useJournalPageStore } from './journal-page.store'
import { useJournalPageActions } from './use-journal-page-actions'

export function useDeleteJournalEntryModel() {
  const { pendingDeleteEntry, deletingEntryId, stopDeleting } = useJournalPageStore(
    useShallow((state) => ({
      pendingDeleteEntry: state.pendingDeleteEntry,
      deletingEntryId: state.deletingEntryId,
      stopDeleting: state.stopDeleting,
    })),
  )

  const { handleDeleteConfirm } = useJournalPageActions()

  return {
    pendingDeleteEntry,
    isDeleteDialogOpen: Boolean(pendingDeleteEntry),
    isDeleting: pendingDeleteEntry ? deletingEntryId === pendingDeleteEntry.id : false,
    onOpenChange: (open: boolean) => {
      if (!open) {
        stopDeleting()
      }
    },
    onCancel: stopDeleting,
    onConfirm: handleDeleteConfirm,
  }
}