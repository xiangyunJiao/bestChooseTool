import Taro from '@tarojs/taro'

export function getStorage<T>(key: string, fallback: T): T {
  try {
    const raw = Taro.getStorageSync(key)
    if (raw === '' || raw === undefined || raw === null) return fallback
    return raw as T
  } catch {
    return fallback
  }
}

export function setStorage(key: string, value: unknown): void {
  try {
    Taro.setStorageSync(key, value)
  } catch (e) {
    console.error('setStorage failed', key, e)
    void Taro.showToast({ title: '本地存储失败', icon: 'none' })
  }
}

export function removeStorage(key: string): void {
  try {
    Taro.removeStorageSync(key)
  } catch (e) {
    console.error('removeStorage failed', key, e)
  }
}
