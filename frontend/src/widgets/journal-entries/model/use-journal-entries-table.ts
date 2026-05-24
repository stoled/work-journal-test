import { useMemo } from 'react'
import { useDeferredValue, useEffect, useRef } from 'react'
import { useShallow } from 'zustand/react/shallow'

import { useInfiniteJournalEntriesQuery } from '@/entities/journal-entry'
import { useWorkTypesQuery } from '@/entities/work-type'
import { useJournalEntryManagementStore } from '@/features/journal-entry-management'
import { useJournalFiltersStore } from '@/features/journal-filters'
import { getErrorMessage } from '@/shared/lib/get-error-message'
import { showJournalPageLoadErrorToast } from '@/shared/lib/journal-toast'

const JOURNAL_ENTRIES_PAGE_SIZE = 50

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
	const entriesQuery = useInfiniteJournalEntriesQuery({
		performedAt: deferredSelectedDate || undefined,
		sort: deferredSortDirection,
	}, JOURNAL_ENTRIES_PAGE_SIZE)
	const workTypesQuery = useWorkTypesQuery()
	const lastErrorSignatureRef = useRef('')
	const entries = useMemo(
		() => entriesQuery.data?.pages.flatMap((page) => page.items) ?? [],
		[entriesQuery.data],
	)
	const totalEntries = entriesQuery.data?.pages[0]?.total ?? 0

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
		entries,
		isLoading: entries.length === 0 && (entriesQuery.isPending || entriesQuery.isFetching),
		totalEntries,
		hasMore: entriesQuery.hasNextPage,
		isLoadingMore: entriesQuery.isFetchingNextPage,
		editingEntryId: editingEntry?.id ?? null,
		deletingEntryId,
		workTypeLabels,
		onLoadMore: () => void entriesQuery.fetchNextPage(),
		onEdit: startEditing,
		onDelete: startDeleting,
	}
}