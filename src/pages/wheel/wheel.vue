<template>
  <view class="page safe-bottom">
    <view class="title-area">
      <text class="t1">{{ headerTitle }}</text>
      <text class="t2">{{ headerSub }}</text>
    </view>

    <view class="stage">
      <canvas type="2d" id="spinCanvas" class="canvas" />
      <view v-if="items.length < 2" class="mask">至少需要 2 个选项才能开转</view>
    </view>

    <view class="actions">
      <button class="spin" :disabled="items.length < 2 || spinning" @tap="spin">
        {{ spinning ? '旋转中…' : '开始转转' }}
      </button>
      <view class="actions-row">
        <button
          v-if="favoriteKeyReady"
          class="ghost"
          :disabled="items.length < 2"
          @tap="onToggleFavorite"
        >
          {{ favOn ? '已收藏' : '收藏本题' }}
        </button>
        <button class="ghost" v-if="mode === 'custom'" @tap="openEditor">编辑选项</button>
      </view>
    </view>

    <view class="chips" v-if="items.length">
      <view v-for="(it, idx) in items" :key="`${idx}-${it}`" class="chip">{{ it }}</view>
    </view>

    <view class="fine">结果仅供娱乐参考，重要决定请与家人朋友充分沟通。</view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import Taro, { useLoad, useReady, useShareAppMessage } from '@tarojs/taro'

import { findPresetLeaf } from '../../constants/presets'
import {
  customFavoriteKey,
  isFavorite,
  presetFavoriteKey,
  toggleFavorite as toggleFavoriteStorage,
} from '../../utils/favorites'
import { loadCustomWheels } from '../../utils/customWheels'
import './wheel.scss'

const COLORS = ['#7C8CFF', '#FF9F66', '#4ECDC4', '#F67280', '#C9B1FF', '#FFB347', '#95A5FF', '#5B4EE8']

const mode = ref<'preset' | 'custom'>('preset')
const customId = ref('')
const presetGroupId = ref('')
const presetLeafId = ref('')
const favOn = ref(false)
const items = ref<string[]>([])
const headerTitle = ref('转盘')
const headerSub = ref('把犹豫交给运气一小会儿')

const spinning = ref(false)
const currentRotation = ref(0)
const lastWinText = ref('选啥好帮手')

let canvasNode: any = null
let ctx: CanvasRenderingContext2D | null = null
let lw = 300
let lh = 300
let animTimer: ReturnType<typeof setTimeout> | null = null

useLoad((q: Record<string, string | undefined>) => {
  const m = String(q.mode || 'preset') === 'custom' ? 'custom' : 'preset'
  mode.value = m
  const gid = String(q.groupId || '')
  const lid = String(q.leafId || '')
  const cid = String(q.id || '')

  if (m === 'custom') {
    customId.value = cid
    presetGroupId.value = ''
    presetLeafId.value = ''
    const all = loadCustomWheels()
    const w = all.find((x) => x.id === cid)
    if (!w) {
      items.value = []
      headerTitle.value = '未找到转盘'
      headerSub.value = '请返回「我的转盘」重新进入'
      favOn.value = false
      void Taro.showToast({ title: '转盘不存在', icon: 'none' })
      return
    }
    headerTitle.value = w.title
    headerSub.value = '个人随机盘 · 本地保存'
    items.value = w.options.filter(Boolean)
    favOn.value = isFavorite(customFavoriteKey(w.id))
    void Taro.setNavigationBarTitle({ title: w.title })
    return
  }

  customId.value = ''
  presetGroupId.value = gid
  presetLeafId.value = lid
  const hit = findPresetLeaf(gid, lid)
  if (!hit) {
    items.value = []
    headerTitle.value = '未找到题目'
    headerSub.value = '请从首页分类进入'
    favOn.value = false
    return
  }
  headerTitle.value = hit.leaf.name
  headerSub.value = hit.group.name
  items.value = [...hit.leaf.options]
  favOn.value = isFavorite(presetFavoriteKey(gid, lid))
  void Taro.setNavigationBarTitle({ title: hit.leaf.name })
})

useReady(() => {
  void initCanvas()
})

useShareAppMessage(() => ({
  title: `我刚刚转到了：${lastWinText.value}`,
  path: '/pages/index/index',
}))

const favoriteKeyReady = computed(() => {
  if (items.value.length < 2) return false
  if (mode.value === 'preset') {
    return Boolean(presetGroupId.value && presetLeafId.value)
  }
  if (mode.value === 'custom') {
    return Boolean(customId.value)
  }
  return false
})

function currentFavoriteKey(): string {
  if (mode.value === 'preset') {
    return presetFavoriteKey(presetGroupId.value, presetLeafId.value)
  }
  return customFavoriteKey(customId.value)
}

function onToggleFavorite() {
  if (!favoriteKeyReady.value) return
  const key = currentFavoriteKey()
  const nowOn = toggleFavoriteStorage(key)
  favOn.value = nowOn
  void Taro.showToast({ title: nowOn ? '已收藏' : '已取消收藏', icon: 'none' })
}

function clampText(s: string, max: number) {
  const t = String(s || '').trim()
  if (t.length <= max) return t
  return `${t.slice(0, max)}…`
}

function drawWheel(rotation: number) {
  if (!ctx) return
  ctx.clearRect(0, 0, lw, lh)
  const cx = lw / 2
  const cy = lh / 2
  const rr = Math.min(lw, lh) * 0.43
  const n = items.value.length

  ctx.save()
  ctx.fillStyle = '#ffffff'
  ctx.beginPath()
  ctx.arc(cx, cy, rr + 10, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()

  if (n < 2) return

  const seg = (2 * Math.PI) / n
  ctx.save()
  ctx.translate(cx, cy)
  ctx.rotate(rotation)

  for (let i = 0; i < n; i++) {
    const start = -Math.PI / 2 + i * seg
    const end = start + seg
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.arc(0, 0, rr, start, end)
    ctx.closePath()
    ctx.fillStyle = COLORS[i % COLORS.length]
    ctx.fill()

    ctx.save()
    ctx.rotate((start + end) / 2)
    ctx.textAlign = 'center'
    ctx.fillStyle = 'rgba(255,255,255,0.96)'
    const fs = Math.max(11, Math.min(16, Math.floor(260 / n)))
    ctx.font = `bold ${fs}px sans-serif`
    ctx.fillText(clampText(items.value[i], 8), rr * 0.66, 5)
    ctx.restore()
  }
  ctx.restore()

  ctx.save()
  ctx.fillStyle = '#2b2a3c'
  ctx.beginPath()
  ctx.moveTo(cx, cy - rr - 20)
  ctx.lineTo(cx - 16, cy - rr + 8)
  ctx.lineTo(cx + 16, cy - rr + 8)
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}

function initCanvas() {
  return new Promise<void>((resolve) => {
    Taro.nextTick(() => {
      const query = Taro.createSelectorQuery()
      query
        .select('#spinCanvas')
        .fields({ node: true, size: true })
        .exec((res: any[]) => {
          const first = res && res[0]
          if (!first || !first.node) {
            resolve()
            return
          }
          canvasNode = first.node
          const w = first.width as number
          const h = first.height as number
          lw = w
          lh = h
          const dpr = Taro.getSystemInfoSync().pixelRatio || 1
          first.node.width = w * dpr
          first.node.height = h * dpr
          ctx = first.node.getContext('2d')
          if (!ctx) {
            resolve()
            return
          }
          ctx.scale(dpr, dpr)
          drawWheel(currentRotation.value)
          resolve()
        })
    })
  })
}

function cancelAnim() {
  if (animTimer) {
    clearTimeout(animTimer)
    animTimer = null
  }
}

function spin() {
  const list = items.value.filter(Boolean)
  if (list.length < 2) return
  cancelAnim()
  void initCanvas().then(() => {
    if (!ctx) return
    spinning.value = true
    const n = list.length
    const win = Math.floor(Math.random() * n)
    const seg = (2 * Math.PI) / n
    const mid = -Math.PI / 2 + (win + 0.5) * seg
    const turns = 5 + Math.floor(Math.random() * 3)
    let corr = (-Math.PI / 2 - mid) % (2 * Math.PI)
    if (corr < 0) corr += 2 * Math.PI
    const startRot = currentRotation.value
    const endRot = startRot + turns * 2 * Math.PI + corr
    const duration = 3600
    const t0 = Date.now()

    const tick = () => {
      const t = Math.min(1, (Date.now() - t0) / duration)
      const e = 1 - Math.pow(1 - t, 3)
      currentRotation.value = startRot + (endRot - startRot) * e
      drawWheel(currentRotation.value)
      if (t < 1) {
        if (canvasNode && typeof canvasNode.requestAnimationFrame === 'function') {
          canvasNode.requestAnimationFrame(() => tick())
        } else {
          animTimer = setTimeout(tick, 16)
        }
      } else {
        spinning.value = false
        currentRotation.value = endRot
        lastWinText.value = list[win]
        void Taro.showModal({
          title: '🎉 就是它',
          content: list[win],
          showCancel: false,
          confirmText: '知道了',
        })
      }
    }
    tick()
  })
}

function openEditor() {
  if (mode.value !== 'custom') return
  void Taro.navigateTo({ url: `/pages/wheel-editor/wheel-editor?id=${customId.value}` })
}
</script>
