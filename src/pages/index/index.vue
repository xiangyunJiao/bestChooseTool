<template>
  <scroll-view scroll-y class="page safe-bottom" enhanced :show-scrollbar="false">
    <view class="header">
      <view class="hello">你好，{{ greetingName }}</view>
      <view class="tagline">不知道选什么？点进分类，转一下就有答案</view>
    </view>

    <view class="search-wrap">
      <view class="search">
        <text class="search-ico">🔍</text>
        <input
          class="search-input"
          type="text"
          confirm-type="search"
          :value="searchQuery"
          placeholder="搜索场景：午饭、穿搭、旅行…"
          @input="onSearchInput"
        />
      </view>
    </view>

    <view class="section-title">
      <text class="section-title__t">探索方向</text>
      <text class="section-title__s">{{ filteredHint }}</text>
    </view>

    <view v-if="filteredGroups.length === 0" class="empty-search">
      <text>没有匹配的分类，换个关键词试试</text>
    </view>

    <view class="grid">
      <view
        v-for="g in filteredGroups"
        :key="g.id"
        class="tile"
        :style="{ '--accent': g.accent }"
        @tap="openGroup(g.id)"
      >
        <view class="tile-top">
          <text class="tile-ico">{{ g.icon }}</text>
          <view class="tile-texts">
            <text class="tile-name">{{ g.name }}</text>
            <text class="tile-desc">{{ g.description }}</text>
          </view>
          <text class="tile-go">›</text>
        </view>
        <view class="tile-meta">
          <text class="pill">{{ g.children.length }} 个细分</text>
          <text class="pill pill--soft">热门</text>
        </view>
      </view>
    </view>

    <view class="quick">
      <view class="quick-title">快捷入口</view>
      <view class="quick-row">
        <button class="quick-btn" @tap="goMyWheels">我的转盘</button>
        <button class="quick-btn" @tap="goNewWheel">新建随机盘</button>
      </view>
    </view>

    <view class="hint">
      <text>提示：转盘结果仅供娱乐辅助决策，重要决定请理性判断。</text>
    </view>
  </scroll-view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import Taro, { usePullDownRefresh, useShareAppMessage } from '@tarojs/taro'

import { PRESET_GROUPS } from '../../constants/presets'
import type { PresetGroup } from '../../types/models'
import { getAuthUser } from '../../utils/auth'
import './index.scss'

const searchQuery = ref('')

const greetingName = computed(() => getAuthUser()?.nickname || '朋友')

function norm(s: string): string {
  return String(s || '')
    .trim()
    .toLowerCase()
}

function textMatches(hay: string, needle: string): boolean {
  if (!needle) return true
  const h = hay.toLowerCase()
  const n = needle.toLowerCase()
  return h.includes(n)
}

const filteredGroups = computed((): PresetGroup[] => {
  const q = norm(searchQuery.value)
  if (!q) return PRESET_GROUPS
  const out: PresetGroup[] = []
  for (const g of PRESET_GROUPS) {
    const groupHit =
      textMatches(g.name, q) ||
      textMatches(g.description || '', q) ||
      textMatches(g.icon, q)
    const children = g.children.filter(
      (c) => textMatches(c.name, q) || textMatches(c.description || '', q),
    )
    if (groupHit) {
      out.push(g)
    } else if (children.length > 0) {
      out.push({ ...g, children })
    }
  }
  return out
})

const filteredHint = computed(() => {
  const n = filteredGroups.value.length
  const q = searchQuery.value.trim()
  if (!q) return `内置题库 · 共 ${PRESET_GROUPS.length} 大类`
  return n > 0 ? `找到 ${n} 个相关分类` : '无匹配'
})

function onSearchInput(e: { detail: { value: string } }) {
  searchQuery.value = e.detail.value
}

usePullDownRefresh(() => {
  searchQuery.value = ''
  Taro.stopPullDownRefresh()
  void Taro.showToast({ title: '已刷新', icon: 'none' })
})

useShareAppMessage(() => ({
  title: '选啥好帮手 · 专治选择困难',
  path: '/pages/index/index',
}))

function openGroup(id: string) {
  void Taro.navigateTo({ url: `/pages/category/category?groupId=${id}` })
}

function goMyWheels() {
  void Taro.switchTab({ url: '/pages/my-wheels/my-wheels' })
}

function goNewWheel() {
  void Taro.navigateTo({ url: '/pages/wheel-editor/wheel-editor' })
}
</script>
