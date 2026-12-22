import type { EntityId } from '../common'

/** The authenticated user account (from the `users` table).
 *  Password is NEVER included in this type. */
export interface User {
  id: EntityId
  phoneNumber: string
  createdAt?: string | null
  updatedAt?: string | null
}

export interface LoginRequest {
  phoneNumber: string
  password: string
}

export interface RegisterRequest {
  phoneNumber: string
  password: string
}

/** Payload of register/login in lentera-backend (`session` in router.go), inside the `data` envelope. */
export interface AuthResponse {
  user?: User
  accessToken?: string // bearer JWT, expires after 24 hours
  tokenType?: string
}
