<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：启动闪屏页，对齐源项目 pages/load_screen/index.vue
  weex animation.transition → uni-app CSS 透明度过渡
-->
<template>
  <view ref="bg" class="wrapper" :class="{ 'wrapper--fade': fading }">
    <image class="img" src="/static/images/load_screen.png" mode="aspectFit" />
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { getToken } from '@/api'

const bg = ref<null | HTMLElement>(null)
const fading = ref(false)

onLoad(() => {
  // 闪屏停留 2 秒后淡出跳转，与源项目一致
  setTimeout(() => {
    fading.value = true
    setTimeout(() => {
      const target = getToken() ? '/pages/home/home' : '/pages/login/login'
      uni.reLaunch({ url: target })
    }, 800)
  }, 2000)
})
</script>

<style lang="scss" scoped>
.wrapper {
  flex: 1;
  width: 750rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--bg-body);
  transition: opacity 0.8s ease;
}

.wrapper--fade {
  opacity: 0;
}

.img {
  flex: 1;
  width: 750rpx;
}
</style>
