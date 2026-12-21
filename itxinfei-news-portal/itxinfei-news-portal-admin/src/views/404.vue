<template>
  <div class="nofound">
    <img src="@/assets/404.png" alt="404" @click="goHome" />
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：404 页面
 */
import { useRouter } from 'vue-router'

const router = useRouter()

function goHome(): void {
  router.replace({ path: '/' })
}
</script>

<style scoped>
.nofound {
  width: 100%;
  height: 100%;
}

.nofound img {
  width: 100%;
  height: 100%;
  cursor: pointer;
}
</style>
