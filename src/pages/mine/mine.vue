<template>
  <scroll-view scroll-y class="page safe-bottom" enhanced :show-scrollbar="false">
    <view
      class="profile"
      :class="{ 'profile--tap': !user }"
      :hover-class="!user ? 'profile--active' : ''"
      hover-stay-time="70"
      @tap="onProfileTap"
    >
      <image v-if="user?.avatarUrl" class="avatar" :src="user.avatarUrl" mode="aspectFill" />
      <view v-else class="avatar avatar--ph">{{ initials }}</view>
      <view class="p-text">
        <text class="name">{{ user?.nickname || '未登录' }}</text>
        <text class="sub">{{ loginLabel }}</text>
      </view>
      <text v-if="!user" class="profile-go">去登录 ›</text>
    </view>

    <view class="panel">
      <view class="cell" @tap="goMyWheels">
        <text class="c-title">我的转盘</text>
        <text class="c-arrow">›</text>
      </view>
      <view class="cell" @tap="goNewWheel">
        <text class="c-title">新建转盘</text>
        <text class="c-arrow">›</text>
      </view>
      <view class="cell" @tap="goFavorites">
        <text class="c-title">收藏夹</text>
        <text class="c-sub">{{ favSub }}</text>
        <text class="c-arrow">›</text>
      </view>
    </view>

    <view class="panel">
      <view class="cell" @tap="feedback">
        <text class="c-title">意见反馈</text>
        <text class="c-arrow">›</text>
      </view>
      <view class="cell" @tap="privacy">
        <text class="c-title">隐私与用户提示</text>
        <text class="c-arrow">›</text>
      </view>
      <view class="cell" @tap="clearWheels">
        <text class="c-title">清空个人转盘数据</text>
        <text class="c-sub">不可恢复</text>
        <text class="c-arrow">›</text>
      </view>
      <view class="cell" @tap="clearFavorites">
        <text class="c-title">清空收藏夹</text>
        <text class="c-sub">移除全部收藏入口</text>
        <text class="c-arrow">›</text>
      </view>
    </view>

    <button v-if="user" class="logout" @tap="logout">退出登录</button>
    <button v-else class="logout logout--primary" @tap="goLogin">去登录</button>
    <view class="ver">选啥好帮手 · 个人工具 · v1.0.0</view>
  </scroll-view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import Taro, { useDidShow, useShareAppMessage } from '@tarojs/taro'

import type { AuthUser } from '../../types/models'
import { clearAuthUser, getAuthUser } from '../../utils/auth'
import { clearAllFavorites, getFavoriteCount } from '../../utils/favorites'
import { saveCustomWheels } from '../../utils/customWheels'
import './mine.scss'

const user = ref<AuthUser | null>(null)
/** 用于在进入页面时刷新收藏数量等本地数据 */
const localDataTick = ref(0)

const initials = computed(() => {
  const n = user.value?.nickname || '访'
  return n.slice(0, 1)
})

const loginLabel = computed(() => {
  const u = user.value
  if (!u) return '轻触资料卡或下方「去登录」'
  if (u.loginType === 'phone') return `手机 · ${u.phone || ''}`
  return '已用微信昵称头像（仅本机展示）'
})

const favSub = computed(() => {
  void localDataTick.value
  const n = getFavoriteCount()
  return n > 0 ? `${n} 条已收藏` : '在转盘页可收藏常用题库'
})

useDidShow(() => {
  user.value = getAuthUser()
  localDataTick.value++
})

function goLogin() {
  void Taro.reLaunch({ url: '/pages/login/login' })
}

function onProfileTap() {
  if (!user.value) {
    goLogin()
  }
}

useShareAppMessage(() => ({
  title: '选啥好帮手 · 随机替你做个小决定',
  path: '/pages/index/index',
}))

function goMyWheels() {
  void Taro.switchTab({ url: '/pages/my-wheels/my-wheels' })
}

function goNewWheel() {
  void Taro.navigateTo({ url: '/pages/wheel-editor/wheel-editor' })
}

function goFavorites() {
  void Taro.navigateTo({ url: '/pages/favorites/favorites' })
}

function feedback() {
  void Taro.showModal({
    title: '意见反馈',
    content:
      '本小程序为个人工具，数据主要保存在本机，未接入公众号或客服。若遇到异常可先尝试重启小程序或清除本地数据；也可通过微信小程序自带的「反馈与投诉」入口联系平台。',
    confirmText: '知道了',
    showCancel: false,
  })
}

function privacy() {
  void Taro.showModal({
    title: '隐私与用户提示',
    content:
      '你的昵称、头像、收藏夹与自定义转盘均保存在本机缓存中，由微信小程序存储管理，开发者不提供云端备份与账号同步。请勿在转盘选项中填写密码、身份证等敏感信息。',
    showCancel: false,
  })
}

function clearWheels() {
  void Taro.showModal({
    title: '清空个人转盘？',
    content: '将删除你创建的所有「我的转盘」数据。',
    success(res) {
      if (res.confirm) {
        saveCustomWheels([])
        void Taro.showToast({ title: '已清空', icon: 'none' })
      }
    },
  })
}

function clearFavorites() {
  void Taro.showModal({
    title: '清空收藏夹？',
    content: '将移除全部收藏入口，不会删除内置题库与自定义转盘文件。',
    success(res) {
      if (res.confirm) {
        clearAllFavorites()
        localDataTick.value++
        void Taro.showToast({ title: '收藏已清空', icon: 'none' })
      }
    },
  })
}

function logout() {
  void Taro.showModal({
    title: '退出登录？',
    content: '本地头像昵称展示将清除，个人转盘数据仍会保留。',
    success(res) {
      if (res.confirm) {
        clearAuthUser()
        user.value = null
        void Taro.reLaunch({ url: '/pages/login/login' })
      }
    },
  })
}
</script>
