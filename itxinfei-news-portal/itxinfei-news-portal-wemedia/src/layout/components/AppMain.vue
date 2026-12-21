<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：主内容区（路由出口 + 页面切换过渡）
-->
<template>
  <section class="app-main">
    <transition name="fade-transform" mode="out-in">
      <router-view />
    </transition>
  </section>
</template>

<script setup lang="ts">
</script>

<style lang="scss" scoped>
.app-main {
  /* 84 = navbar + tags-view = 50 + 34 */
  min-height: calc(100vh - var(--header-h));
  width: 100%;
  position: relative;
  overflow: hidden;
  background-color: var(--surface-page);
  padding: var(--space-3);
  box-sizing: border-box;
}
</style>
