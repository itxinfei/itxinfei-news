<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：文章列表项-纯文字型（type=0），对齐源项目 article_0.vue
-->
<template>
  <view class="list-item">
    <text class="title">{{ data.title }}</text>
    <view class="tags">
      <text class="tags-text tags-icon">{{ data.icon }}</text>
      <text class="tags-text">{{ data.source }}</text>
      <text class="tags-text">评论 {{ data.comment }}</text>
      <text class="tags-text date">{{ formatDate(data.date) }}</text>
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

// props 仅用于模板渲染，显式引用避免未使用告警
void props
</script>

<style lang="scss" scoped>
@import '../styles/article-list.scss';
</style>
