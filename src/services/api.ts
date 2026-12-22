import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios'
import type { ApiError, ApiErrorResponse, ApiResponse } from '@/types/api'

/**
 * Central Axios instance for all LENTERA API calls.
 * Components MUST NOT call axios directly — use domain services instead.
 */
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api/v1',
  timeout: 15000,
})

// ── Request interceptor: attach Bearer token if stored ──────────────────────
api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  if (config.url === '/auth/login' || config.url === '/auth/register') return config
  const token = localStorage.getItem('lentera_token')
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// ── Response interceptor: normalise errors ───────────────────────────────────
api.interceptors.response.use(
  (response) => {
    const body = response.data as ApiResponse<unknown> | undefined
    if (body && typeof body === 'object' && Object.hasOwn(body, 'data')) {
      response.data = body.data
    }
    return response
  },
  async (error: AxiosError) => {
    const apiError = await normaliseError(error)
    const token = localStorage.getItem('lentera_token')

    // Let the auth store and router react without replacing the current URL.
    if (apiError.status === 401 && token && error.config?.headers?.get('Authorization') === `Bearer ${token}`) {
      localStorage.removeItem('lentera_token')
      window.dispatchEvent(new Event('lentera:unauthorized'))
    }

    throw apiError
  },
)

/**
 * Normalise an Axios error into a frontend-safe ApiError.
 * Components never need to import axios or inspect AxiosError.
 */
async function normaliseError(error: AxiosError): Promise<ApiError> {
  if (error.response) {
    const status = error.response.status
    const body = error.response.data
    // XHR also returns a Blob for JSON errors on PDF requests.
    const data = (body instanceof Blob
      ? await body.text().then((text) => JSON.parse(text)).catch(() => undefined)
      : body) as ApiErrorResponse | undefined

    // Only expose structured validation messages, never an arbitrary server body.
    const fieldErrors =
      status === 422 && data && typeof data.errors === 'object' && data.errors !== null
        ? Object.fromEntries(Object.entries(data.errors).filter((entry): entry is [string, string] =>
            typeof entry[1] === 'string'))
        : undefined
    const problem = data?.error
    const retryAt = problem?.details?.retryAt ?? problem?.retryAt ?? data?.retryAt ?? data?.cooldownUntil
    const cooldownUntil = (status === 409 || status === 429) &&
      typeof retryAt === 'string' && Number.isFinite(Date.parse(retryAt)) ? retryAt : undefined
    const code = problem?.code ?? data?.code
    return {
      status,
      message: code === 'METHODOLOGY_NOT_CONFIGURED'
        ? 'Jawaban sudah disimpan. Pengolahan hasil belum tersedia.'
        : defaultMessage(status),
      fieldErrors,
      code: typeof code === 'string' ? code : undefined,
      cooldownUntil,
    }
  }

  if (error.request) {
    return {
      message: 'Tidak dapat terhubung ke server. Periksa koneksi internet Anda.',
    }
  }

  return { message: 'Terjadi kesalahan yang tidak diketahui.' }
}

function defaultMessage(status: number): string {
  switch (status) {
    case 400: return 'Permintaan tidak valid.'
    case 401: return 'Sesi Anda telah berakhir. Silakan masuk kembali.'
    case 403: return 'Anda tidak memiliki akses ke data ini.'
    case 404: return 'Data tidak ditemukan.'
    case 409: return 'Permintaan bertentangan dengan status data saat ini.'
    case 422: return 'Data yang dikirim tidak valid. Periksa kembali isian Anda.'
    case 429: return 'Terlalu banyak permintaan. Silakan tunggu sebentar.'
    case 500: return 'Terjadi kesalahan pada sistem. Silakan coba lagi.'
    default:  return 'Terjadi kesalahan. Silakan coba lagi.'
  }
}
