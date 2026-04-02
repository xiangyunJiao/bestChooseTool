<template>
  <scroll-view scroll-y class="page safe-bottom" enhanced :show-scrollbar="false">
    <view v-if="items.length === 0" class="empty">
      <text>暂无收藏。在转盘页点击「收藏本题」即可把常用题库放在这里。</text>
    </view>
    <view v-else class="list">
      <view v-for="it in items" :key="it.key" class="row" @tap="openItem(it)">
        <view class="row-main">
          <text class="row-title">{{ it.title }}</text>
          <text class="row-sub">{{ it.subtitle }}</text>
        </view>
        <text class="row-go">›</text>
        <text class="row-del" @tap.stop="removeOne(it)">移除</text>
      </view>
    </view>
  </scroll-view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Taro, { useDidShow, useShareAppMessage } from '@tarojs/taro'

import { listFavoriteItems, removeFavorite, type FavoriteListItem } from '../../utils/favorites'
import './favorites.scss'

const items = ref<FavoriteListItem[]>([])

function refresh() {
  items.value = listFavoriteItems()
}

useDidShow(() => {
  refresh()
})

useShareAppMessage(() => ({
  title: '选啥好帮手 · 收藏夹',
  path: '/pages/favorites/favorites',
}))

function openItem(it: FavoriteListItem) {
  void Taro.navigateTo({ url: it.url })
}

function removeOne(it: FavoriteListItem) {
  void Taro.showModal({
    title: '移除收藏？',
    content: `「${it.title}」将不再出现在收藏夹（不影响题库本身）。`,
    success(res) {
      if (res.confirm) {
        removeFavorite(it.key)
        refresh()
        void Taro.showToast({ title: '已移除', icon: 'none' })
      }
    },
  })
}
</script>
