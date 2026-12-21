<template>
  <div class="content">
    <header class="header">
      <span>{{ name }}</span>
      <div class="legend">
        <span class="m">{{ legend[0] }}（{{ percentage }}%）</span>
        <span class="f">{{ legend[1] }}（{{ 100 - percentage }}%）</span>
      </div>
    </header>
    <el-progress :percentage="percentage" :stroke-width="30" text-inside />
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：占比进度条
 */
withDefaults(
  defineProps<{
    name: string
    percentage: number
    legend?: string[]
  }>(),
  { legend: () => ['', ''] }
)
</script>

<style lang="scss" scoped>
.content {
  font-size: var(--font-base);

  .header {
    margin: var(--space-5) 0;
    display: flex;
    justify-content: space-between;

    .legend {
      .m,
      .f {
        position: relative;
        margin-left: var(--space-5);

        &::before {
          content: '';
          position: absolute;
          width: 10px;
          height: 10px;
          left: -15px;
          top: 6px;
          border-radius: var(--radius-sm);
        }
      }

      .m::before {
        background-color: var(--brand);
      }

      .f::before {
        background-color: var(--state-warning);
      }
    }
  }
}
</style>
