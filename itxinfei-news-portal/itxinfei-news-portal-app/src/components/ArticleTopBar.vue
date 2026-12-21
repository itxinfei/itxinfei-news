<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：文章详情顶部栏（返回 + 标题 + 更多），对齐源项目 bars/article_top_bar.vue
  weex wxc-minibar → uni-app 自定义导航（view/text）
-->
<template>
  <view class="bar-bg">
    <text class="icon back" @click="onBack"></text>
    <text class="title">{{ displayText }}</text>
    <text class="icon more" @click="onNoAction">···</text>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { noAction } from '@/config'

const props = withDefaults(defineProps<{ text?: string }>(), { text: '文章标题' })

/** 标题超长截断（>12 截到 11 + ...），与源项目口径一致 */
const displayText = computed(() => {
  const t = props.text
  if (t.length > 12) return t.substring(0, 11) + '...'
  return t
})

/** 返回上一页（uni.navigateBack 替代 weex $router.back） */
function onBack(): void {
  uni.navigateBack({ fail: () => uni.reLaunch({ url: '/pages/home/home' }) })
}

/** 更多 → 未实现提示 */
function onNoAction(): void {
  noAction()
}
</script>

<style lang="scss" scoped>
.bar-bg {
  width: 750rpx;
  height: 90rpx;
  flex-direction: row;
  align-items: center;
  padding: 0 var(--xf-space-4);
  background-color: var(--c-brand);
}

.icon {
  font-family: 'fontawesome';
  font-size: 36rpx;
  color: var(--xf-text-inverse);
  width: 80rpx;
  text-align: center;
}

.title {
  flex: 1;
  font-size: 34rpx;
  color: var(--xf-text-inverse);
  font-weight: var(--xf-fw-semibold);
  text-align: center;
}
</style>
