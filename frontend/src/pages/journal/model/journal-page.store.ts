import { create } from 'zustand'

import type { JournalEntry } from '@/entities/journal-entry'
import type { WorkTypeOption } from '@/entities/work-type'
import type { SortDirection } from '@/shared/lib/sort-direction'

type JournalPageState = {
  selectedDate: string
  sortDirection: SortDirection
  entries: JournalEntry[]
  workTypes: WorkTypeOption[]
  editingEntry: JournalEntry | null
  isEntriesLoading: boolean
  isWorkTypesLoading: boolean
  isSubmitting: boolean
  deletingEntryId: number | null
  entriesError: string | null
  workTypesError: string | null
  submitError: string | null
  feedbackMessage: string | null
}

type JournalPageActions = {
  setSelectedDate: (value: string) => void
  toggleSortDirection: () => void
  resetSelectedDate: () => void
  setEntries: (entries: JournalEntry[]) => void
  setWorkTypes: (workTypes: WorkTypeOption[]) => void
  setEditingEntry: (entry: JournalEntry | null) => void
  setIsEntriesLoading: (value: boolean) => void
  setIsWorkTypesLoading: (value: boolean) => void
  setIsSubmitting: (value: boolean) => void
  setDeletingEntryId: (value: number | null) => void
  setEntriesError: (value: string | null) => void
  setWorkTypesError: (value: string | null) => void
  setSubmitError: (value: string | null) => void
  setFeedbackMessage: (value: string | null) => void
  startEditing: (entry: JournalEntry) => void
  stopEditing: () => void
}

type JournalPageStore = JournalPageState & JournalPageActions

const initialState: JournalPageState = {
  selectedDate: '',
  sortDirection: 'desc',
  entries: [],
  workTypes: [],
  editingEntry: null,
  isEntriesLoading: true,
  isWorkTypesLoading: true,
  isSubmitting: false,
  deletingEntryId: null,
  entriesError: null,
  workTypesError: null,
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
  setEntries: (entries) => set({ entries }),
  setWorkTypes: (workTypes) => set({ workTypes }),
  setEditingEntry: (editingEntry) => set({ editingEntry }),
  setIsEntriesLoading: (isEntriesLoading) => set({ isEntriesLoading }),
  setIsWorkTypesLoading: (isWorkTypesLoading) => set({ isWorkTypesLoading }),
  setIsSubmitting: (isSubmitting) => set({ isSubmitting }),
  setDeletingEntryId: (deletingEntryId) => set({ deletingEntryId }),
  setEntriesError: (entriesError) => set({ entriesError }),
  setWorkTypesError: (workTypesError) => set({ workTypesError }),
  setSubmitError: (submitError) => set({ submitError }),
  setFeedbackMessage: (feedbackMessage) => set({ feedbackMessage }),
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