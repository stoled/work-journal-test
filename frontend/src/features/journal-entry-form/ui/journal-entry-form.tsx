import { useState } from 'react'
import { Save } from 'lucide-react'
import { z } from 'zod'

import {
  getJournalEntryFormState,
  journalEntryFormSchema,
  type JournalEntry,
  type JournalEntryFormState,
  type JournalEntryFormValues,
} from '@/entities/journal-entry'
import type { WorkTypeOption } from '@/entities/work-type'
import { Alert, AlertDescription, AlertTitle } from '@/shared/ui/alert'
import { Button } from '@/shared/ui/button'
import { DatePicker } from '@/shared/ui/date-picker'
import { Label } from '@/shared/ui/label'

type JournalEntryFormProps = {
  workTypes: WorkTypeOption[]
  initialEntry: JournalEntry | null
  isSubmitting: boolean
  submitError: string | null
  submitLabel: string
  onSubmit: (values: JournalEntryFormValues) => Promise<void>
  onCancel: () => void
}

type FieldName = keyof JournalEntryFormState

export function JournalEntryForm({
  workTypes,
  initialEntry,
  isSubmitting,
  submitError,
  submitLabel,
  onSubmit,
  onCancel,
}: JournalEntryFormProps) {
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

  const isEditMode = Boolean(initialEntry)

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Дата выполнения" error={fieldErrors.performedAt}>
          <DatePicker
            value={values.performedAt}
            onChange={(nextValue) => updateField('performedAt', nextValue)}
            placeholder="Выберите дату выполнения"
          />
        </Field>

        <Field label="Вид работ" error={fieldErrors.workType}>
          <select
            className="h-10 rounded-md border border-input bg-background px-3 text-sm outline-none transition-colors focus-visible:border-ring"
            value={values.workType}
            onChange={(event) => updateField('workType', event.target.value)}
          >
            <option value="">Выберите из справочника</option>
            {workTypes.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Объем" error={fieldErrors.volume}>
          <input
            className="h-10 rounded-md border border-input bg-background px-3 text-sm outline-none transition-colors focus-visible:border-ring"
            type="number"
            step="0.01"
            min="0"
            value={values.volume}
            onChange={(event) => updateField('volume', event.target.value)}
            placeholder="Например, 18.5"
          />
        </Field>

        <Field label="Единица измерения" error={fieldErrors.unit}>
          <input
            className="h-10 rounded-md border border-input bg-background px-3 text-sm outline-none transition-colors focus-visible:border-ring"
            type="text"
            value={values.unit}
            onChange={(event) => updateField('unit', event.target.value)}
            placeholder="м3, м2, кг"
          />
        </Field>
      </div>

      <Field label="ФИО исполнителя" error={fieldErrors.performerName}>
        <input
          className="h-10 rounded-md border border-input bg-background px-3 text-sm outline-none transition-colors focus-visible:border-ring"
          type="text"
          value={values.performerName}
          onChange={(event) => updateField('performerName', event.target.value)}
          placeholder="Иванов Иван Иванович"
        />
      </Field>

      {submitError ? (
        <Alert variant="destructive">
          <AlertTitle>Не удалось сохранить запись</AlertTitle>
          <AlertDescription>{submitError}</AlertDescription>
        </Alert>
      ) : null}

      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={isSubmitting || workTypes.length === 0}>
          <Save size={16} />
          {isSubmitting ? 'Сохранение...' : submitLabel}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>
          {isEditMode ? 'Отменить редактирование' : 'Отменить создание'}
        </Button>
      </div>
    </form>
  )
}

type FieldProps = {
  label: string
  error?: string
  children: React.ReactNode
}

function Field({ label, error, children }: FieldProps) {
  return (
    <Label className="grid gap-2 text-sm font-medium text-foreground">
      <span>{label}</span>
      {children}
      {error ? <span className="text-sm font-normal text-destructive">{error}</span> : null}
    </Label>
  )
}

function getFieldErrors(error: z.ZodError<JournalEntryFormValues>) {
  const flattened = error.flatten().fieldErrors

  return Object.fromEntries(
    Object.entries(flattened).map(([field, messages]) => [field, messages?.[0] ?? undefined]),
  ) as Partial<Record<FieldName, string>>
}