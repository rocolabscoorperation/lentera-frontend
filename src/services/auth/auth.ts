import { api } from '../api'
import type { ApiError } from '@/types/api'
import type { LoginRequest, RegisterRequest, AuthResponse, User } from '@/types/auth/auth'
import type { ParentMeResponse } from '@/types/profile/parent'
import { normalizePhone } from '@/utils/phone'

export function register(payload: RegisterRequest): Promise<AuthResponse> {
  return createSession('/auth/register', payload)
}

export function login(payload: LoginRequest): Promise<AuthResponse> {
  return createSession('/auth/login', payload)
}

async function createSession(path: '/auth/register' | '/auth/login', payload: LoginRequest): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>(path, {
    ...payload,
    phoneNumber: normalizePhone(payload.phoneNumber),
  })
  if (typeof data?.accessToken !== 'string' || !data.accessToken.trim()) {
    throw { message: 'API tidak mengembalikan sesi yang valid.' } satisfies ApiError
  }
  return data
}

/**
 * POST /auth/logout
 * End the browser session. The Go endpoint returns 204 and the store removes the token.
 */
export async function logout(): Promise<void> {
  await api.post('/auth/logout')
}

/**
 * GET /auth/me
 * Return the currently authenticated user. The backend answers `{ user, profile }`.
 */
export async function getMe(): Promise<User> {
  const { data } = await api.get<ParentMeResponse>('/auth/me')
  return data.user
}
