import { useShallow } from 'zustand/react/shallow'

import {
  useCreateJournalEntryMutation,
  useDeleteJournalEntryMutation,
  type JournalEntryFormValues,
  useUpdateJournalEntryMutation,
} from '@/entities/journal-entry'
import { getErrorMessage } from '@/shared/lib/get-error-message'
import {
  showJournalEntryCreatedToast,
  showJournalEntryDeletedToast,
  showJournalEntryDeleteErrorToast,
  showJournalEntrySaveErrorToast,
  showJournalEntryUpdatedToast,
} from '@/shared/lib/journal-toast'

import { useJournalEntryManagementStore } from './journal-entry-management.store'

export function useJournalEntryManagementActions() {
  const { setIsSubmitting, setDeletingEntryId, stopCreating, stopDeleting, stopEditing } =
    useJournalEntryManagementStore(
      useShallow((state) => ({
        setIsSubmitting: state.setIsSubmitting,
        setDeletingEntryId: state.setDeletingEntryId,
        stopCreating: state.stopCreating,
        stopDeleting: state.stopDeleting,
        stopEditing: state.stopEditing,
      })),
    )

  const createMutation = useCreateJournalEntryMutation()
  const updateMutation = useUpdateJournalEntryMutation()
  const deleteMutation = useDeleteJournalEntryMutation()

  async function handleCreateSubmit(values: JournalEntryFormValues) {
    setIsSubmitting(true)

    try {
      await createMutation.mutateAsync(values)
      stopCreating()
      showJournalEntryCreatedToast()
    } catch (error) {
      showJournalEntrySaveErrorToast(getErrorMessage(error, 'Не удалось сохранить запись'))
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleEditSubmit(values: JournalEntryFormValues) {
    const { editingEntry } = useJournalEntryManagementStore.getState()

    if (!editingEntry) {
      return
    }

    setIsSubmitting(true)

    try {
      await updateMutation.mutateAsync({ id: editingEntry.id, payload: values })
      stopEditing()
      showJournalEntryUpdatedToast()
    } catch (error) {
      showJournalEntrySaveErrorToast(getErrorMessage(error, 'Не удалось сохранить запись'))
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleDeleteConfirm() {
    const { editingEntry, pendingDeleteEntry } = useJournalEntryManagementStore.getState()

    if (!pendingDeleteEntry) {
      return
    }

    setDeletingEntryId(pendingDeleteEntry.id)

    try {
      await deleteMutation.mutateAsync({ id: pendingDeleteEntry.id })

      if (editingEntry?.id === pendingDeleteEntry.id) {
        stopEditing()
      }

      showJournalEntryDeletedToast(pendingDeleteEntry.performedAt)
    } catch (error) {
      showJournalEntryDeleteErrorToast(getErrorMessage(error, 'Не удалось удалить запись'))
    } finally {
      setDeletingEntryId(null)
      stopDeleting()
    }
  }

  return {
    handleCreateSubmit,
    handleEditSubmit,
    handleDeleteConfirm,
  }
}