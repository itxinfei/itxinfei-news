<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：搜索按钮，对齐源项目 inputs/search_buttion.vue
-->
<template>
  <view class="body" :style="bodyStyle" @click="onClick">
    <text class="icon" :style="iconStyle">{{ icon }}</text>
    <text class="text">搜索</text>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    flex?: number
    height?: number
    icon?: string
    leftWidth?: string
    rightWidth?: string
  }>(),
  {
    flex: 1,
    height: 70,
    icon: '\uf044',
    leftWidth: '0',
    rightWidth: '0',
  },
)

const emit = defineEmits<{ (e: 'onClick'): void }>()

const bodyStyle = computed(() => ({
  marginLeft: props.leftWidth + 'rpx',
  marginRight: props.rightWidth + 'rpx',
  borderColor: 'var(--c-brand)',
  flex: String(props.flex),
  height: `${props.height}rpx`,
}))

const iconStyle = computed(() => ({
  width: `${props.height - 30}rpx`,
  height: `${props.height - 10}rpx`,
  lineHeight: `${props.height - 10}rpx`,
  fontSize: `${(props.height / 70) * 32}rpx`,
}))

function onClick(): void {
  emit('onClick')
}
</script>

<style lang="scss" scoped>
.body {
  background-color: var(--c-brand);
  flex-direction: row;
  justify-content: center;
  align-items: center;
  border-radius: 40rpx;
}

.icon {
  color: var(--xf-text-inverse);
  font-family: 'fontawesome';
  font-size: 28rpx;
}

.text {
  color: var(--xf-text-inverse);
  font-size: 28rpx;
}
</style>
