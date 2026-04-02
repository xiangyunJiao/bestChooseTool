import { createApp } from 'vue'
import Taro from '@tarojs/taro'

import { AUTH_KEY } from './utils/auth'
import { getStorage } from './utils/storage'
import './app.scss'

const App = createApp({
  onLaunch() {
    const user = getStorage<unknown>(AUTH_KEY, null)
    const ok = Boolean(
      user &&
        typeof user === 'object' &&
        user !== null &&
        'nickname' in user &&
        typeof (user as { nickname?: string }).nickname === 'string' &&
        (user as { nickname: string }).nickname.length > 0
    )
    if (!ok) {
      void Taro.reLaunch({ url: '/pages/login/login' })
    }
  },
  onShow() {
    // keep
  },
})

export default App
