<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：主页顶部搜索栏，对齐源项目 bars/home_bar.vue
-->
<template>
  <view class="bar-bg">
    <SearchButton type="search" :icon="icon" left-width="25" right-width="20" @on-click="onClick" />
  </view>
</template>

<script setup lang="ts">
import SearchButton from './SearchButton.vue'

/** FontAwesome 搜索图标码点 U+F002，与源项目一致；用转义写法避免 PUA 字符入库歧义 */
const icon = ''

/** 点击搜索 → 跳搜索页（uni.navigateTo 替代 weex $router.push） */
function onClick(): void {
  uni.navigateTo({ url: '/pages/search/search' })
}
</script>

<style lang="scss" scoped>
.bar-bg {
  width: 750rpx;
  flex-direction: row;
  background-color: var(--c-brand);
  border-style: solid;
  height: 90rpx;
  padding: 7rpx var(--xf-space-3) 10rpx;
  align-items: center;
}
</style>
