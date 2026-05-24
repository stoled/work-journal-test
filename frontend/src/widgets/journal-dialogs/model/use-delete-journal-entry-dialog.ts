import { useShallow } from 'zustand/react/shallow'

import {
	useJournalEntryManagementActions,
	useJournalEntryManagementStore,
} from '@/features/journal-entry-management'

export function useDeleteJournalEntryDialog() {
	const { pendingDeleteEntry, deletingEntryId, stopDeleting } = useJournalEntryManagementStore(
		useShallow((state) => ({
			pendingDeleteEntry: state.pendingDeleteEntry,
			deletingEntryId: state.deletingEntryId,
			stopDeleting: state.stopDeleting,
		})),
	)

	const { handleDeleteConfirm } = useJournalEntryManagementActions()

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