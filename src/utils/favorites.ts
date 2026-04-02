import { findPresetLeaf } from '../constants/presets'
import { getStorage, setStorage } from './storage'
import { loadCustomWheels } from './customWheels'

const FAVORITES_KEY = 'FAVORITES_KEYS_V1'

export function getFavoriteKeys(): string[] {
  const raw = getStorage<unknown>(FAVORITES_KEY, [])
  if (!Array.isArray(raw)) return []
  return raw.filter((x): x is string => typeof x === 'string' && x.length > 0)
}

function setFavoriteKeys(keys: string[]): void {
  setStorage(FAVORITES_KEY, keys)
}

export function presetFavoriteKey(groupId: string, leafId: string): string {
  return `preset:${groupId}:${leafId}`
}

export function customFavoriteKey(wheelId: string): string {
  return `custom:${wheelId}`
}

export function isFavorite(key: string): boolean {
  return getFavoriteKeys().includes(key)
}

export function addFavorite(key: string): void {
  const keys = getFavoriteKeys()
  if (keys.includes(key)) return
  keys.push(key)
  setFavoriteKeys(keys)
}

export function removeFavorite(key: string): void {
  setFavoriteKeys(getFavoriteKeys().filter((k) => k !== key))
}

export function toggleFavorite(key: string): boolean {
  if (isFavorite(key)) {
    removeFavorite(key)
    return false
  }
  addFavorite(key)
  return true
}

export function clearAllFavorites(): void {
  setFavoriteKeys([])
}

export function getFavoriteCount(): number {
  return getFavoriteKeys().length
}

export interface FavoriteListItem {
  key: string
  title: string
  subtitle: string
  url: string
}

export function listFavoriteItems(): FavoriteListItem[] {
  const out: FavoriteListItem[] = []
  for (const key of getFavoriteKeys()) {
    const row = resolveFavoriteRow(key)
    if (row) out.push(row)
  }
  return out
}

function resolveFavoriteRow(key: string): FavoriteListItem | null {
  if (key.startsWith('preset:')) {
    const m = key.match(/^preset:([^:]+):(.+)$/)
    if (!m) return null
    const gid = m[1]
    const lid = m[2]
    const hit = findPresetLeaf(gid, lid)
    if (!hit) return null
    return {
      key,
      title: hit.leaf.name,
      subtitle: hit.group.name,
      url: `/pages/wheel/wheel?mode=preset&groupId=${encodeURIComponent(gid)}&leafId=${encodeURIComponent(lid)}`,
    }
  }
  if (key.startsWith('custom:')) {
    const id = key.slice('custom:'.length)
    if (!id) return null
    const wheels = loadCustomWheels()
    const w = wheels.find((x) => x.id === id)
    if (!w) return null
    return {
      key,
      title: w.title,
      subtitle: '我的转盘',
      url: `/pages/wheel/wheel?mode=custom&id=${encodeURIComponent(id)}`,
    }
  }
  return null
}
