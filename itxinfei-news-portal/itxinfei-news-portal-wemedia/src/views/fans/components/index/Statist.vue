<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：粉丝概况统计汇总卡片（图文发布量 / 点赞数量 / 收藏量）
-->
<template>
  <div class="content">
    <el-row :gutter="24">
      <el-col :span="8">
        <div class="grid-content">
          <i class="dot" />
          <div class="grid-text">
            <div>{{ article }} 个</div>
            <span>图文发布量</span>
          </div>
        </div>
      </el-col>
      <el-col :span="8">
        <div class="grid-content">
          <i class="dot" />
          <div class="grid-text">
            <div>{{ likes }} 个</div>
            <span>点赞数量</span>
          </div>
        </div>
      </el-col>
      <el-col :span="8">
        <div class="grid-content">
          <i class="dot" />
          <div class="grid-text">
            <div>{{ collection }}</div>
            <span>收藏量</span>
          </div>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  collection: number
  likes: number
  article: number
}>()
</script>

<style lang="scss" scoped>
.content {
  padding: 0 var(--space-5) var(--space-5);
}

.el-row {
  .el-col {
    .grid-content {
      background-color: var(--surface-muted);
      padding: var(--space-6) 0;
      display: flex;
      justify-content: center;
      align-items: center;

      .dot {
        width: var(--space-6);
        height: var(--space-6);
        background-color: var(--brand);
        border-radius: 50%;
        flex-shrink: 0;
      }

      .grid-text {
        margin: 0 0 0 var(--space-2);

        span {
          color: var(--text-body);
          font-size: var(--font-small);
        }

        div {
          font-size: var(--font-xl);
        }
      }
    }
  }
}
</style>
