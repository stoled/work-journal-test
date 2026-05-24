import { startTransition, useDeferredValue, useEffect, useMemo } from 'react'
import { useShallow } from 'zustand/react/shallow'

import {
  createJournalEntry,
  deleteJournalEntry,
  getJournalEntries,
  updateJournalEntry,
} from '@/entities/journal-entry'
import type { JournalEntry } from '@/entities/journal-entry'
import { getWorkTypes } from '@/entities/work-type'
import type { JournalEntryFormValues } from '@/features/journal-entry-form'

import { dateFilterSchema } from './date-filter.schema'
import { useJournalPageStore } from './journal-page.store'

export function useJournalPageData() {
  const {
    selectedDate,
    sortDirection,
    setEntries,
    setWorkTypes,
    setIsEntriesLoading,
    setIsWorkTypesLoading,
    setEntriesError,
    setWorkTypesError,
  } = useJournalPageStore(
    useShallow((state) => ({
      selectedDate: state.selectedDate,
      sortDirection: state.sortDirection,
      setEntries: state.setEntries,
      setWorkTypes: state.setWorkTypes,
      setIsEntriesLoading: state.setIsEntriesLoading,
      setIsWorkTypesLoading: state.setIsWorkTypesLoading,
      setEntriesError: state.setEntriesError,
      setWorkTypesError: state.setWorkTypesError,
    })),
  )

  const deferredSelectedDate = useDeferredValue(selectedDate)
  const deferredSortDirection = useDeferredValue(sortDirection)

  useEffect(() => {
    let ignore = false

    async function loadWorkTypes() {
      setIsWorkTypesLoading(true)
      setWorkTypesError(null)

      try {
        const data = await getWorkTypes()

        if (!ignore) {
          setWorkTypes(data)
        }
      } catch (error) {
        if (!ignore) {
          setWorkTypesError(getErrorMessage(error, 'Не удалось загрузить справочник видов работ'))
        }
      } finally {
        if (!ignore) {
          setIsWorkTypesLoading(false)
        }
      }
    }

    void loadWorkTypes()

    return () => {
      ignore = true
    }
  }, [setIsWorkTypesLoading, setWorkTypesError, setWorkTypes])

  useEffect(() => {
    let ignore = false

    async function loadEntries() {
      setIsEntriesLoading(true)
      setEntriesError(null)

      try {
        const data = await getJournalEntries({
          performedAt: deferredSelectedDate || undefined,
          sort: deferredSortDirection,
        })

        if (!ignore) {
          startTransition(() => {
            setEntries(data)
          })
        }
      } catch (error) {
        if (!ignore) {
          setEntriesError(getErrorMessage(error, 'Не удалось загрузить список записей'))
        }
      } finally {
        if (!ignore) {
          setIsEntriesLoading(false)
        }
      }
    }

    void loadEntries()

    return () => {
      ignore = true
    }
  }, [
    deferredSelectedDate,
    deferredSortDirection,
    setEntries,
    setEntriesError,
    setIsEntriesLoading,
  ])
}

export function useJournalPageStatus() {
  const { selectedDate, feedbackMessage, entriesError, workTypesError } = useJournalPageStore(
    useShallow((state) => ({
      selectedDate: state.selectedDate,
      feedbackMessage: state.feedbackMessage,
      entriesError: state.entriesError,
      workTypesError: state.workTypesError,
    })),
  )

  const parsedDate = dateFilterSchema.safeParse({ selectedDate })
  const pageErrors = [workTypesError, entriesError].filter(
    (error): error is string => Boolean(error),
  )

  return {
    feedbackMessage,
    pageErrors,
    isDateValid: parsedDate.success,
  }
}

export function useJournalFiltersModel() {
  const { selectedDate, sortDirection, isEntriesLoading, entriesCount } = useJournalPageStore(
    useShallow((state) => ({
      selectedDate: state.selectedDate,
      sortDirection: state.sortDirection,
      isEntriesLoading: state.isEntriesLoading,
      entriesCount: state.entries.length,
    })),
  )

  const { setSelectedDate, resetSelectedDate, toggleSortDirection } = useJournalPageStore(
    useShallow((state) => ({
      setSelectedDate: state.setSelectedDate,
      resetSelectedDate: state.resetSelectedDate,
      toggleSortDirection: state.toggleSortDirection,
    })),
  )

  const parsedDate = dateFilterSchema.safeParse({ selectedDate })

  return {
    selectedDate,
    sortDirection,
    isLoading: isEntriesLoading,
    resultsCount: entriesCount,
    isDateValid: parsedDate.success,
    onDateChange: setSelectedDate,
    onResetDate: resetSelectedDate,
    onToggleSort: toggleSortDirection,
  }
}

export function useJournalEntryFormModel() {
  const { workTypes, editingEntry, isSubmitting, submitError, stopEditing } = useJournalPageStore(
    useShallow((state) => ({
      workTypes: state.workTypes,
      editingEntry: state.editingEntry,
      isSubmitting: state.isSubmitting,
      submitError: state.submitError,
      stopEditing: state.stopEditing,
    })),
  )

  const { handleSubmit } = useJournalPageActions()

  return {
    workTypes,
    editingEntry,
    isSubmitting,
    submitError,
    onSubmit: handleSubmit,
    onCancelEdit: stopEditing,
  }
}

export function useJournalEntriesTableModel() {
  const { entries, editingEntry, deletingEntryId, isEntriesLoading, workTypes, startEditing } =
    useJournalPageStore(
      useShallow((state) => ({
        entries: state.entries,
        editingEntry: state.editingEntry,
        deletingEntryId: state.deletingEntryId,
        isEntriesLoading: state.isEntriesLoading,
        workTypes: state.workTypes,
        startEditing: state.startEditing,
      })),
    )

  const { handleDelete } = useJournalPageActions()

  const workTypeLabels = useMemo(
    () => Object.fromEntries(workTypes.map((workType) => [workType.value, workType.label])),
    [workTypes],
  )

  return {
    entries,
    isLoading: isEntriesLoading,
    editingEntryId: editingEntry?.id ?? null,
    deletingEntryId,
    workTypeLabels,
    onEdit: startEditing,
    onDelete: handleDelete,
  }
}

export function useJournalPageActions() {
  const {
    setEntries,
    setIsSubmitting,
    setDeletingEntryId,
    setSubmitError,
    setFeedbackMessage,
    stopEditing,
  } = useJournalPageStore(
    useShallow((state) => ({
      setEntries: state.setEntries,
      setIsSubmitting: state.setIsSubmitting,
      setDeletingEntryId: state.setDeletingEntryId,
      setSubmitError: state.setSubmitError,
      setFeedbackMessage: state.setFeedbackMessage,
      stopEditing: state.stopEditing,
    })),
  )

  async function refreshEntries() {
    const { selectedDate, sortDirection } = useJournalPageStore.getState()
    const data = await getJournalEntries({
      performedAt: selectedDate || undefined,
      sort: sortDirection,
    })

    startTransition(() => {
      setEntries(data)
    })
  }

  async function handleSubmit(values: JournalEntryFormValues) {
    const { editingEntry } = useJournalPageStore.getState()

    setIsSubmitting(true)
    setSubmitError(null)
    setFeedbackMessage(null)

    try {
      if (editingEntry) {
        await updateJournalEntry(editingEntry.id, values)
        stopEditing()
        setFeedbackMessage('Запись успешно обновлена')
      } else {
        await createJournalEntry(values)
        setFeedbackMessage('Запись успешно добавлена')
      }

      await refreshEntries()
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
      await deleteJournalEntry(entry.id)

      if (editingEntry?.id === entry.id) {
        stopEditing()
      }

      setFeedbackMessage('Запись удалена')
      await refreshEntries()
    } catch (error) {
      setSubmitError(getErrorMessage(error, 'Не удалось удалить запись'))
    } finally {
      setDeletingEntryId(null)
    }
  }

  return {
    handleSubmit,
    handleDelete,
  }
}

function getErrorMessage(error: unknown, fallbackMessage: string) {
  return error instanceof Error ? error.message : fallbackMessage
}