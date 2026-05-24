import { ApiError } from '@/shared/api/http'

export function getErrorMessage(error: unknown, fallbackMessage: string) {
  if (!error) {
    return null
  }

  if (error instanceof ApiError) {
    return getApiErrorDetailsMessage(error.details) ?? error.message ?? fallbackMessage
  }

  return error instanceof Error ? error.message : fallbackMessage
}

function getApiErrorDetailsMessage(details: unknown): string | null {
  if (!details) {
    return null
  }

  if (typeof details === 'string') {
    return details
  }

  if (Array.isArray(details)) {
    const messages = details
      .map((item) => getApiErrorDetailsMessage(item))
      .filter((message): message is string => Boolean(message))

    return messages.length > 0 ? messages.join('. ') : null
  }

  if (typeof details !== 'object') {
    return null
  }

  const message = getRecordString(details, 'message')

  if (message) {
    return message
  }

  const messageList = getRecordArray(details, 'message')

  if (messageList.length > 0) {
    return messageList.join('. ')
  }

  const errors = getRecordValue(details, 'errors')
  const nestedErrorsMessage = getApiErrorDetailsMessage(errors)

  if (nestedErrorsMessage) {
    return nestedErrorsMessage
  }

  const detailsValue = getRecordValue(details, 'details')
  const nestedDetailsMessage = getApiErrorDetailsMessage(detailsValue)

  if (nestedDetailsMessage) {
    return nestedDetailsMessage
  }

  return null
}

function getRecordValue(record: object, key: string): unknown {
  return key in record ? (record as Record<string, unknown>)[key] : undefined
}

function getRecordString(record: object, key: string): string | null {
  const value = getRecordValue(record, key)

  return typeof value === 'string' ? value : null
}

function getRecordArray(record: object, key: string): string[] {
  const value = getRecordValue(record, key)

  if (!Array.isArray(value)) {
    return []
  }

  return value.filter((item): item is string => typeof item === 'string')
}