import Taro from '@tarojs/taro'
import type { AuthUser } from '../types/models'
import { getStorage, setStorage } from './storage'

export const AUTH_KEY = 'AUTH_USER'

export function getAuthUser(): AuthUser | null {
  const u = getStorage<AuthUser | null>(AUTH_KEY, null)
  if (!u || !u.nickname) return null
  return u
}

export function setAuthUser(user: AuthUser): void {
  setStorage(AUTH_KEY, user)
}

export function clearAuthUser(): void {
  Taro.removeStorageSync(AUTH_KEY)
}
