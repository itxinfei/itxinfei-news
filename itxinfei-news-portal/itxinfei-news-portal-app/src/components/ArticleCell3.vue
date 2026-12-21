<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：文章列表项-多图型（type=2/3），对齐源项目 article_3.vue
-->
<template>
  <view class="list-item">
    <text class="title">{{ formatTitle(data.title) }}</text>
    <view class="item-image">
      <image
        v-for="img in data.image"
        :key="img"
        class="list-image"
        :src="img"
        mode="aspectFill"
      />
    </view>
    <view class="item-l">
      <view class="tags">
        <text class="tags-text tags-icon">{{ data.icon }}</text>
        <text class="tags-text">{{ data.source }}</text>
        <text class="tags-text">评论 {{ data.comment }}</text>
        <text class="tags-text">{{ formatDate(data.date) }}</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { format13 } from '@/utils/date'
import type { ArticleItem } from '@/api'

const props = defineProps<{ data: ArticleItem }>()

/** 毫秒时间戳 → yyyy-MM-dd */
function formatDate(time: number): string {
  return format13(time)
}

/** 标题超长截断（>20 截到 19），与源项目口径一致 */
function formatTitle(title: string): string {
  if (title.length > 20) return title.substring(0, 19)
  return title
}

void props
</script>

<style lang="scss" scoped>
@import '../styles/article-list.scss';

.list-item {
  height: 280rpx;
}

.item-image {
  flex-direction: row;
  padding: var(--xf-space-1) var(--xf-space-2) 0;
  justify-content: space-around;
}

.list-image {
  width: 240rpx;
  height: 160rpx;
}

.item-l {
  flex-direction: column;
}
</style>
