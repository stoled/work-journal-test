import { useInfiniteQuery, useMutation, useQueryClient } from '@tanstack/react-query'

import { apiRequest } from '@/shared/api/http'

import type {
  JournalEntriesQuery,
  JournalEntriesPage,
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

  if (query.offset !== undefined) {
    searchParams.set('offset', String(query.offset))
  }

  if (query.limit !== undefined) {
    searchParams.set('limit', String(query.limit))
  }

  const suffix = searchParams.toString()

  return apiRequest<JournalEntriesPage>(`/journal-entries${suffix ? `?${suffix}` : ''}`)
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
  list: (query: Pick<JournalEntriesQuery, 'performedAt' | 'sort'>) =>
    ['journal-entries', query] as const,
}

export function useInfiniteJournalEntriesQuery(
  query: Pick<JournalEntriesQuery, 'performedAt' | 'sort'>,
  pageSize: number,
) {
  return useInfiniteQuery({
    queryKey: [...journalEntriesQueryKey.list(query), pageSize],
    initialPageParam: 0,
    queryFn: ({ pageParam }) =>
      getJournalEntries({
        ...query,
        offset: pageParam,
        limit: pageSize,
      }),
    getNextPageParam: (lastPage, allPages) => {
      const loadedCount = allPages.reduce((sum, page) => sum + page.items.length, 0)

      return loadedCount < lastPage.total ? loadedCount : undefined
    },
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