import { toast } from 'sonner'

import { formatHumanDate } from '@/shared/lib/date'

export function showJournalEntryCreatedToast() {
  toast.success('Запись успешно добавлена', {
    description: 'Новая запись появилась в журнале.',
  })
}

export function showJournalEntryUpdatedToast() {
  toast.success('Запись успешно обновлена', {
    description: 'Изменения сохранены и уже отражены в журнале.',
  })
}

export function showJournalEntryDeletedToast(performedAt: string) {
  toast.success('Запись удалена', {
    description: `Удалена запись за ${formatHumanDate(performedAt)}.`,
  })
}

export function showJournalEntrySaveErrorToast(message?: string | null) {
  toast.error('Не удалось сохранить запись', {
    description: message ?? undefined,
  })
}

export function showJournalEntryDeleteErrorToast(message?: string | null) {
  toast.error('Не удалось удалить запись', {
    description: message ?? undefined,
  })
}

export function showJournalPageLoadErrorToast(messages: string[]) {
  if (messages.length === 0) {
    return
  }

  toast.error('Не удалось загрузить данные', {
    description: messages.join('\n'),
  })
}