import { useDeferredValue, useMemo } from 'react'
import { useShallow } from 'zustand/react/shallow'

import {
  useCreateJournalEntryMutation,
  useDeleteJournalEntryMutation,
  useJournalEntriesQuery,
  useUpdateJournalEntryMutation,
} from '@/entities/journal-entry'
import type { JournalEntry } from '@/entities/journal-entry'
import { useWorkTypesQuery } from '@/entities/work-type'
import type { JournalEntryFormValues } from '@/features/journal-entry-form'

import { dateFilterSchema } from './date-filter.schema'
import { useJournalPageStore } from './journal-page.store'

export function useJournalPageData() {
  useJournalEntriesResource()
  useWorkTypesResource()
}

export function useJournalPageStatus() {
  const { selectedDate, feedbackMessage } = useJournalPageStore(
    useShallow((state) => ({
      selectedDate: state.selectedDate,
      feedbackMessage: state.feedbackMessage,
    })),
  )

  const entriesQuery = useJournalEntriesResource()
  const workTypesQuery = useWorkTypesResource()
  const parsedDate = dateFilterSchema.safeParse({ selectedDate })
  const pageErrors = [
    getErrorMessage(workTypesQuery.error, 'Не удалось загрузить справочник видов работ'),
    getErrorMessage(entriesQuery.error, 'Не удалось загрузить список записей'),
  ].filter((error): error is string => Boolean(error))

  return {
    feedbackMessage,
    pageErrors,
    isDateValid: parsedDate.success,
  }
}

export function useJournalFiltersModel() {
  const { selectedDate, sortDirection } = useJournalPageStore(
    useShallow((state) => ({
      selectedDate: state.selectedDate,
      sortDirection: state.sortDirection,
    })),
  )

  const { setSelectedDate, resetSelectedDate, toggleSortDirection } = useJournalPageStore(
    useShallow((state) => ({
      setSelectedDate: state.setSelectedDate,
      resetSelectedDate: state.resetSelectedDate,
      toggleSortDirection: state.toggleSortDirection,
    })),
  )

  const entriesQuery = useJournalEntriesResource()
  const parsedDate = dateFilterSchema.safeParse({ selectedDate })

  return {
    selectedDate,
    sortDirection,
    isLoading: entriesQuery.isPending || entriesQuery.isFetching,
    resultsCount: entriesQuery.data?.length ?? 0,
    isDateValid: parsedDate.success,
    onDateChange: setSelectedDate,
    onResetDate: resetSelectedDate,
    onToggleSort: toggleSortDirection,
  }
}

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

export function useJournalEntriesTableModel() {
  const { editingEntry, deletingEntryId, startEditing } = useJournalPageStore(
    useShallow((state) => ({
      editingEntry: state.editingEntry,
      deletingEntryId: state.deletingEntryId,
      startEditing: state.startEditing,
    })),
  )

  const entriesQuery = useJournalEntriesResource()
  const workTypesQuery = useWorkTypesResource()
  const { handleDelete } = useJournalPageActions()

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
    onDelete: handleDelete,
  }
}

export function useJournalPageActions() {
  const {
    setIsSubmitting,
    setDeletingEntryId,
    setSubmitError,
    setFeedbackMessage,
    stopCreating,
    stopEditing,
  } =
    useJournalPageStore(
      useShallow((state) => ({
        setIsSubmitting: state.setIsSubmitting,
        setDeletingEntryId: state.setDeletingEntryId,
        setSubmitError: state.setSubmitError,
        setFeedbackMessage: state.setFeedbackMessage,
        stopCreating: state.stopCreating,
        stopEditing: state.stopEditing,
      })),
    )

  const createMutation = useCreateJournalEntryMutation()
  const updateMutation = useUpdateJournalEntryMutation()
  const deleteMutation = useDeleteJournalEntryMutation()

  async function handleCreateSubmit(values: JournalEntryFormValues) {
    setIsSubmitting(true)
    setSubmitError(null)
    setFeedbackMessage(null)

    try {
      await createMutation.mutateAsync(values)
      stopCreating()
      setFeedbackMessage('Запись успешно добавлена')
    } catch (error) {
      setSubmitError(getErrorMessage(error, 'Не удалось сохранить запись'))
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleEditSubmit(values: JournalEntryFormValues) {
    const { editingEntry } = useJournalPageStore.getState()

    if (!editingEntry) {
      return
    }

    setIsSubmitting(true)
    setSubmitError(null)
    setFeedbackMessage(null)

    try {
      await updateMutation.mutateAsync({ id: editingEntry.id, payload: values })
      stopEditing()
      setFeedbackMessage('Запись успешно обновлена')
    } catch (error) {
      setSubmitError(getErrorMessage(error, 'Не удалось сохранить запись'))
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleDelete(entry: JournalEntry) {
    const { editingEntry } = useJournalPageStore.getState()

    if (!window.confirm(`Удалить запись за ${entry.performedAt}?`)) {
      return
    }

    setDeletingEntryId(entry.id)
    setSubmitError(null)
    setFeedbackMessage(null)

    try {
      await deleteMutation.mutateAsync({ id: entry.id })

      if (editingEntry?.id === entry.id) {
        stopEditing()
      }

      setFeedbackMessage('Запись удалена')
    } catch (error) {
      setSubmitError(getErrorMessage(error, 'Не удалось удалить запись'))
    } finally {
      setDeletingEntryId(null)
    }
  }

  return {
    handleCreateSubmit,
    handleEditSubmit,
    handleDelete,
  }
}

function useJournalEntriesResource() {
  const { selectedDate, sortDirection } = useJournalPageStore(
    useShallow((state) => ({
      selectedDate: state.selectedDate,
      sortDirection: state.sortDirection,
    })),
  )

  const deferredSelectedDate = useDeferredValue(selectedDate)
  const deferredSortDirection = useDeferredValue(sortDirection)

  return useJournalEntriesQuery({
    performedAt: deferredSelectedDate || undefined,
    sort: deferredSortDirection,
  })
}

function useWorkTypesResource() {
  return useWorkTypesQuery()
}

function getErrorMessage(error: unknown, fallbackMessage: string) {
  if (!error) {
    return null
  }

  return error instanceof Error ? error.message : fallbackMessage
}