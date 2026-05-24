import { Save } from 'lucide-react'

import type { JournalEntry, JournalEntryFormValues } from '@/entities/journal-entry'
import { Alert, AlertDescription, AlertTitle } from '@/shared/ui/alert'
import { Button } from '@/shared/ui/button'
import { DatePicker } from '@/shared/ui/date-picker'
import { Input } from '@/shared/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select'

import { useJournalEntryForm } from '../model/use-journal-entry-form'
import { JournalEntryFormField } from './form-field'

type JournalEntryFormProps = {
  initialEntry: JournalEntry | null
  isSubmitting: boolean
  submitLabel: string
  onSubmit: (values: JournalEntryFormValues) => Promise<void>
  onCancel: () => void
}

export function JournalEntryForm({
  initialEntry,
  isSubmitting,
  submitLabel,
  onSubmit,
  onCancel,
}: JournalEntryFormProps) {
  const {
    workTypes,
    isWorkTypesLoading,
    workTypesError,
    values,
    fieldErrors,
    isEditMode,
    handleSubmit,
    updateField,
  } = useJournalEntryForm({
    initialEntry,
    onSubmit,
  })
  const selectedWorkTypeLabel = workTypes.find((option) => option.value === values.workType)?.label

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid gap-4 md:grid-cols-2">
        <JournalEntryFormField label="Дата выполнения" error={fieldErrors.performedAt}>
          <DatePicker
            value={values.performedAt}
            onChange={(nextValue) => updateField('performedAt', nextValue)}
          />
        </JournalEntryFormField>

        <JournalEntryFormField label="Вид работ" error={fieldErrors.workType}>
          <Select
            value={values.workType || null}
            onValueChange={(nextValue) => updateField('workType', nextValue ?? '')}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Выберите из справочника">
                {selectedWorkTypeLabel ?? values.workType}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {workTypes.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </JournalEntryFormField>

        <JournalEntryFormField label="Объем" error={fieldErrors.volume}>
          <Input
            type="number"
            step="0.01"
            min="0"
            value={values.volume}
            onChange={(event) => updateField('volume', event.target.value)}
            placeholder="Например, 18.5"
          />
        </JournalEntryFormField>

        <JournalEntryFormField label="Единица измерения" error={fieldErrors.unit}>
          <Input
            type="text"
            value={values.unit}
            onChange={(event) => updateField('unit', event.target.value)}
            placeholder="м3, м2, кг"
          />
        </JournalEntryFormField>
      </div>

      {workTypesError ? (
        <Alert variant="destructive">
          <AlertTitle>Не удалось загрузить виды работ</AlertTitle>
          <AlertDescription>{workTypesError}</AlertDescription>
        </Alert>
      ) : null}

      <JournalEntryFormField label="ФИО исполнителя" error={fieldErrors.performerName}>
        <Input
          type="text"
          value={values.performerName}
          onChange={(event) => updateField('performerName', event.target.value)}
          placeholder="Иванов Иван Иванович"
        />
      </JournalEntryFormField>

      <div className="flex justify-between flex-wrap gap-3">
        <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>
          {isEditMode ? 'Отменить редактирование' : 'Отменить создание'}
        </Button>

        <Button type="submit" disabled={isSubmitting || isWorkTypesLoading || workTypes.length === 0}>
          <Save size={16} />
          {isSubmitting ? 'Сохранение...' : submitLabel}
        </Button>
      </div>
    </form>
  )
}
