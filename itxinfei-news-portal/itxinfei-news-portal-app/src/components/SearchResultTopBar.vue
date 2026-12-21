<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：搜索结果页顶部栏（返回 + 输入框 + 关闭），对齐源项目 bars/search_result_top.vue
-->
<template>
  <view class="bar-bg">
    <text class="icon" @click="onBack"></text>
    <SearchInput
      :icon="icon"
      :value="value"
      :radius="62"
      :placeholder="placeholder"
      right-width="30"
      left-width="30"
      @on-submit="onSubmit"
    />
    <text class="icon" @click="onHome"></text>
  </view>
</template>

<script setup lang="ts">
import SearchInput from './SearchInput.vue'

/** FontAwesome 搜索图标码点 U+F002 */
const icon = ''

withDefaults(
  defineProps<{
    value?: string
    placeholder?: string
  }>(),
  {
    value: '',
    placeholder: '请输入...',
  },
)

const emit = defineEmits<{ (e: 'onSubmit', value: string): void }>()

function onBack(): void {
  uni.navigateBack({ fail: () => uni.reLaunch({ url: '/pages/home/home' }) })
}

/** 关闭 → 回主页 */
function onHome(): void {
  uni.reLaunch({ url: '/pages/home/home' })
}

function onSubmit(value: string): void {
  emit('onSubmit', value)
}
</script>

<style lang="scss" scoped>
.bar-bg {
  width: 750rpx;
  flex-direction: row;
  background-color: var(--c-brand);
  border-style: solid;
  height: 90rpx;
  padding: 7rpx var(--xf-space-3) 7rpx var(--xf-space-4);
  align-items: center;
}

.icon {
  font-family: 'fontawesome';
  color: var(--xf-text-inverse);
  font-size: 42rpx;
  width: 60rpx;
  text-align: center;
}
</style>
