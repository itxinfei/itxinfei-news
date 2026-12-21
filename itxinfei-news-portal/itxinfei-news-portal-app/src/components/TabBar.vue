<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：底部菜单栏，替代源项目 menus/menu.vue。
  主页/我的为真实路由（uni.reLaunch），问题/视频走未实现提示。
-->
<template>
  <view class="tabbar">
    <view
      v-for="(t, i) in tabs"
      :key="i"
      class="tab"
      :class="{ 'tab--active': t.key === active }"
      @click="onTap(t)"
    >
      <view class="tab__ico">
        <text class="tab__icon" :style="{ color: t.key === active ? 'var(--c-brand)' : 'var(--t-3)' }">
          {{ t.icon }}
        </text>
        <view v-if="t.badge" class="tab__badge">
          <text class="tab__badge-txt">{{ t.badge > 99 ? '99+' : t.badge }}</text>
        </view>
        <view v-else-if="t.dot" class="tab__dot" />
      </view>
      <text class="tab__label" :class="{ 'tab__label--active': t.key === active }">{{ t.title }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { noAction } from '@/config'

/** active 由父页面传入（home/my） */
withDefaults(defineProps<{ active?: string }>(), { active: 'home' })

interface Tab {
  key: string
  title: string
  icon: string
  badge?: number
  dot?: boolean
}

const tabs: Tab[] = [
  { key: 'home', title: '主页', icon: '' },
  { key: 'question', title: '问题', icon: '' },
  { key: 'video', title: '视频', icon: '', badge: 5 },
  { key: 'my', title: '我的', icon: '', dot: true },
]

function onTap(t: Tab): void {
  if (t.key === 'home') {
    uni.reLaunch({ url: '/pages/home/home' })
  } else if (t.key === 'my') {
    uni.reLaunch({ url: '/pages/my/my' })
  } else {
    noAction()
  }
}
</script>

<style lang="scss" scoped>
.tabbar {
  flex: none;
  display: flex;
  align-items: stretch;
  height: 100rpx;
  padding-bottom: var(--safe-bottom, 0px);
  background-color: var(--bg-card);
  border-top-width: 1rpx;
  border-top-color: var(--bd-2);
  width: 750rpx;
}

.tab {
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6rpx;
  height: 100rpx;
}

.tab__ico {
  position: relative;
  width: 48rpx;
  height: 48rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.tab__icon {
  font-family: 'fontawesome';
  font-size: 44rpx;
}

.tab__label {
  font-size: 22rpx;
  color: var(--t-3);
  line-height: 1;
}

.tab__label--active {
  color: var(--t-1);
  font-weight: var(--xf-fw-medium);
}

.tab__badge {
  position: absolute;
  top: -8rpx;
  right: -20rpx;
  min-width: 28rpx;
  height: 28rpx;
  padding: 0 7rpx;
  border-radius: var(--xf-radius-full);
  background-color: var(--c-warning);
  display: flex;
  align-items: center;
  justify-content: center;
}

.tab__badge-txt {
  color: var(--xf-text-inverse);
  font-size: 18rpx;
  font-weight: var(--xf-fw-semibold);
  line-height: 1;
}

.tab__dot {
  position: absolute;
  top: -4rpx;
  right: -10rpx;
  width: 16rpx;
  height: 16rpx;
  border-radius: var(--xf-radius-full);
  background-color: var(--c-warning);
}
</style>
