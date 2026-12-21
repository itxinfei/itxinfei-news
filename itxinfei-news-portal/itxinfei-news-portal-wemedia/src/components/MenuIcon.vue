<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：菜单图标组件（Element Plus 图标按名称映射，替代原 element-ui 字体图标）
-->
<template>
  <el-icon :size="size">
    <component :is="iconComp" />
  </el-icon>
</template>

<script setup lang="ts">
import { computed, type Component } from 'vue'
import {
  HomeFilled,
  EditPen,
  User,
  Setting
} from '@element-plus/icons-vue'

const props = withDefaults(
  defineProps<{
    /** Element Plus 图标组件名 */
    name: string
    size?: number | string
  }>(),
  {
    size: 16
  }
)

// 菜单配置中的图标名 → Element Plus 图标组件
const iconMap: Record<string, Component> = {
  HomeFilled,
  EditPen,
  User,
  Setting
}

const iconComp = computed(() => iconMap[props.name] ?? HomeFilled)
</script>
