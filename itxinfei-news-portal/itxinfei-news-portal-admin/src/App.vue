<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：应用根组件，仅承载路由出口
 */
document.title = '欢迎登录-心飞头条平台管理系统'
</script>

<style lang="scss">
#app {
  height: 100%;
  font-family: var(--font-sans);
  color: var(--text-body);
}
</style>
