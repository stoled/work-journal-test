import { useJournalEntriesResource, useWorkTypesResource } from './use-journal-page-resources'

export function useJournalPageData() {
  useJournalEntriesResource()
  useWorkTypesResource()
}