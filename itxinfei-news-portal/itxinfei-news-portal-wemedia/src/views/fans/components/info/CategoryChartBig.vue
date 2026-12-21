<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：近七日阅读量柱状图（数据变化时重绘）
-->
<template>
  <div class="chart-content">
    <header class="chart-title">近七日阅读量</header>
    <div class="chart">
      <div ref="chartRef" class="chart-box" :style="{ height: height, width: width }" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { useChart, type EChartsOption } from '@/utils/echarts'

interface ReadChartData {
  key: string[]
  value: number[]
}

const props = withDefaults(
  defineProps<{
    width?: string
    height?: string
    chartData?: ReadChartData
  }>(),
  {
    width: '100%',
    height: '350px',
    chartData: () => ({ key: [], value: [] })
  }
)

const chartRef = ref<HTMLElement | null>(null)
const { setOptions } = useChart(chartRef)

function buildOption(charData: ReadChartData): EChartsOption {
  return {
    color: ['#3398DB'],
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        // 坐标轴指示器，坐标轴触发有效
        type: 'shadow' // 默认为直线，可选为：'line' | 'shadow'
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: [
      {
        type: 'category',
        data: charData.key,
        axisTick: {
          alignWithLabel: true
        }
      }
    ],
    yAxis: [
      {
        type: 'value'
      }
    ],
    series: [
      {
        name: '直接访问',
        type: 'bar',
        barWidth: '30%',
        color: '#69b4ff',
        data: charData.value
      }
    ]
  }
}

function render(): void {
  setOptions(buildOption(props.chartData))
}

onMounted(render)

// 数据变化时重绘
watch(
  () => props.chartData,
  () => {
    render()
  },
  { deep: true }
)
</script>

<style lang="scss" scoped>
.chart-content {
  font-size: var(--font-small);

  .chart-title {
    margin: var(--space-5) 0;
  }

  .chart {
    border: var(--border-width) solid var(--line);
    padding-bottom: var(--space-6);
    display: flex;
    justify-content: space-between;

    .chart-box {
      box-sizing: border-box;
    }
  }
}
</style>
