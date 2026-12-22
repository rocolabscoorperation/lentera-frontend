/**
 * Centralised API error shape.
 * Components should only interact with ApiError, never with Axios internals.
 */
export interface ApiError {
  /** HTTP status code */
  status?: number
  /** Human-readable error message (Bahasa Indonesia where possible) */
  message: string
  /** Field-level validation errors (for 422 responses) */
  fieldErrors?: Record<string, string>
  /** Application-level error code from the backend (optional) */
  code?: string
  /** Backend-provided time when another assessment may be started. */
  cooldownUntil?: string
}

/** Generic wrapper for successful API responses */
export interface ApiResponse<T> {
  data: T
  message?: string
}

/** Go error envelope with optional fields still accepted from older API responses. */
export interface ApiErrorResponse {
  error?: {
    code?: unknown
    details?: { retryAt?: unknown }
    retryAt?: unknown
  }
  code?: unknown
  errors?: unknown
  retryAt?: unknown
  cooldownUntil?: unknown
}
