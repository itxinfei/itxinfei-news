<template>
  <div class="dashboard">
    <UserInfo />
    <el-row :gutter="10">
      <el-col :span="15">
        <Article />
        <News />
      </el-col>
      <el-col :span="9">
        <RaddarChart />
        <DoughnutChart />
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：首页工作台，用户信息 + 图文动态 + 数据图表
 */
import UserInfo from './components/UserInfo.vue'
import Article from './components/Article.vue'
import News from './components/News.vue'
import RaddarChart from './components/RaddarChart.vue'
import DoughnutChart from './components/DoughnutChart.vue'
</script>

<style scoped>
.dashboard {
  width: 100%;
}
</style>
