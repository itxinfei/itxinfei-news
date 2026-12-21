<template>
  <div class="chart-content">
    <header>近七日阅读量</header>
    <div class="chart">
      <div ref="chartEl" class="chart-box" />
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：近七日阅读量柱状图
 */
import { ref, watch } from 'vue'
import type { EChartsOption } from 'echarts'
import { useEcharts } from '@/composables/useEcharts'

interface ChartData {
  key: string[]
  value: number[]
}

const props = withDefaults(
  defineProps<{
    height?: string
    chartData?: ChartData
  }>(),
  { height: '350px', chartData: () => ({ key: [], value: [] }) }
)

const chartEl = ref<HTMLElement | null>(null)
const { setOption } = useEcharts(chartEl)

function buildOption(): EChartsOption {
  return {
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    xAxis: [{ type: 'category', data: props.chartData.key, axisTick: { alignWithLabel: true } }],
    yAxis: [{ type: 'value' }],
    series: [
      {
        name: '直接访问',
        type: 'bar',
        barWidth: '30%',
        data: props.chartData.value
      }
    ]
  }
}

watch(
  () => props.chartData,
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
      width: 100%;
    }
  }
}
</style>
