export type LoginType = 'wechat' | 'phone'

export interface AuthUser {
  nickname: string
  avatarUrl?: string
  loginType: LoginType
  phone?: string
}

export interface CustomWheel {
  id: string
  title: string
  options: string[]
  createdAt: number
  updatedAt: number
}

export interface PresetLeaf {
  id: string
  name: string
  description?: string
  options: string[]
}

export interface PresetGroup {
  id: string
  name: string
  description?: string
  icon: string
  accent: string
  children: PresetLeaf[]
}
