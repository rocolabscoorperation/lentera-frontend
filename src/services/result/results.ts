import { api } from '../api'
import type { ApiError } from '@/types/api'
import type { AssessmentResult, AssessmentResultDetail } from '@/types/result/result'

/**
 * GET /results
 * Return assessment result history for the authenticated parent.
 */
export async function getResults(): Promise<AssessmentResult[]> {
  const { data } = await api.get<AssessmentResult[]>('/results')
  return data
}

/**
 * GET /results/:id
 * Return the owned result. School recommendations have their own endpoint.
 */
export async function getResult(id: string | number): Promise<AssessmentResultDetail> {
  const { data } = await api.get<AssessmentResultDetail>(`/results/${id}`)
  return data
}

/** The full report carries every answer; the short one is the result and the schools only. */
export type PdfVariant = 'full' | 'short'

/**
 * GET /results/:id/pdf
 * Trigger a backend-generated PDF download.
 * Returns a Blob; the caller should initiate browser download.
 */
export async function downloadResultPdf(id: string | number, variant: PdfVariant = 'full'): Promise<Blob> {
  const { data } = await api.get<Blob>(`/results/${id}/pdf`, {
    responseType: 'blob',
    // The full report is the API's default, so only the short one is asked for by name.
    ...(variant === 'short' ? { params: { variant } } : {}),
  })
  if (!(data instanceof Blob) || data.type.split(';')[0] !== 'application/pdf') {
    throw { message: 'Server tidak mengirim dokumen PDF.' } satisfies ApiError
  }
  return data
}
