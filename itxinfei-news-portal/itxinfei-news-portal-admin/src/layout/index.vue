<template>
  <div class="app-wrapper" :class="{ 'hide-sidebar': appStore.sidebarCollapsed }">
    <Sidebar class="sidebar-container" />
    <div class="main-container">
      <Navbar />
      <AppMain />
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：主布局，侧栏 + 导航 + 内容区
 */
import { useAppStore } from '@/store/modules/app'
import { AppMain, Navbar, Sidebar } from './components'

const appStore = useAppStore()
</script>

<style lang="scss" scoped>
.app-wrapper {
  position: relative;
  height: 100%;
  width: 100%;
  @include clearfix;
}

.sidebar-container {
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  z-index: 1001;
  width: var(--sidebar-width);
  height: 100%;
  overflow: hidden;
  transition: width 0.28s;
}

.main-container {
  position: relative;
  min-height: 100%;
  margin-left: var(--sidebar-width);
  transition: margin-left 0.28s;
  background-color: var(--surface-page);
}

.hide-sidebar {
  .sidebar-container {
    width: var(--sidebar-collapsed-width);
  }

  .main-container {
    margin-left: var(--sidebar-collapsed-width);
  }
}
</style>
