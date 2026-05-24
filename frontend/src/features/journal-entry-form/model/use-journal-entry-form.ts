import { useState } from 'react'
import { z } from 'zod'

import {
  getJournalEntryFormState,
  journalEntryFormSchema,
  type JournalEntry,
  type JournalEntryFormState,
  type JournalEntryFormValues,
} from '@/entities/journal-entry'
import { useWorkTypesQuery } from '@/entities/work-type'
import { getErrorMessage } from '@/shared/lib/get-error-message'

type UseJournalEntryFormOptions = {
  initialEntry: JournalEntry | null
  onSubmit: (values: JournalEntryFormValues) => Promise<void>
}

type FieldName = keyof JournalEntryFormState

export function useJournalEntryForm({
  initialEntry,
  onSubmit,
}: UseJournalEntryFormOptions) {
  const workTypesQuery = useWorkTypesQuery()
  const [values, setValues] = useState<JournalEntryFormState>(
    getJournalEntryFormState(initialEntry ?? undefined),
  )
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<FieldName, string>>>({})

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const parsed = journalEntryFormSchema.safeParse({
      ...values,
      volume: values.volume.replace(',', '.'),
    })

    if (!parsed.success) {
      setFieldErrors(getFieldErrors(parsed.error))
      return
    }

    setFieldErrors({})
    await onSubmit(parsed.data)

    if (!initialEntry) {
      setValues(getJournalEntryFormState())
    }
  }

  function updateField(field: FieldName, nextValue: string) {
    setValues((current) => ({ ...current, [field]: nextValue }))
    setFieldErrors((current) => ({ ...current, [field]: undefined }))
  }

  return {
    workTypes: workTypesQuery.data ?? [],
    isWorkTypesLoading: workTypesQuery.isPending || workTypesQuery.isFetching,
    workTypesError: getErrorMessage(
      workTypesQuery.error,
      'Не удалось загрузить справочник видов работ',
    ),
    values,
    fieldErrors,
    isEditMode: Boolean(initialEntry),
    handleSubmit,
    updateField,
  }
}

function getFieldErrors(error: z.ZodError<JournalEntryFormValues>) {
  const flattened = error.flatten().fieldErrors

  return Object.fromEntries(
    Object.entries(flattened).map(([field, messages]) => [field, messages?.[0] ?? undefined]),
  ) as Partial<Record<FieldName, string>>
}