import { useShallow } from 'zustand/react/shallow'

import { dateFilterSchema } from './date-filter.schema'
import { getErrorMessage } from './get-error-message'
import { useJournalPageStore } from './journal-page.store'
import { useJournalEntriesResource, useWorkTypesResource } from './use-journal-page-resources'

export function useJournalPageStatus() {
  const { selectedDate, feedbackMessage } = useJournalPageStore(
    useShallow((state) => ({
      selectedDate: state.selectedDate,
      feedbackMessage: state.feedbackMessage,
    })),
  )

  const entriesQuery = useJournalEntriesResource()
  const workTypesQuery = useWorkTypesResource()
  const parsedDate = dateFilterSchema.safeParse({ selectedDate })
  const pageErrors = [
    getErrorMessage(workTypesQuery.error, 'Не удалось загрузить справочник видов работ'),
    getErrorMessage(entriesQuery.error, 'Не удалось загрузить список записей'),
  ].filter((error): error is string => Boolean(error))

  return {
    feedbackMessage,
    pageErrors,
    isDateValid: parsedDate.success,
  }
}