import { format } from 'date-fns'
import { ru } from 'date-fns/locale'

export function formatHumanDate(value: string) {
  const [year, month, day] = value.split('-').map(Number)

  if ([year, month, day].some((part) => Number.isNaN(part))) {
    return value
  }

  const date = new Date(year, month - 1, day)

  if (Number.isNaN(date.getTime())) {
    return value
  }

  return format(date, 'PPP', { locale: ru })
}