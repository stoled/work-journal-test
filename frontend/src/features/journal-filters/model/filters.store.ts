import { create } from 'zustand'

type SortDirection = 'asc' | 'desc'

type JournalFiltersState = {
  selectedDate: string
  sortDirection: SortDirection
  setSelectedDate: (selectedDate: string) => void
  toggleSortDirection: () => void
}

export const useJournalFiltersStore = create<JournalFiltersState>((set) => ({
  selectedDate: '',
  sortDirection: 'desc',
  setSelectedDate: (selectedDate) => set({ selectedDate }),
  toggleSortDirection: () =>
    set((state) => ({
      sortDirection: state.sortDirection === 'desc' ? 'asc' : 'desc',
    })),
}))