<template>
  <scroll-view scroll-y class="page safe-bottom" enhanced :show-scrollbar="false">
    <view v-if="group" class="head" :style="{ '--accent': group.accent }">
      <view class="head-icon">{{ group.icon }}</view>
      <view class="head-text">
        <text class="head-title">{{ group.name }}</text>
        <text class="head-sub">{{ group.description }}</text>
      </view>
    </view>

    <view v-if="group" class="list">
      <view
        v-for="c in group.children"
        :key="c.id"
        class="leaf"
        @tap="openWheel(c.id)"
      >
        <view class="leaf-main">
          <text class="leaf-name">{{ c.name }}</text>
          <text class="leaf-sub">{{ c.options.length }} 个候选项 · 点我开转</text>
        </view>
        <text class="leaf-go">›</text>
      </view>
    </view>

    <view v-else class="empty">未找到该分类</view>
  </scroll-view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Taro, { useLoad, useShareAppMessage } from '@tarojs/taro'

import { PRESET_GROUPS } from '../../constants/presets'
import type { PresetGroup } from '../../types/models'
import './category.scss'

const groupId = ref('')
const group = ref<PresetGroup | null>(null)

useLoad((q: Record<string, string | undefined>) => {
  const gid = String(q.groupId || '')
  groupId.value = gid
  group.value = PRESET_GROUPS.find((x) => x.id === gid) || null
  if (group.value) {
    void Taro.setNavigationBarTitle({ title: group.value.name })
  }
})

useShareAppMessage(() => ({
  title: group.value ? `来转转：${group.value.name}` : '选啥好帮手',
  path: `/pages/category/category?groupId=${groupId.value || ''}`,
}))

function openWheel(leafId: string) {
  void Taro.navigateTo({
    url: `/pages/wheel/wheel?mode=preset&groupId=${groupId.value}&leafId=${leafId}`,
  })
}
</script>
