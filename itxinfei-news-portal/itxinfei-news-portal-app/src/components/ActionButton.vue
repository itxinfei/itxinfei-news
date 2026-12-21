<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：文章详情工具栏按钮（点赞/不喜欢/评论），对齐源项目 buttons/button.vue
-->
<template>
  <view class="button" @click="onClick">
    <text v-if="icon !== ''" class="icon" :style="{ color: active ? 'var(--c-brand)' : 'var(--t-2)' }">
      {{ icon }}
    </text>
    <text class="text" :style="{ color: active ? 'var(--c-brand)' : 'var(--t-2)' }">{{ displayText }}</text>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    text?: string
    icon?: string
    active?: boolean
    activeText?: string
  }>(),
  {
    text: '',
    icon: '\uf164',
    active: false,
    activeText: '',
  },
)

const emit = defineEmits<{ (e: 'onClick'): void }>()

/** 激活时优先显示 activeText，否则显示原 text */
const displayText = computed(() => (props.active && props.activeText !== '' ? props.activeText : props.text))

function onClick(): void {
  emit('onClick')
}
</script>

<style lang="scss" scoped>
.button {
  border-width: 1rpx;
  border-radius: 30rpx;
  border-color: var(--bd-2);
  line-height: 60rpx;
  flex-direction: row;
  align-items: center;
  padding: var(--xf-space-2) var(--xf-space-3);
  margin: 0 var(--xf-space-2);
}

.icon {
  font-family: 'fontawesome';
  font-size: 32rpx;
  width: 38rpx;
  margin-left: var(--xf-space-1);
  margin-right: 6rpx;
}

.text {
  font-size: 24rpx;
}
</style>
