<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：侧边栏（菜单数据驱动，路由模式跳转，折叠态由 app store 控制）
-->
<template>
  <div class="sidebar">
    <div class="logo">
      <img src="@/assets/logo_admin.png" alt="心飞头条自媒体" />
    </div>
    <el-menu
      class="sidebar-el-menu"
      :default-active="defaultRoute"
      :collapse="!sidebar.opened"
      :collapse-transition="false"
      background-color="var(--surface-card)"
      text-color="var(--text-body)"
      active-text-color="var(--brand)"
      router
    >
      <sidebar-item v-for="route in items" :key="route.path" :item="route" />
    </el-menu>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import SidebarItem from './SidebarItem.vue'
import { MenuData } from '@/constants/menus'
import { useAppStore } from '@/store/modules/app'

const appStore = useAppStore()
const route = useRoute()

const items = MenuData
const sidebar = appStore.sidebar

// active 的菜单在刷新页面时同样高亮显示
const defaultRoute = computed(() => route.path)
</script>

<style lang="scss" scoped>
.sidebar {
  height: 100%;
  display: flex;
  flex-direction: column;

  .logo {
    height: var(--header-h);
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--surface-card);
    border-bottom: var(--border-width) solid var(--line);
    overflow: hidden;

    img {
      height: calc(var(--header-h) - var(--space-5));
      object-fit: contain;
    }
  }

  .el-menu {
    border: none;
    flex: 1 1 0;
    min-height: 0;
  }
}
</style>
