import { z } from 'zod'

function isValidCalendarDate(value: string) {
  const [year, month, day] = value.split('-').map(Number)

  if ([year, month, day].some((part) => Number.isNaN(part))) {
    return false
  }

  const date = new Date(Date.UTC(year, month - 1, day))

  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  )
}

export const journalEntryFormSchema = z.object({
  performedAt: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Укажите дату в формате YYYY-MM-DD')
    .refine(isValidCalendarDate, 'Укажите существующую календарную дату'),
  workType: z.string().min(1, 'Выберите вид работ'),
  volume: z.coerce
    .number({ error: 'Укажите объем' })
    .positive('Объем должен быть больше нуля')
    .refine((value) => Number.isInteger(value * 100), 'Допустимо не более двух знаков после запятой'),
  unit: z.string().trim().min(1, 'Укажите единицу измерения').max(20, 'Не более 20 символов'),
  performerName: z
    .string()
    .trim()
    .min(1, 'Укажите ФИО исполнителя')
    .max(120, 'Не более 120 символов'),
})

export type JournalEntryFormValues = z.infer<typeof journalEntryFormSchema>

export type JournalEntryFormState = {
  performedAt: string
  workType: string
  volume: string
  unit: string
  performerName: string
}

export function getJournalEntryFormState(
  values?: Partial<JournalEntryFormValues>,
): JournalEntryFormState {
  return {
    performedAt: values?.performedAt ?? '',
    workType: values?.workType ?? '',
    volume: values?.volume === undefined ? '' : String(values.volume),
    unit: values?.unit ?? '',
    performerName: values?.performerName ?? '',
  }
}