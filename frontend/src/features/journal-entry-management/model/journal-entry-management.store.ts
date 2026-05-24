import { create } from 'zustand'

import type { JournalEntry } from '@/entities/journal-entry'

type JournalEntryManagementState = {
  editingEntry: JournalEntry | null
  pendingDeleteEntry: JournalEntry | null
  isCreateEntryDialogOpen: boolean
  isSubmitting: boolean
  deletingEntryId: number | null
}

type JournalEntryManagementActions = {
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

type JournalEntryManagementStore = JournalEntryManagementState & JournalEntryManagementActions

const initialState: JournalEntryManagementState = {
  editingEntry: null,
  pendingDeleteEntry: null,
  isCreateEntryDialogOpen: false,
  isSubmitting: false,
  deletingEntryId: null,
}

export const useJournalEntryManagementStore = create<JournalEntryManagementStore>((set) => ({
  ...initialState,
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