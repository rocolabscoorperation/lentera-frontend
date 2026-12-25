import { ref } from 'vue'
import { format, isValid, parseISO } from 'date-fns'
import { getAttempt } from '@/services/assessment/assessments'
import { getChild } from '@/services/profile/children'
import { downloadResultPdf, type PdfVariant } from '@/services/result/results'
import type { AssessmentResult } from '@/types/result/result'
import type { EntityId } from '@/types/common'

/** The child a result belongs to. An older API does not name the child, so it is read through the attempt. */
async function childName(result: AssessmentResult): Promise<string> {
  if (result.childName) return result.childName
  if (result.attemptId == null) return ''
  try {
    const { attempt } = await getAttempt(result.attemptId)
    return (await getChild(attempt.childId)).name ?? ''
  } catch {
    // The report is still worth downloading when the name cannot be read.
    return ''
  }
}

/**
 * The name the report is saved under: `LENTERA-RiwayatAsesmen-<NamaAnak>-<tanggal tes>.pdf`,
 * for example `LENTERA-RiwayatAsesmen-AlyaPutri-25-12-2026.pdf`. A part that is not known is left out,
 * and the short report ends in `-Ringkas`.
 */
export function reportFileName(name: string, createdAt: string, variant: PdfVariant = 'full'): string {
  // Letters and digits only, each word capitalised, so the name is safe on every file system.
  const child = name.normalize('NFKD').split(/[^\p{L}\p{N}]+/u).filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1)).join('')
  const date = parseISO(createdAt)
  return ['LENTERA', 'RiwayatAsesmen', child, isValid(date) ? format(date, 'dd-MM-yyyy') : '', variant === 'short' ? 'Ringkas' : '']
    .filter(Boolean).join('-') + '.pdf'
}

/** Download a result's PDF report. Used by the result page and by each row of the history. */
export function useResultPdf() {
  /** The result whose report is being fetched, so a list can show which button is busy. */
  const downloadingId = ref<EntityId | null>(null)
  const pdfError = ref<string | null>(null)

  async function downloadPdf(result: AssessmentResult, variant: PdfVariant = 'full') {
    if (downloadingId.value !== null) return
    downloadingId.value = result.id
    pdfError.value = null
    try {
      const [blob, name] = await Promise.all([downloadResultPdf(result.id, variant), childName(result)])
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = reportFileName(name, result.createdAt, variant)
      link.click()
      setTimeout(() => URL.revokeObjectURL(url), 1000)
    } catch {
      pdfError.value = 'Laporan PDF gagal diunduh. Silakan coba lagi.'
    } finally {
      downloadingId.value = null
    }
  }

  return { downloadingId, pdfError, downloadPdf }
}
