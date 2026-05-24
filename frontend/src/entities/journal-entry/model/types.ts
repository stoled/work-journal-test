import type { SortDirection } from '@/shared/lib/sort-direction'

export type JournalEntry = {
  id: number
  performedAt: string
  workType: string
  volume: number
  unit: string
  performerName: string
  createdAt: string
  updatedAt: string
}

export type JournalEntriesQuery = {
  performedAt?: string
  sort?: SortDirection
}

export type JournalEntryPayload = {
  performedAt: string
  workType: string
  volume: number
  unit: string
  performerName: string
}

export type JournalEntryUpdatePayload = Partial<JournalEntryPayload>

export type JournalEntryFormValues = JournalEntryPayload

export type JournalEntryFormState = {
  performedAt: string
  workType: string
  volume: string
  unit: string
  performerName: string
}