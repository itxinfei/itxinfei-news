<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：文章详情底部操作栏（评论/收藏/转发），对齐源项目 bars/article_bottom_bar.vue
-->
<template>
  <view class="bar-bg">
    <SearchInput icon="" right-width="25" placeholder="写评论" />
    <text class="icon comment"></text>
    <text class="icon" :style="{ color: collection ? 'var(--c-brand)' : 'var(--t-4)' }" @click="clickCollection"></text>
    <text class="icon" :style="{ color: forward ? 'var(--c-brand)' : 'var(--t-4)' }" @click="clickForward"></text>
  </view>
</template>

<script setup lang="ts">
import SearchInput from './SearchInput.vue'

withDefaults(
  defineProps<{
    collection?: boolean
    forward?: boolean
  }>(),
  {
    collection: false,
    forward: false,
  },
)

const emit = defineEmits<{
  (e: 'clickCollection'): void
  (e: 'clickForward'): void
}>()

function clickCollection(): void {
  emit('clickCollection')
}

function clickForward(): void {
  emit('clickForward')
}
</script>

<style lang="scss" scoped>
.bar-bg {
  width: 750rpx;
  flex-direction: row;
  align-items: center;
  border-width: 1rpx;
  border-color: var(--bd-2);
  background-color: var(--bg-card);
  border-style: solid;
  height: 90rpx;
  padding-top: 4rpx;
  padding-left: 5rpx;
}

.icon {
  font-family: 'fontawesome';
  color: var(--t-4);
  font-size: 48rpx;
  width: 80rpx;
  text-align: center;
}

.comment {
  color: var(--t-4);
}
</style>
