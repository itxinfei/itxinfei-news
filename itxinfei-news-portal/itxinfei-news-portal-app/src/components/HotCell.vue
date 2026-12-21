<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：热搜词单元格，对齐源项目 cells/search_1.vue
-->
<template>
  <view class="cell-body" @click="onClick">
    <text class="title">{{ title }}</text>
    <text v-if="tip !== '' || type !== ''" class="icon" :style="{ backgroundColor: getColor() }">
      {{ getText() }}
    </text>
  </view>
</template>

<script setup lang="ts">
const props = defineProps<{
  title: string
  tip?: string
  type?: string
}>()

const emit = defineEmits<{ (e: 'onClick', title: string): void }>()

/** 徽标颜色按热度类型映射到语义 token */
function getColor(): string {
  if (props.tip === '热' || props.type === '0') return 'var(--c-danger)'
  if (props.tip === '荐' || props.type === '1') return 'var(--c-success)'
  if (props.tip === '新' || props.type === '2') return 'var(--c-warning)'
  if (props.tip === '火' || props.type === '3') return 'var(--c-danger)'
  if (props.tip === '精' || props.type === '4') return 'var(--c-success)'
  if (props.tip === '亮' || props.type === '5') return 'var(--c-purple)'
  return 'var(--bd-1)'
}

/** 徽标文字 */
function getText(): string {
  if (props.tip === '热' || props.type === '0') return '热'
  if (props.tip === '荐' || props.type === '1') return '荐'
  if (props.tip === '新' || props.type === '2') return '新'
  if (props.tip === '火' || props.type === '3') return '火'
  if (props.tip === '精' || props.type === '4') return '精'
  if (props.tip === '亮' || props.type === '5') return '亮'
  return ''
}

function onClick(): void {
  emit('onClick', props.title)
}
</script>

<style lang="scss" scoped>
.cell-body {
  flex: 1;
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
  font-size: 24rpx;
  color: var(--xf-text-inverse);
  background-color: var(--c-danger);
  border-radius: var(--xf-radius-sm);
  padding: 2rpx var(--xf-space-1);
}
</style>
