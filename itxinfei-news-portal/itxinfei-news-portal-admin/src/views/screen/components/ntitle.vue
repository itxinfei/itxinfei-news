<template>
  <div class="ntitle">
    <div class="text">/ {{ text }}</div>
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：大屏小标题
 */
defineProps<{ text: string }>()
</script>

<style scoped>
.ntitle {
  overflow: hidden;
  position: relative;
  padding: var(--space-2) 0;
  width: 100%;
}

.text {
  line-height: 35px;
  margin: 3px;
  font-size: var(--font-sm);
  color: var(--screen-text);
  text-align: left;
  font-family: var(--font-sans);
}
</style>
