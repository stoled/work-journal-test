import { useShallow } from 'zustand/react/shallow'

import {
	useJournalEntryManagementActions,
	useJournalEntryManagementStore,
} from '@/features/journal-entry-management'

export function useEditJournalEntryDialog() {
	const { editingEntry, isSubmitting, stopEditing } = useJournalEntryManagementStore(
		useShallow((state) => ({
			editingEntry: state.editingEntry,
			isSubmitting: state.isSubmitting,
			stopEditing: state.stopEditing,
		})),
	)

	const { handleEditSubmit } = useJournalEntryManagementActions()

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