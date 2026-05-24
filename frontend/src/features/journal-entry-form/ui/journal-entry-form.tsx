import { useState } from 'react'
import { NotebookPen, Save } from 'lucide-react'
import { z } from 'zod'

import type { JournalEntry } from '@/entities/journal-entry'
import type { WorkTypeOption } from '@/entities/work-type'
import { Button } from '@/shared/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card'
import { DatePicker } from '@/shared/ui/date-picker'

import {
  getJournalEntryFormState,
  journalEntryFormSchema,
  type JournalEntryFormState,
  type JournalEntryFormValues,
} from '../model/journal-entry-form.schema'

type JournalEntryFormProps = {
  workTypes: WorkTypeOption[]
  initialEntry: JournalEntry | null
  isSubmitting: boolean
  submitError: string | null
  onSubmit: (values: JournalEntryFormValues) => Promise<void>
  onCancelEdit: () => void
}

type FieldName = keyof JournalEntryFormState

export function JournalEntryForm({
  workTypes,
  initialEntry,
  isSubmitting,
  submitError,
  onSubmit,
  onCancelEdit,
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
    <Card>
      <CardHeader>
        <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
          <NotebookPen size={14} />
          {isEditMode ? 'Редактирование' : 'Новая запись'}
        </p>
        <div className="space-y-2">
          <CardTitle>{isEditMode ? 'Обновить запись журнала' : 'Добавить запись в журнал'}</CardTitle>
          <CardDescription>
            Форма валидируется на клиенте через Zod и повторно на backend через Nest DTO.
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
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
            <p className="mt-4 rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">
              {submitError}
            </p>
          ) : null}

          <div className="mt-6 flex flex-wrap gap-3">
            <Button type="submit" disabled={isSubmitting || workTypes.length === 0}>
              <Save size={16} />
              {isSubmitting ? 'Сохранение...' : isEditMode ? 'Сохранить изменения' : 'Добавить запись'}
            </Button>
            {isEditMode ? (
              <Button type="button" variant="outline" onClick={onCancelEdit} disabled={isSubmitting}>
                Отменить редактирование
              </Button>
            ) : null}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

type FieldProps = {
  label: string
  error?: string
  children: React.ReactNode
}

function Field({ label, error, children }: FieldProps) {
  return (
    <label className="grid gap-2 text-sm font-medium text-foreground">
      <span>{label}</span>
      {children}
      {error ? <span className="text-sm font-normal text-destructive">{error}</span> : null}
    </label>
  )
}

function getFieldErrors(error: z.ZodError<JournalEntryFormValues>) {
  const flattened = error.flatten().fieldErrors

  return Object.fromEntries(
    Object.entries(flattened).map(([field, messages]) => [field, messages?.[0] ?? undefined]),
  ) as Partial<Record<FieldName, string>>
}