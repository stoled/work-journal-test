import { create } from 'zustand'

import type { JournalEntry } from '@/entities/journal-entry'
import type { SortDirection } from '@/shared/lib/sort-direction'

type JournalPageState = {
  selectedDate: string
  sortDirection: SortDirection
  editingEntry: JournalEntry | null
  isCreateEntryDialogOpen: boolean
  isSubmitting: boolean
  deletingEntryId: number | null
  submitError: string | null
  feedbackMessage: string | null
}

type JournalPageActions = {
  setSelectedDate: (value: string) => void
  toggleSortDirection: () => void
  resetSelectedDate: () => void
  setCreateEntryDialogOpen: (value: boolean) => void
  setIsSubmitting: (value: boolean) => void
  setDeletingEntryId: (value: number | null) => void
  setSubmitError: (value: string | null) => void
  setFeedbackMessage: (value: string | null) => void
  startCreating: () => void
  stopCreating: () => void
  startEditing: (entry: JournalEntry) => void
  stopEditing: () => void
}

type JournalPageStore = JournalPageState & JournalPageActions

const initialState: JournalPageState = {
  selectedDate: '',
  sortDirection: 'desc',
  editingEntry: null,
  isCreateEntryDialogOpen: false,
  isSubmitting: false,
  deletingEntryId: null,
  submitError: null,
  feedbackMessage: null,
}

export const useJournalPageStore = create<JournalPageStore>((set) => ({
  ...initialState,
  setSelectedDate: (selectedDate) => set({ selectedDate }),
  toggleSortDirection: () =>
    set((state) => ({
      sortDirection: state.sortDirection === 'desc' ? 'asc' : 'desc',
    })),
  resetSelectedDate: () => set({ selectedDate: '' }),
  setCreateEntryDialogOpen: (isCreateEntryDialogOpen) => set({ isCreateEntryDialogOpen }),
  setIsSubmitting: (isSubmitting) => set({ isSubmitting }),
  setDeletingEntryId: (deletingEntryId) => set({ deletingEntryId }),
  setSubmitError: (submitError) => set({ submitError }),
  setFeedbackMessage: (feedbackMessage) => set({ feedbackMessage }),
  startCreating: () =>
    set({
      editingEntry: null,
      isCreateEntryDialogOpen: true,
      submitError: null,
      feedbackMessage: null,
    }),
  stopCreating: () =>
    set({
      isCreateEntryDialogOpen: false,
      submitError: null,
    }),
  startEditing: (editingEntry) =>
    set({
      editingEntry,
      submitError: null,
      feedbackMessage: null,
    }),
  stopEditing: () =>
    set({
      editingEntry: null,
      submitError: null,
    }),
}))