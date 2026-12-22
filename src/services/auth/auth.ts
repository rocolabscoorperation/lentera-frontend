import { api } from '../api'
import type { LoginRequest, RegisterRequest, AuthResponse, User } from '@/types/auth/auth'
import type { ParentMeResponse } from '@/types/profile/parent'
import { normalizePhone } from '@/utils/phone'

/**
 * POST /auth/register
 * Create a new user account.
 */
export async function register(payload: RegisterRequest): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>('/auth/register', { ...payload, phoneNumber: normalizePhone(payload.phoneNumber) })
  return data ?? {}
}

/**
 * POST /auth/login
 * Authenticate with phone number and password.
 */
export async function login(payload: LoginRequest): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>('/auth/login', { ...payload, phoneNumber: normalizePhone(payload.phoneNumber) })
  return data ?? {}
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
