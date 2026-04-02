<template>
  <view class="login-page">
    <view class="bg-blob bg-blob--1" />
    <view class="bg-blob bg-blob--2" />

    <scroll-view scroll-y class="login-scroll" enhanced :show-scrollbar="false">
      <view class="scroll-inner">
        <view class="brand">
          <view class="brand-badge">
            <text class="brand-emoji">🎯</text>
          </view>
          <text class="brand-title">选啥好帮手</text>
          <text class="brand-line">专治选择困难 · 转盘替你拍板</text>
          <view class="brand-pills">
            <text class="pill">今天吃啥</text>
            <text class="pill">穿什么</text>
            <text class="pill">去哪玩</text>
          </view>
        </view>

        <view class="metric">
          <view class="metric-item">
            <text class="metric-num">8+</text>
            <text class="metric-label">生活场景</text>
          </view>
          <view class="metric-divider" />
          <view class="metric-item">
            <text class="metric-num">∞</text>
            <text class="metric-label">自定义盘</text>
          </view>
          <view class="metric-divider" />
          <view class="metric-item">
            <text class="metric-num">1s</text>
            <text class="metric-label">随机出结果</text>
          </view>
        </view>

        <view class="section-head">
          <text class="section-title">能帮你做什么</text>
          <text class="section-desc">登录后全部免费使用 · 数据主要保存在本机</text>
        </view>

        <view class="feature-grid">
          <view
            v-for="f in features"
            :key="f.id"
            class="feature-card"
            :style="{ '--accent': f.color }"
            @tap="onFeatureTap(f)"
          >
            <text class="feature-ico">{{ f.icon }}</text>
            <text class="feature-name">{{ f.name }}</text>
            <text class="feature-hint">{{ f.hint }}</text>
          </view>
        </view>

        <view class="try-card" @tap="tryRandom">
          <view class="try-left">
            <text class="try-kicker">不用登录</text>
            <text class="try-title">先体验一次随机</text>
            <text class="try-sub">点我看看今天运气指向哪里～</text>
          </view>
          <view class="try-go">→</view>
        </view>

        <view class="steps">
          <text class="steps-title">用起来很简单</text>
          <view class="step-row">
            <view class="step"><text class="step-n">01</text><text class="step-t">选场景或自建转盘</text></view>
            <view class="step"><text class="step-n">02</text><text class="step-t">点击开始转转</text></view>
            <view class="step"><text class="step-n">03</text><text class="step-t">把结果当灵感参考</text></view>
          </view>
        </view>

        <!-- 底部留白，避免被固定登录区遮挡 -->
        <view class="scroll-pad" />
      </view>
    </scroll-view>

    <view class="login-dock">
      <view class="dock-handle" />
      <text class="dock-title">登录后继续</text>
      <text class="dock-sub">使用微信提供的头像与昵称能力，资料仅保存在本机</text>

      <view class="panel">
        <view class="wx-row">
          <button class="wx-avatar-btn" open-type="chooseAvatar" @chooseavatar="onChooseAvatar">
            <image v-if="wxAvatarTemp" class="wx-avatar-img" :src="wxAvatarTemp" mode="aspectFill" />
            <text v-else class="wx-avatar-ph">点选头像</text>
          </button>
          <view class="wx-fields">
            <text class="label">昵称</text>
            <input
              class="input wx-nick-input"
              type="nickname"
              placeholder="输入或选用微信昵称"
              :value="wxNickname"
              @input="onWxNicknameInput"
            />
          </view>
        </view>
        <button class="btn btn--primary" @tap="wechatFormLogin">进入应用</button>
      </view>

      <view class="dock-footer">
        <text class="muted">登录即同意</text>
        <text class="link" @tap="openAgreement">《用户提示》</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Taro, { useLoad } from '@tarojs/taro'

import type { AuthUser } from '../../types/models'
import { setAuthUser } from '../../utils/auth'
import './login.scss'

const DEMO_OPTIONS = ['火锅聚餐', '低卡轻食', '骑车兜风', '宅家追剧', '奶茶续命', '早睡觉']

const features = [
  { id: 'food', icon: '🍜', name: '饮食灵感', hint: '午晚餐 / 菜系 / 奶茶', color: '#ff9f66' },
  { id: 'wear', icon: '👔', name: '穿搭方向', hint: '四季 · 场景搭配', color: '#7c8cff' },
  { id: 'travel', icon: '✈️', name: '出游盲盒', hint: '城市 / 自然 / 海岛', color: '#4ecdc4' },
  { id: 'wheel', icon: '🎡', name: '亲子乐园', hint: '遛娃场景随手转', color: '#f67280' },
  { id: 'home', icon: '🏠', name: '装修风格', hint: '配色与关键词', color: '#c9b1ff' },
  { id: 'custom', icon: '🎲', name: '我的转盘', hint: '自定义选项随便加', color: '#5b4ee8' },
]

/** 选择头像后的临时路径，保存时再 Taro.saveFile 持久化 */
const wxAvatarTemp = ref('')
const wxNickname = ref('')

useLoad(() => {})

function goHome() {
  void Taro.switchTab({ url: '/pages/index/index' })
}

function persist(user: AuthUser) {
  setAuthUser(user)
  void Taro.showToast({ title: '欢迎回来', icon: 'success' })
  setTimeout(goHome, 400)
}

function onChooseAvatar(e: { detail: { avatarUrl?: string } }) {
  const url = e.detail?.avatarUrl
  if (url) {
    wxAvatarTemp.value = url
  }
}

function onWxNicknameInput(e: { detail: { value: string } }) {
  wxNickname.value = e.detail.value
}

/** 临时/网络头像路径转为可长期本地访问的路径 */
async function persistAvatarIfNeeded(path: string): Promise<string | undefined> {
  const p = path.trim()
  if (!p) return undefined
  if (p.startsWith('http://') || p.startsWith('https://')) {
    return p
  }
  try {
    const savedFilePath = await new Promise<string>((resolve, reject) => {
      Taro.saveFile({
        tempFilePath: p,
        success: (r) => resolve(r.savedFilePath),
        fail: (e) => reject(e),
      })
    })
    return savedFilePath
  } catch (err) {
    console.error('[login] saveFile avatar failed', err)
    return p
  }
}

async function wechatFormLogin() {
  const name = wxNickname.value.trim()
  if (!name) {
    void Taro.showToast({ title: '请填写昵称', icon: 'none' })
    return
  }
  let avatarUrl: string | undefined
  if (wxAvatarTemp.value) {
    avatarUrl = await persistAvatarIfNeeded(wxAvatarTemp.value)
  }
  persist({
    nickname: name,
    avatarUrl,
    loginType: 'wechat',
  })
}

function openAgreement() {
  void Taro.showModal({
    title: '用户提示',
    content:
      '本小程序为个人工具类应用。昵称与头像由微信能力提供，仅保存在你的手机本地，用于在「我的」页展示；不含远程账号与云端同步。请勿在转盘选项中填写密码、身份证等敏感信息。',
    showCancel: false,
  })
}

function onFeatureTap(f: (typeof features)[number]) {
  void Taro.showModal({
    title: f.name,
    content: `${f.hint}\n\n完成下方登录后即可使用首页分类与转盘功能。`,
    confirmText: '知道了',
    showCancel: false,
  })
}

function tryRandom() {
  const pick = DEMO_OPTIONS[Math.floor(Math.random() * DEMO_OPTIONS.length)]
  void Taro.showModal({
    title: '随机结果预览',
    content: `这次指向：「${pick}」\n\n登录后可在首页搜索分类，使用大图转盘与完整选项库。`,
    confirmText: '去登录',
    cancelText: '关闭',
    success() {},
  })
}
</script>
