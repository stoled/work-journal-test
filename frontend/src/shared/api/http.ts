const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

type RequestOptions = Omit<RequestInit, 'body'> & {
  body?: unknown
}

export class ApiError extends Error {
  readonly status: number

  readonly details?: unknown

  constructor(message: string, status: number, details?: unknown) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.details = details
  }
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers ?? {}),
    },
    ...options,
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  })

  const text = await response.text()
  const payload = text ? safeJsonParse(text) : null

  if (!response.ok) {
    throw new ApiError(
      getApiErrorMessage(payload, response.status),
      response.status,
      payload,
    )
  }

  return payload as T
}

function safeJsonParse(value: string) {
  try {
    return JSON.parse(value)
  } catch {
    return value
  }
}

function getApiErrorMessage(payload: unknown, status: number) {
  if (typeof payload === 'object' && payload !== null && 'message' in payload) {
    const message = payload.message

    if (Array.isArray(message)) {
      return message.join('. ')
    }

    if (typeof message === 'string') {
      return message
    }
  }

  return `Request failed with status ${status}`
}