<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：分区标题（如「今日热点」），对齐源项目 titles/title.vue
-->
<template>
  <view class="t-body">
    <text class="icon icon-left" :style="{ color: 'var(--c-danger)' }">{{ icon }}</text>
    <text class="title">{{ title }}</text>
    <text class="icon">&#xf105;</text>
  </view>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string
    icon?: string
  }>(),
  {
    icon: '\uf06d',
  },
)
</script>

<style lang="scss" scoped>
.t-body {
  flex-direction: row;
  font-size: 36rpx;
  align-items: center;
  border-bottom-color: var(--bd-2);
  border-bottom-width: 1rpx;
  border-bottom-style: solid;
  padding: var(--xf-space-3) var(--xf-space-4);
  background-color: var(--bg-card);
  margin-top: var(--xf-space-3);
}

.title {
  flex: 1;
  color: var(--t-1);
  font-weight: var(--xf-fw-semibold);
}

.icon {
  font-family: 'fontawesome';
  color: var(--t-4);
  font-size: 40rpx;
  margin-right: var(--xf-space-2);
  width: 38rpx;
}

.icon-left {
  text-align: center;
}
</style>
