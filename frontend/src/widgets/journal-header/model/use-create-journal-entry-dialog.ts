import { useShallow } from 'zustand/react/shallow'

import {
	useJournalEntryManagementActions,
	useJournalEntryManagementStore,
} from '@/features/journal-entry-management'

export function useCreateJournalEntryDialog() {
	const { isCreateEntryDialogOpen, isSubmitting, startCreating, stopCreating } =
		useJournalEntryManagementStore(
			useShallow((state) => ({
				isCreateEntryDialogOpen: state.isCreateEntryDialogOpen,
				isSubmitting: state.isSubmitting,
				startCreating: state.startCreating,
				stopCreating: state.stopCreating,
			})),
		)

	const { handleCreateSubmit } = useJournalEntryManagementActions()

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