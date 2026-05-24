import { useEffect, useRef } from 'react'

import { useWorkTypesQuery } from '@/entities/work-type'
import { getErrorMessage } from '@/shared/lib/get-error-message'
import { showJournalPageLoadErrorToast } from '@/shared/lib/journal-toast'

export function useJournalPage() {
  const workTypesQuery = useWorkTypesQuery()
  const pageErrors = [
    getErrorMessage(workTypesQuery.error, 'Не удалось загрузить справочник видов работ'),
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
}