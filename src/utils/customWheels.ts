import type { CustomWheel } from '../types/models'
import { getStorage, setStorage } from './storage'

const KEY = 'CUSTOM_WHEELS'

export function loadCustomWheels(): CustomWheel[] {
  return getStorage<CustomWheel[]>(KEY, [])
}

export function saveCustomWheels(list: CustomWheel[]): void {
  setStorage(KEY, list)
}

export function addCustomWheel(w: Omit<CustomWheel, 'id' | 'createdAt' | 'updatedAt'>): CustomWheel {
  const list = loadCustomWheels()
  const now = Date.now()
  const item: CustomWheel = {
    ...w,
    id: `cw_${now}_${Math.random().toString(36).slice(2, 8)}`,
    createdAt: now,
    updatedAt: now,
  }
  list.unshift(item)
  saveCustomWheels(list)
  return item
}

export function updateCustomWheel(id: string, patch: Partial<Pick<CustomWheel, 'title' | 'options'>>): boolean {
  const list = loadCustomWheels()
  const i = list.findIndex((x) => x.id === id)
  if (i < 0) return false
  const next = { ...list[i], ...patch, updatedAt: Date.now() } as CustomWheel
  list.splice(i, 1, next)
  saveCustomWheels(list)
  return true
}

export function deleteCustomWheel(id: string): void {
  saveCustomWheels(loadCustomWheels().filter((x) => x.id !== id))
}
