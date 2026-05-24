import { create } from 'zustand'

import type { JournalEntry } from '@/entities/journal-entry'
import type { SortDirection } from '@/shared/lib/sort-direction'

type JournalPageState = {
  selectedDate: string
  sortDirection: SortDirection
  editingEntry: JournalEntry | null
  pendingDeleteEntry: JournalEntry | null
  isCreateEntryDialogOpen: boolean
  isSubmitting: boolean
  deletingEntryId: number | null
}

type JournalPageActions = {
  setSelectedDate: (value: string) => void
  toggleSortDirection: () => void
  resetSelectedDate: () => void
  setCreateEntryDialogOpen: (value: boolean) => void
  setIsSubmitting: (value: boolean) => void
  setDeletingEntryId: (value: number | null) => void
  startDeleting: (entry: JournalEntry) => void
  stopDeleting: () => void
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
  pendingDeleteEntry: null,
  isCreateEntryDialogOpen: false,
  isSubmitting: false,
  deletingEntryId: null,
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
  startDeleting: (pendingDeleteEntry) => set({ pendingDeleteEntry }),
  stopDeleting: () => set({ pendingDeleteEntry: null }),
  startCreating: () =>
    set({
      editingEntry: null,
      isCreateEntryDialogOpen: true,
    }),
  stopCreating: () =>
    set({
      isCreateEntryDialogOpen: false,
    }),
  startEditing: (editingEntry) =>
    set({
      editingEntry,
    }),
  stopEditing: () =>
    set({
      editingEntry: null,
    }),
}))