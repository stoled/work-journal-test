import { useShallow } from 'zustand/react/shallow'

import {
  useCreateJournalEntryMutation,
  useDeleteJournalEntryMutation,
  type JournalEntry,
  type JournalEntryFormValues,
  useUpdateJournalEntryMutation,
} from '@/entities/journal-entry'

import { getErrorMessage } from './get-error-message'
import { useJournalPageStore } from './journal-page.store'

export function useJournalPageActions() {
  const {
    setIsSubmitting,
    setDeletingEntryId,
    setSubmitError,
    setFeedbackMessage,
    stopCreating,
    stopEditing,
  } = useJournalPageStore(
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