<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：登录页顶部栏，对齐源项目 bars/login_top_bar.vue
  weex wxc-minibar → uni-app 自定义导航
-->
<template>
  <view class="bar-bg">
    <text class="icon back" @click="onBack"></text>
    <text class="title">登 录</text>
    <text class="icon more" @click="onNoAction">···</text>
  </view>
</template>

<script setup lang="ts">
import { noAction } from '@/config'

/** 返回上一页；无上一页时回登录页兜底 */
function onBack(): void {
  uni.navigateBack({ fail: () => uni.reLaunch({ url: '/pages/login/login' }) })
}

/** 更多 → 未实现提示 */
function onNoAction(): void {
  noAction()
}
</script>

<style lang="scss" scoped>
.bar-bg {
  width: 750rpx;
  height: 90rpx;
  flex-direction: row;
  align-items: center;
  padding: 0 var(--xf-space-4);
  background-color: var(--c-brand);
}

.icon {
  font-family: 'fontawesome';
  font-size: 36rpx;
  color: var(--xf-text-inverse);
  width: 80rpx;
  text-align: center;
}

.title {
  flex: 1;
  font-size: 34rpx;
  color: var(--xf-text-inverse);
  font-weight: var(--xf-fw-semibold);
  text-align: center;
}
</style>
