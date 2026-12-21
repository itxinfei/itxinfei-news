<template>
  <div class="wtitle">
    <div class="text">{{ text }}</div>
    <div class="area topR" />
    <div class="area topL" />
    <div class="area bottomL" />
    <div class="area bottomR" />
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：大屏板块标题，带四角装饰
 */
defineProps<{ text: string }>()
</script>

<style scoped>
.wtitle {
  overflow: hidden;
  position: relative;
  width: 100%;
}

.area {
  height: 1px;
  width: 3%;
  border: 2px solid var(--screen-line);
  position: absolute;
}

.topL {
  top: 1px;
  left: 3px;
}

.topR {
  top: 1px;
  right: 3px;
}

.bottomL {
  bottom: 1px;
  left: 3px;
}

.bottomR {
  bottom: 1px;
  right: 3px;
}

.text {
  border-top: 1px solid var(--screen-line);
  border-bottom: 1px solid var(--screen-line);
  line-height: 35px;
  margin: 3px;
  font-size: var(--font-sm);
  color: var(--screen-text);
  font-family: var(--font-sans);
}
</style>
