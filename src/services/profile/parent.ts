import { api } from '../api'
import type { ParentProfile, UpdateParentProfileRequest } from '@/types/profile/parent'

/**
 * GET /parents/me
 * Return the authenticated parent's profile. The backend creates an empty one at registration.
 */
export async function getParentProfile(): Promise<ParentProfile> {
  const { data } = await api.get<ParentProfile>('/parents/me')
  return data
}

/**
 * PUT /parents/me
 * Replace the authenticated parent's profile: fields left out are cleared, not kept.
 */
export async function updateParentProfile(
  payload: UpdateParentProfileRequest,
): Promise<ParentProfile> {
  const { data } = await api.put<ParentProfile>('/parents/me', payload)
  return data
}
