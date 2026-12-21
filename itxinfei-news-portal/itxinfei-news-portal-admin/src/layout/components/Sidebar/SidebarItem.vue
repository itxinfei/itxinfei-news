<template>
  <div class="menu-wrapper">
    <template v-if="item.children && item.children.length > 1">
      <el-sub-menu :index="item.path" :key="item.path">
        <template #title>
          <el-icon v-if="item.icon"><component :is="iconMap[item.icon]" /></el-icon>
          <span>{{ item.title }}</span>
        </template>
        <el-menu-item v-for="subItem in item.children" :key="subItem.path" :index="subItem.path">
          {{ subItem.title }}
        </el-menu-item>
      </el-sub-menu>
    </template>
    <template v-else-if="item.path === '/screen'">
      <el-menu-item :index="item.path" :key="item.path" :disabled="true">
        <el-icon v-if="item.icon"><component :is="iconMap[item.icon]" /></el-icon>
        <router-link target="_blank" :to="{ path: item.path }">{{ item.title }}</router-link>
      </el-menu-item>
    </template>
    <template v-else>
      <el-menu-item :index="item.path" :key="item.path">
        <el-icon v-if="item.icon"><component :is="iconMap[item.icon]" /></el-icon>
        <span>{{ item.title }}</span>
      </el-menu-item>
    </template>
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：侧栏菜单项，支持子菜单、大屏外链、普通项
 */
import {
  HomeFilled,
  User,
  EditPen,
  DataLine,
  Setting,
  FullScreen
} from '@element-plus/icons-vue'
import type { Component } from 'vue'
import type { MenuItem } from '@/constants/menus'

defineProps<{
  item: MenuItem
}>()

const iconMap: Record<string, Component> = {
  HomeFilled,
  User,
  EditPen,
  DataLine,
  Setting,
  FullScreen
}
</script>

<style scoped>
.menu-wrapper {
  overflow: hidden;
}
</style>
