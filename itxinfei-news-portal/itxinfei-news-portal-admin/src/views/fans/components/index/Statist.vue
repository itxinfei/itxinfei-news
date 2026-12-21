<template>
  <div class="content">
    <el-row :gutter="40">
      <el-col :span="8">
        <div class="grid-content">
          <i class="dot" />
          <div class="info">
            <div class="num">{{ article }} 个</div>
            <span>图文发布量</span>
          </div>
        </div>
      </el-col>
      <el-col :span="8">
        <div class="grid-content">
          <i class="dot" />
          <div class="info">
            <div class="num">{{ likes }} 个</div>
            <span>点赞数量</span>
          </div>
        </div>
      </el-col>
      <el-col :span="8">
        <div class="grid-content">
          <i class="dot" />
          <div class="info">
            <div class="num">{{ collection }}</div>
            <span>收藏量</span>
          </div>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：统计数据卡片
 */
withDefaults(
  defineProps<{
    article?: number
    likes?: number
    collection?: number
  }>(),
  { article: 0, likes: 0, collection: 0 }
)
</script>

<style lang="scss" scoped>
.content {
  padding: 0 var(--space-5) var(--space-5);
}

.el-row {
  .el-col {
    .grid-content {
      background-color: var(--surface-hover);
      padding: var(--space-6) 0;
      display: flex;
      justify-content: center;

      .dot {
        width: 50px;
        height: 50px;
        background-color: var(--brand);
        border-radius: 50%;
      }

      .info {
        margin: 0 0 0 var(--space-2);

        span {
          color: var(--text-body);
          font-size: var(--font-base);
        }

        .num {
          font-size: var(--font-xl);
        }
      }
    }
  }
}
</style>
