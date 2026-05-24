import { create } from 'zustand'

import type { SortDirection } from '@/shared/lib/sort-direction'

type JournalFiltersState = {
  selectedDate: string
  sortDirection: SortDirection
}

type JournalFiltersActions = {
  setSelectedDate: (value: string) => void
  toggleSortDirection: () => void
  resetSelectedDate: () => void
}

type JournalFiltersStore = JournalFiltersState & JournalFiltersActions

export const useJournalFiltersStore = create<JournalFiltersStore>((set) => ({
  selectedDate: '',
  sortDirection: 'desc',
  setSelectedDate: (selectedDate) => set({ selectedDate }),
  toggleSortDirection: () =>
    set((state) => ({
      sortDirection: state.sortDirection === 'desc' ? 'asc' : 'desc',
    })),
  resetSelectedDate: () => set({ selectedDate: '' }),
}))