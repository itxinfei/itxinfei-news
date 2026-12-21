<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：文章列表项-左文右图型（type=1），对齐源项目 article_1.vue
-->
<template>
  <view class="list-item">
    <view class="list-lr">
      <view class="item-l">
        <text class="title">{{ formatTitle(data.title) }}</text>
        <view class="tags">
          <text class="tags-text tags-icon">{{ data.icon }}</text>
          <text class="tags-text">{{ data.source }}</text>
          <text class="tags-text">评论 {{ data.comment }}</text>
        </view>
      </view>
      <view class="item-r">
        <image class="list-image" :src="data.image[0]" mode="aspectFill" />
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import type { ArticleItem } from '@/api'

const props = defineProps<{ data: ArticleItem }>()

/** 标题超长截断，与源项目口径一致（>32 截到 31） */
function formatTitle(title: string): string {
  if (title.length > 32) return title.substring(0, 31)
  return title
}

void props
</script>

<style lang="scss" scoped>
@import '../styles/article-list.scss';

.list-lr {
  flex-direction: row;
  justify-content: space-around;
}

.item-l {
  width: 550rpx;
}

.item-r {
  width: 180rpx;
  margin: var(--xf-space-1) var(--xf-space-2);
}

.list-image {
  width: 180rpx;
  height: 160rpx;
}
</style>
