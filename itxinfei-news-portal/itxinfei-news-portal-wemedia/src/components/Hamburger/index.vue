<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：折叠按钮（顶栏左侧，点击切换侧边栏开合）
-->
<template>
  <div :class="{ 'is-active': isActive }" class="hamburger" @click="onToggle">
    <svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
      <path
        d="M408 442h480c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8H408c-4.4 0-8 3.6-8 8v56c0 4.4 3.6 8 8 8zm-8 204c0 4.4 3.6 8 8 8h480c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8H408c-4.4 0-8 3.6-8 8v56zm504-486H120c-4.4 0-8 3.6-8 8v56c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8zm0 632H120c-4.4 0-8 3.6-8 8v56c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8zM142.4 642.1L298.7 519a8.84 8.84 0 0 0 0-13.9L142.4 381.9c-5.8-4.6-14.4-.5-14.4 6.9v246.3a8.9 8.9 0 0 0 14.4 7z"
      />
    </svg>
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    isActive?: boolean
  }>(),
  {
    isActive: false
  }
)

const emit = defineEmits<{
  (e: 'toggleClick'): void
}>()

function onToggle(): void {
  emit('toggleClick')
}

// 供模板使用（保留 props 引用，避免未使用告警）
void props
</script>

<style lang="scss" scoped>
.hamburger {
  display: inline-block;
  cursor: pointer;

  &.is-active {
    transform: rotate(180deg);
    transition: transform 0.3s;
  }
}
</style>
