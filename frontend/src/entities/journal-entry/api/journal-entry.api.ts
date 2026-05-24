import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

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

export const journalEntriesQueryKey = {
  all: ['journal-entries'] as const,
  list: (query: JournalEntriesQuery) => ['journal-entries', query] as const,
}

export function useJournalEntriesQuery(query: JournalEntriesQuery) {
  return useQuery({
    queryKey: journalEntriesQueryKey.list(query),
    queryFn: () => getJournalEntries(query),
  })
}

export function useCreateJournalEntryMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createJournalEntry,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: journalEntriesQueryKey.all })
    },
  })
}

export function useUpdateJournalEntryMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: JournalEntryUpdatePayload }) =>
      updateJournalEntry(id, payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: journalEntriesQueryKey.all })
    },
  })
}

export function useDeleteJournalEntryMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id }: { id: number }) => deleteJournalEntry(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: journalEntriesQueryKey.all })
    },
  })
}