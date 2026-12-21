<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：搜索历史项，对齐源项目 cells/search_0.vue
-->
<template>
  <view class="cell-body">
    <text class="icon">{{ icon }}</text>
    <text class="title" @click="onClickText">{{ title }}</text>
    <text class="icon delete" @click="onDeleteHistory">&#xf00d;</text>
  </view>
</template>

<script setup lang="ts">
const props = defineProps<{
  id: string
  title: string
  icon?: string
}>()

const emit = defineEmits<{
  (e: 'onClickText', title: string): void
  (e: 'onDeleteHistory', id: string): void
}>()

function onDeleteHistory(): void {
  emit('onDeleteHistory', props.id)
}

function onClickText(): void {
  emit('onClickText', props.title)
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

.title {
  flex: 1;
  color: var(--t-1);
}

.icon {
  font-family: 'fontawesome';
  font-size: 40rpx;
  color: var(--t-4);
  width: 45rpx;
  margin-right: var(--xf-space-2);
}

.delete {
  text-align: center;
}
</style>
