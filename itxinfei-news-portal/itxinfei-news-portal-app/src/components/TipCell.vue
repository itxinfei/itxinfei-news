<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：搜索联想词单元格，对齐源项目 cells/search_2.vue
-->
<template>
  <view class="cell-body">
    <text class="icon">{{ icon }}</text>
    <view v-for="(chr, idx) in charList" :key="idx" @click="onClick">
      <text class="text" :style="{ color: getColor(chr) }">{{ chr }}</text>
    </view>
    <text class="skip"> </text>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  keyword: string
  search?: string
  icon?: string
}>()

const emit = defineEmits<{ (e: 'onClick', keyword: string): void }>()

/** 联想词拆成单字数组，用于逐字高亮 */
const charList = computed(() => props.keyword.split(''))

/** 命中搜索词的字高亮为品牌红，其余正文色 */
function getColor(chr: string): string {
  return props.search && props.search.indexOf(chr) !== -1 ? 'var(--c-danger)' : 'var(--t-1)'
}

function onClick(): void {
  emit('onClick', props.keyword)
}
</script>

<style lang="scss" scoped>
.cell-body {
  flex-direction: row;
  font-size: 36rpx;
  align-items: center;
  border-bottom-color: var(--bd-2);
  border-bottom-width: 1rpx;
  border-bottom-style: solid;
  padding: var(--xf-space-3) var(--xf-space-4);
  background-color: var(--bg-card);
}

.skip {
  flex: 1;
}

.icon {
  width: 60rpx;
  font-family: 'fontawesome';
  font-size: 28rpx;
  text-align: center;
  color: var(--t-3);
}

.text {
  font-size: 36rpx;
}
</style>
