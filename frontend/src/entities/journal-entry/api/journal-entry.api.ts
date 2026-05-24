import { apiRequest } from '@/shared/api/http'

import type {
  JournalEntriesQuery,
  JournalEntry,
  JournalEntryPayload,
  JournalEntryUpdatePayload,
} from '../model/types'

export function getJournalEntries(query: JournalEntriesQuery) {
  const searchParams = new URLSearchParams()

  if (query.performedAt) {
    searchParams.set('performedAt', query.performedAt)
  }

  if (query.sort) {
    searchParams.set('sort', query.sort)
  }

  const suffix = searchParams.toString()

  return apiRequest<JournalEntry[]>(`/journal-entries${suffix ? `?${suffix}` : ''}`)
}

export function createJournalEntry(payload: JournalEntryPayload) {
  return apiRequest<JournalEntry>('/journal-entries', {
    method: 'POST',
    body: payload,
  })
}

export function updateJournalEntry(id: number, payload: JournalEntryUpdatePayload) {
  return apiRequest<JournalEntry>(`/journal-entries/${id}`, {
    method: 'PATCH',
    body: payload,
  })
}

export function deleteJournalEntry(id: number) {
  return apiRequest<{ success: boolean }>(`/journal-entries/${id}`, {
    method: 'DELETE',
  })
}