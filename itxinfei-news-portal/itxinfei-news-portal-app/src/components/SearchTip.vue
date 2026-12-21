<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：搜索联想面板，对齐源项目 inputs/search_tip.vue
-->
<template>
  <view class="body">
    <view class="content">
      <TipCell
        v-for="item in data"
        :key="item.associate_words"
        :keyword="item.associate_words"
        :search="search"
        @on-click="onClick"
      />
    </view>
  </view>
</template>

<script setup lang="ts">
import TipCell from './TipCell.vue'
import type { AssociateWord } from '@/api'

const props = defineProps<{
  data: AssociateWord[]
  search: string
}>()

const emit = defineEmits<{ (e: 'onSelect', keyword: string): void }>()

function onClick(keyword: string): void {
  emit('onSelect', keyword)
}
</script>

<style lang="scss" scoped>
.body {
  background-color: var(--bg-card);
}

.content {
  padding: 0 var(--xf-space-4) 0 var(--xf-space-6);
}
</style>
