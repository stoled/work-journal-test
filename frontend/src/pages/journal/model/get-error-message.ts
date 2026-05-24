export function getErrorMessage(error: unknown, fallbackMessage: string) {
  if (!error) {
    return null
  }

  return error instanceof Error ? error.message : fallbackMessage
}