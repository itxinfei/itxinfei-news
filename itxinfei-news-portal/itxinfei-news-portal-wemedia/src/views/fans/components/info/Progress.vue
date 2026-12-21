<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：双值进度条（如性别分布：主色 + 补色的占比展示）
-->
<template>
  <div class="content">
    <header class="progress-header">
      <span>{{ name }}</span>
      <div class="legend">
        <span class="m">{{ legend[0] }}（{{ percentage }}%）</span>
        <span class="f">{{ legend[1] }}（{{ 100 - percentage }}%）</span>
      </div>
    </header>
    <el-progress :text-inside="true" :stroke-width="30" :percentage="percentage" color="var(--state-info)" />
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    name: string
    percentage: number
    legend?: string[]
  }>(),
  {
    legend: () => ['', '']
  }
)
</script>

<style lang="scss" scoped>
.content {
  font-size: var(--font-small);

  .progress-header {
    margin: var(--space-5) 0;
    display: flex;
    justify-content: space-between;

    .legend {
      display: flex;

      span {
        position: relative;
        margin-left: var(--space-4);

        &:before {
          content: '';
          position: absolute;
          width: var(--space-2);
          height: var(--space-2);
          left: calc(var(--space-4) * -1 - var(--space-2));
          top: var(--space-1);
          border-radius: var(--radius-sm);
        }

        &.m:before {
          background-color: var(--state-info);
        }

        &.f:before {
          background-color: var(--state-warning);
        }
      }
    }
  }
}
</style>
