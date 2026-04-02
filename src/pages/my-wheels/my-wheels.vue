<template>
  <view class="page safe-bottom">
    <view class="hero">
      <text class="h1">我的随机转盘</text>
      <text class="h2">把常用纠结做成专属题库，一转即有结果</text>
    </view>

    <button class="primary" @tap="create">＋ 新建转盘</button>

    <view v-if="!list.length" class="empty">
      <text class="e1">还没有个人转盘</text>
      <text class="e2">可以添加「今晚 chores」「周末安排」等自定义选项</text>
    </view>

    <view v-else class="cards">
      <view v-for="w in list" :key="w.id" class="card" @tap="openWheel(w.id)">
        <view class="card-top">
          <text class="card-title">{{ w.title }}</text>
          <text class="card-meta">{{ w.options.length }} 项 · 更新于 {{ fmt(w.updatedAt) }}</text>
        </view>
        <view class="card-actions">
          <text class="link" @tap.stop="edit(w.id)">编辑</text>
          <text class="danger" @tap.stop="remove(w)">删除</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Taro, { usePullDownRefresh, useShareAppMessage } from '@tarojs/taro'

import type { CustomWheel } from '../../types/models'
import { deleteCustomWheel, loadCustomWheels } from '../../utils/customWheels'
import './my-wheels.scss'

const list = ref<CustomWheel[]>([])

function refresh() {
  list.value = loadCustomWheels()
}

refresh()

usePullDownRefresh(() => {
  refresh()
  Taro.stopPullDownRefresh()
  void Taro.showToast({ title: '已刷新', icon: 'none' })
})

useShareAppMessage(() => ({
  title: '来试试我的「选啥好帮手」转盘',
  path: '/pages/index/index',
}))

function fmt(ts: number) {
  const d = new Date(ts)
  const m = `${d.getMonth() + 1}`.padStart(2, '0')
  const day = `${d.getDate()}`.padStart(2, '0')
  return `${m}-${day}`
}

function create() {
  void Taro.navigateTo({ url: '/pages/wheel-editor/wheel-editor' })
}

function openWheel(id: string) {
  void Taro.navigateTo({ url: `/pages/wheel/wheel?mode=custom&id=${id}` })
}

function edit(id: string) {
  void Taro.navigateTo({ url: `/pages/wheel-editor/wheel-editor?id=${id}` })
}

function remove(w: CustomWheel) {
  void Taro.showModal({
    title: '删除转盘？',
    content: `将删除「${w.title}」，且不可恢复。`,
    success(res) {
      if (res.confirm) {
        deleteCustomWheel(w.id)
        refresh()
        void Taro.showToast({ title: '已删除', icon: 'none' })
      }
    },
  })
}
</script>
