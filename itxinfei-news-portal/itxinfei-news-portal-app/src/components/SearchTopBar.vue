<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：搜索页顶部栏（输入框 + 取消），对齐源项目 bars/search_top.vue
-->
<template>
  <view class="bar-bg">
    <SearchInput
      type="search"
      :autofocus="true"
      :icon="icon"
      :radius="62"
      right-width="0"
      placeholder="请输入搜索关键字..."
      @on-submit="onSubmit"
      @on-input="onInput"
      @on-blur="onBlur"
      @on-change="onChange"
    />
    <text class="icon cancel" @click="onBack">取消</text>
  </view>
</template>

<script setup lang="ts">
import SearchInput from './SearchInput.vue'

/** FontAwesome 搜索图标码点 U+F002 */
const icon = ''

const emit = defineEmits<{
  (e: 'onInput', value: string): void
  (e: 'onChange', value: string): void
  (e: 'onBlur', value: string): void
}>()

/** 回车/搜索 → 跳搜索结果页 */
function onSubmit(value: string): void {
  uni.navigateTo({ url: `/pages/search-result/search-result?keyword=${encodeURIComponent(value)}` })
}

function onInput(value: string): void {
  emit('onInput', value)
}

function onChange(value: string): void {
  emit('onChange', value)
}

function onBlur(value: string): void {
  emit('onBlur', value)
}

/** 取消 → 返回上一页 */
function onBack(): void {
  uni.navigateBack({ fail: () => uni.reLaunch({ url: '/pages/home/home' }) })
}
</script>

<style lang="scss" scoped>
.bar-bg {
  width: 750rpx;
  flex-direction: row;
  background-color: var(--c-brand);
  border-style: solid;
  height: 90rpx;
  align-items: center;
  padding: 5rpx var(--xf-space-5) 8rpx;
}

.icon {
  color: var(--xf-text-inverse);
  font-size: 32rpx;
  padding-left: var(--xf-space-4);
}

.cancel {
  font-size: 32rpx;
}
</style>
