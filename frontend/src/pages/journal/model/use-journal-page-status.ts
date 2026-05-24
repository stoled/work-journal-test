import { useEffect, useRef } from 'react'
import { useShallow } from 'zustand/react/shallow'

import { dateFilterSchema } from './date-filter.schema'
import { getErrorMessage } from './get-error-message'
import { showJournalPageLoadErrorToast } from './journal-toast'
import { useJournalPageStore } from './journal-page.store'
import { useJournalEntriesResource, useWorkTypesResource } from './use-journal-page-resources'

export function useJournalPageStatus() {
  const { selectedDate } = useJournalPageStore(
    useShallow((state) => ({
      selectedDate: state.selectedDate,
    })),
  )

  const entriesQuery = useJournalEntriesResource()
  const workTypesQuery = useWorkTypesResource()
  const parsedDate = dateFilterSchema.safeParse({ selectedDate })
  const pageErrors = [
    getErrorMessage(workTypesQuery.error, 'Не удалось загрузить справочник видов работ'),
    getErrorMessage(entriesQuery.error, 'Не удалось загрузить список записей'),
  ].filter((error): error is string => Boolean(error))
  const lastErrorSignatureRef = useRef('')

  useEffect(() => {
    const signature = pageErrors.join('|')

    if (!signature || signature === lastErrorSignatureRef.current) {
      return
    }

    lastErrorSignatureRef.current = signature

    showJournalPageLoadErrorToast(pageErrors)
  }, [pageErrors])

  return {
    isDateValid: parsedDate.success,
  }
}