<template>
  <div class="sidebar">
    <div class="logo">
      <img src="@/assets/logo_admin.png" alt="心飞头条" />
    </div>
    <el-menu
      class="sidebar-el-menu"
      :default-active="defaultRoute"
      background-color="#353b4e"
      text-color="#adafb5"
      active-text-color="#ffffff"
      router
      :collapse="appStore.sidebarCollapsed"
    >
      <SidebarItem v-for="route in items" :key="route.path" :item="route" />
    </el-menu>
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：侧栏，依据菜单配置渲染，高亮当前路由
 */
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import SidebarItem from './SidebarItem.vue'
import { MenuData } from '@/constants/menus'
import { useAppStore } from '@/store/modules/app'

const route = useRoute()
const appStore = useAppStore()

const items = MenuData
const defaultRoute = computed(() => route.path)
</script>

<style lang="scss" scoped>
.sidebar {
  height: 100%;
  overflow: hidden;
}

.logo {
  height: var(--navbar-height);
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #2b3040;

  img {
    height: var(--space-5);
  }
}

.sidebar-el-menu {
  border-right: none;
  height: calc(100% - var(--navbar-height));
}
</style>
