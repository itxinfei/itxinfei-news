<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：可滑动分页容器，替代 weex wxc-tab-page。
  用 uni-app swiper + 横向 scroll-view 重写，不再依赖 weex Binding/animation。
  父组件通过具名插槽 page-0/page-1... 提供每页内容，监听 @tab-change 加载数据。
-->
<template>
  <view class="tab-page">
    <scroll-view scroll-x class="tab-bar" :show-scrollbar="false">
      <view class="tab-bar-inner">
        <view
          v-for="(t, i) in tabTitles"
          :key="i"
          class="title-item"
          :class="{ 'title-item--active': i === current }"
          @click="switchTo(i)"
        >
          <text class="tab-text" :class="{ 'tab-text--active': i === current }">{{ t.title }}</text>
          <view v-if="hasActiveBottom" class="border-bottom" :class="{ 'border-bottom--active': i === current }" />
        </view>
      </view>
    </scroll-view>
    <swiper
      class="tab-content"
      :current="current"
      :circular="false"
      @change="onSwiperChange"
    >
      <swiper-item v-for="(t, i) in tabTitles" :key="i">
        <slot :name="`page-${i}`" :index="i" />
      </swiper-item>
    </swiper>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface TabItem {
  title: string
  id: string | number
}

const props = withDefaults(
  defineProps<{
    tabTitles: TabItem[]
    initial?: number
    hasActiveBottom?: boolean
  }>(),
  {
    initial: 0,
    hasActiveBottom: true,
  },
)

const emit = defineEmits<{ (e: 'tab-change', page: number): void }>()

const current = ref(props.initial)
let lock = false

/** 点击标签切页 */
function switchTo(page: number): void {
  if (page === current.value || lock) return
  lock = true
  current.value = page
  emit('tab-change', page)
  // swiper 切换有动画，动画结束后解锁
  setTimeout(() => {
    lock = false
  }, 300)
}

/** swiper 滑动结束 */
function onSwiperChange(e: { detail: { current: number } }): void {
  const page = e.detail.current
  if (page === current.value) return
  current.value = page
  emit('tab-change', page)
}
</script>

<style lang="scss" scoped>
.tab-page {
  width: 750rpx;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background-color: var(--bg-card);
}

.tab-bar {
  flex: none;
  width: 750rpx;
  background-color: var(--bg-card);
  border-bottom-width: 1rpx;
  border-bottom-color: var(--bd-2);
}

.tab-bar-inner {
  flex-direction: row;
  width: max-content;
}

.title-item {
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 160rpx;
  height: 80rpx;
  border-right-width: 1rpx;
  border-right-color: var(--bd-2);
  position: relative;
}

.tab-text {
  font-size: 26rpx;
  color: var(--t-3);
  lines: 1;
  text-overflow: ellipsis;
}

.tab-text--active {
  color: var(--t-1);
  font-weight: var(--xf-fw-semibold);
}

.border-bottom {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 6rpx;
  border-radius: var(--xf-radius-sm);
  background-color: transparent;
}

.border-bottom--active {
  width: 36rpx;
  background-color: var(--c-brand);
}

.tab-content {
  flex: 1;
  min-height: 0;
}
</style>
