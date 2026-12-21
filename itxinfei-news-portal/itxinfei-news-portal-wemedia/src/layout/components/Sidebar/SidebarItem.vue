<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：侧边栏菜单项（含子菜单渲染与图标映射）
-->
<template>
  <div class="menu-wrapper">
    <template v-if="item.children && item.children.length > 0">
      <el-submenu :index="item.path" :key="item.path">
        <template #title>
          <menu-icon v-if="item.icon" :name="item.icon" class="menu-icon" />
          <span>{{ item.title }}</span>
        </template>
        <el-menu-item
          v-for="subItem in item.children"
          :key="subItem.path"
          :index="subItem.path"
        >
          {{ subItem.title }}
        </el-menu-item>
      </el-submenu>
    </template>
    <template v-else>
      <el-menu-item :index="item.path" :key="item.path">
        <menu-icon v-if="item.icon" :name="item.icon" class="menu-icon" />
        <span>{{ item.title }}</span>
      </el-menu-item>
    </template>
  </div>
</template>

<script setup lang="ts">
import MenuIcon from '@/components/MenuIcon.vue'
import type { MenuNode } from '@/constants/menus'

defineProps<{
  item: MenuNode
}>()
</script>

<style lang="scss" scoped>
.menu-wrapper {
  overflow-x: hidden;
}

.menu-icon {
  margin-right: var(--space-2);
}
</style>
