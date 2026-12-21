<template>
  <section class="app-main">
    <router-view v-slot="{ Component }">
      <transition name="fade-transform" mode="out-in">
        <component :is="Component" :key="route.fullPath" />
      </transition>
    </router-view>
  </section>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：内容主区域，带路由切换过渡
 */
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<style scoped>
.app-main {
  min-height: calc(100vh - var(--navbar-height));
  width: 100%;
  position: relative;
  overflow: hidden;
  padding: var(--space-3);
  background-color: var(--surface-page);
}
</style>
