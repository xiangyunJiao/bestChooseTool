<template>
  <scroll-view scroll-y class="page safe-bottom" enhanced :show-scrollbar="false">
    <view class="field">
      <text class="label">转盘名称</text>
      <input class="input" placeholder="例如：今晚谁洗碗" :value="title" @input="onTitle" />
    </view>

    <view class="sec">
      <view class="sec-head">
        <text class="sec-title">选项列表</text>
        <text class="sec-sub">至少 2 项，可随时增删</text>
      </view>

      <view v-for="(row, idx) in rows" :key="idx" class="row">
        <text class="idx">{{ idx + 1 }}</text>
        <input
          class="input flex"
          :placeholder="`选项 ${idx + 1}`"
          :value="row"
          :data-i="idx"
          @input="onRow"
        />
        <text class="del" @tap="removeRow(idx)">删</text>
      </view>

      <button class="add" @tap="addRow">＋ 添加一项</button>
    </view>

    <button class="save" @tap="save">保存并开始转</button>
    <view class="tips">数据保存在本机，卸载小程序可能丢失，重要内容请自行备忘。</view>
  </scroll-view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Taro, { useLoad } from '@tarojs/taro'

import { addCustomWheel, loadCustomWheels, updateCustomWheel } from '../../utils/customWheels'
import './wheel-editor.scss'

const title = ref('今晚吃什么 · 自定义')
const rows = ref<string[]>(['麻辣烫', '盖饭', '面馆', '轻食沙拉', '便利店'])
const editingId = ref('')

useLoad((q: Record<string, string | undefined>) => {
  const id = String(q.id || '')
  if (!id) {
    editingId.value = ''
    void Taro.setNavigationBarTitle({ title: '新建转盘' })
    return
  }
  const w = loadCustomWheels().find((x) => x.id === id)
  if (!w) {
    void Taro.showToast({ title: '转盘不存在', icon: 'none' })
    return
  }
  editingId.value = id
  title.value = w.title
  rows.value = w.options.length ? [...w.options] : ['', '']
  void Taro.setNavigationBarTitle({ title: '编辑转盘' })
})

function onTitle(e: { detail: { value: string } }) {
  title.value = e.detail.value
}

function onRow(e: { currentTarget: { dataset: { i?: string } }; detail: { value: string } }) {
  const i = Number(e.currentTarget.dataset.i)
  const next = [...rows.value]
  next[i] = e.detail.value
  rows.value = next
}

function addRow() {
  rows.value = [...rows.value, '']
}

function removeRow(i: number) {
  if (rows.value.length <= 2) {
    void Taro.showToast({ title: '至少保留 2 项', icon: 'none' })
    return
  }
  const next = rows.value.filter((_, idx) => idx !== i)
  rows.value = next
}

function save() {
  const t = title.value.trim()
  if (!t) {
    void Taro.showToast({ title: '请填写名称', icon: 'none' })
    return
  }
  const opts = rows.value.map((x) => x.trim()).filter(Boolean)
  if (opts.length < 2) {
    void Taro.showToast({ title: '至少需要 2 个有效选项', icon: 'none' })
    return
  }
  if (editingId.value) {
    updateCustomWheel(editingId.value, { title: t, options: opts })
    void Taro.showToast({ title: '已保存', icon: 'success' })
    setTimeout(() => {
      void Taro.redirectTo({ url: `/pages/wheel/wheel?mode=custom&id=${editingId.value}` })
    }, 250)
    return
  }
  const created = addCustomWheel({ title: t, options: opts })
  void Taro.showToast({ title: '已创建', icon: 'success' })
  setTimeout(() => {
    void Taro.redirectTo({ url: `/pages/wheel/wheel?mode=custom&id=${created.id}` })
  }, 250)
}
</script>
