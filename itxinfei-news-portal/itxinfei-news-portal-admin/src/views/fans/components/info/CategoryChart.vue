<template>
  <div class="chart-content">
    <header>头条粉丝</header>
    <div class="chart">
      <div ref="chartEl" class="chart-box" />
      <el-table :data="fansAgePerc">
        <el-table-column prop="age" label="年龄" />
        <el-table-column prop="perc" label="粉丝占比" />
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：粉丝年龄分布柱状图
 */
import { ref, watch } from 'vue'
import type { EChartsOption } from 'echarts'
import { useEcharts } from '@/composables/useEcharts'

const props = withDefaults(
  defineProps<{
    width?: string
    height?: string
    ageRangeKey?: string[]
    ageRangeValue?: number[]
    fansAgePerc?: { age: string; perc: string }[]
  }>(),
  {
    width: '75%',
    height: '350px',
    ageRangeKey: () => [],
    ageRangeValue: () => [],
    fansAgePerc: () => []
  }
)

const chartEl = ref<HTMLElement | null>(null)
const { setOption } = useEcharts(chartEl)

function buildOption(): EChartsOption {
  return {
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    xAxis: [{ type: 'category', data: props.ageRangeKey, axisTick: { alignWithLabel: true } }],
    yAxis: [{ type: 'value' }],
    series: [
      {
        name: '直接访问',
        type: 'bar',
        barWidth: '30%',
        data: props.ageRangeValue
      }
    ]
  }
}

watch(
  () => [props.ageRangeKey, props.ageRangeValue],
  () => setOption(buildOption()),
  { deep: true, immediate: true }
)
</script>

<style lang="scss" scoped>
.chart-content {
  font-size: var(--font-base);

  header {
    margin: var(--space-5) 0;
  }

  .chart {
    border: 1px solid var(--line);
    padding-bottom: var(--space-6);
    display: flex;
    justify-content: space-between;

    .chart-box {
      height: v-bind('props.height');
      width: v-bind('props.width');
    }

    .el-table {
      border-left: 1px solid var(--line);
      margin-left: var(--space-5);
    }
  }
}
</style>
