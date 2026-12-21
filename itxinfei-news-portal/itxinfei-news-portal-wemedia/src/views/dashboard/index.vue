<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：首页工作台（账号信息 + 最新图文 / 动态 + 粉丝与图文图表）
-->
<template>
  <div class="dashboard-page">
    <user-info />
    <el-row :gutter="12">
      <el-col :span="15">
        <article-list />
        <news-list />
      </el-col>
      <el-col :span="9">
        <fans-radar-chart />
        <article-doughnut-chart />
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import UserInfo from './components/UserInfo.vue'
import ArticleList from './components/Article.vue'
import NewsList from './components/News.vue'
import FansRadarChart from './components/RaddarChart.vue'
import ArticleDoughnutChart from './components/DoughnutChart.vue'
</script>

<style lang="scss" scoped>
.dashboard-page {
  .el-row {
    margin-top: var(--space-3);
  }
}
</style>
