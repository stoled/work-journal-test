import { useMemo } from 'react'
import { useDeferredValue, useEffect, useRef } from 'react'
import { useShallow } from 'zustand/react/shallow'

import { useJournalEntriesQuery } from '@/entities/journal-entry'
import { useWorkTypesQuery } from '@/entities/work-type'
import { useJournalEntryManagementStore } from '@/features/journal-entry-management'
import { useJournalFiltersStore } from '@/features/journal-filters'
import { getErrorMessage } from '@/shared/lib/get-error-message'
import { showJournalPageLoadErrorToast } from '@/shared/lib/journal-toast'

export function useJournalEntriesTable() {
	const { editingEntry, deletingEntryId, startDeleting, startEditing } =
		useJournalEntryManagementStore(
			useShallow((state) => ({
				editingEntry: state.editingEntry,
				deletingEntryId: state.deletingEntryId,
				startDeleting: state.startDeleting,
				startEditing: state.startEditing,
			})),
		)

	const { selectedDate, sortDirection } = useJournalFiltersStore(
		useShallow((state) => ({
			selectedDate: state.selectedDate,
			sortDirection: state.sortDirection,
		})),
	)

	const deferredSelectedDate = useDeferredValue(selectedDate)
	const deferredSortDirection = useDeferredValue(sortDirection)
	const entriesQuery = useJournalEntriesQuery({
		performedAt: deferredSelectedDate || undefined,
		sort: deferredSortDirection,
	})
	const workTypesQuery = useWorkTypesQuery()
	const lastErrorSignatureRef = useRef('')

	useEffect(() => {
		const pageErrors = [
			getErrorMessage(entriesQuery.error, 'Не удалось загрузить список записей'),
		].filter((error): error is string => Boolean(error))
		const signature = pageErrors.join('|')

		if (!signature || signature === lastErrorSignatureRef.current) {
			return
		}

		lastErrorSignatureRef.current = signature

		showJournalPageLoadErrorToast(pageErrors)
	}, [entriesQuery.error])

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