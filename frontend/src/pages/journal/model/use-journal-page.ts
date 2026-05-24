import { startTransition, useDeferredValue, useEffect, useState } from 'react'

import {
  createJournalEntry,
  deleteJournalEntry,
  getJournalEntries,
  updateJournalEntry,
} from '@/entities/journal-entry'
import type { JournalEntry } from '@/entities/journal-entry'
import { getWorkTypes } from '@/entities/work-type'
import type { SortDirection } from '@/shared/lib/sort-direction'
import type { WorkTypeOption } from '@/entities/work-type'
import type { JournalEntryFormValues } from '@/features/journal-entry-form'

import { dateFilterSchema } from './date-filter.schema'

export function useJournalPage() {
  const [selectedDate, setSelectedDate] = useState('')
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc')
  const [entries, setEntries] = useState<JournalEntry[]>([])
  const [workTypes, setWorkTypes] = useState<WorkTypeOption[]>([])
  const [editingEntry, setEditingEntry] = useState<JournalEntry | null>(null)
  const [isEntriesLoading, setIsEntriesLoading] = useState(true)
  const [isWorkTypesLoading, setIsWorkTypesLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [deletingEntryId, setDeletingEntryId] = useState<number | null>(null)
  const [entriesError, setEntriesError] = useState<string | null>(null)
  const [workTypesError, setWorkTypesError] = useState<string | null>(null)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null)

  const deferredSelectedDate = useDeferredValue(selectedDate)
  const deferredSortDirection = useDeferredValue(sortDirection)
  const parsedDate = dateFilterSchema.safeParse({ selectedDate })

  const workTypeLabels = Object.fromEntries(
    workTypes.map((workType) => [workType.value, workType.label]),
  )

  const pageErrors = [workTypesError, entriesError].filter(
    (error): error is string => Boolean(error),
  )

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
  }, [])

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
  }, [deferredSelectedDate, deferredSortDirection])

  async function refreshEntries() {
    const data = await getJournalEntries({
      performedAt: selectedDate || undefined,
      sort: sortDirection,
    })

    startTransition(() => {
      setEntries(data)
    })
  }

  async function handleSubmit(values: JournalEntryFormValues) {
    setIsSubmitting(true)
    setSubmitError(null)
    setFeedbackMessage(null)

    try {
      if (editingEntry) {
        await updateJournalEntry(editingEntry.id, values)
        setEditingEntry(null)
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
    if (!window.confirm(`Удалить запись за ${entry.performedAt}?`)) {
      return
    }

    setDeletingEntryId(entry.id)
    setSubmitError(null)
    setFeedbackMessage(null)

    try {
      await deleteJournalEntry(entry.id)

      if (editingEntry?.id === entry.id) {
        setEditingEntry(null)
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
    selectedDate,
    sortDirection,
    entries,
    workTypes,
    editingEntry,
    isEntriesLoading,
    isWorkTypesLoading,
    isSubmitting,
    deletingEntryId,
    submitError,
    feedbackMessage,
    workTypeLabels,
    pageErrors,
    isDateValid: parsedDate.success,
    setSelectedDate,
    toggleSortDirection: () =>
      setSortDirection((current) => (current === 'desc' ? 'asc' : 'desc')),
    resetSelectedDate: () => setSelectedDate(''),
    startEditing: (entry: JournalEntry) => {
      setEditingEntry(entry)
      setSubmitError(null)
      setFeedbackMessage(null)
    },
    stopEditing: () => {
      setEditingEntry(null)
      setSubmitError(null)
    },
    handleSubmit,
    handleDelete,
  }
}

function getErrorMessage(error: unknown, fallbackMessage: string) {
  return error instanceof Error ? error.message : fallbackMessage
}