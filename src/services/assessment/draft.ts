import type { EntityId } from '@/types/common'

/**
 * The attempt a parent is in the middle of, remembered on this device so it can be picked up again.
 * The answers themselves are on the server (they are saved one by one); this is only the pointer to them.
 */
interface Draft {
  userId: string
  assessmentId: string
  childId: string
  attemptId: string
}

const KEY = 'lentera_assessment_draft'

function read(): Draft | null {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? 'null') as Draft | null
  } catch {
    return null
  }
}

export function rememberAttempt(userId: EntityId, assessmentId: EntityId, childId: EntityId, attemptId: EntityId): void {
  const draft: Draft = { userId: String(userId), assessmentId: String(assessmentId), childId: String(childId), attemptId: String(attemptId) }
  try {
    localStorage.setItem(KEY, JSON.stringify(draft))
  } catch {
    // Storage is full or blocked: the attempt simply cannot be resumed from the start page.
  }
}

/** The remembered attempt of this user for this child and assessment, if there is one. */
export function recallAttempt(userId: EntityId, assessmentId: EntityId, childId: EntityId): string | null {
  const draft = read()
  return draft && draft.userId === String(userId) && draft.assessmentId === String(assessmentId) &&
    draft.childId === String(childId) ? draft.attemptId : null
}

export function forgetAttempt(attemptId?: EntityId): void {
  if (attemptId !== undefined && read()?.attemptId !== String(attemptId)) return
  localStorage.removeItem(KEY)
}
