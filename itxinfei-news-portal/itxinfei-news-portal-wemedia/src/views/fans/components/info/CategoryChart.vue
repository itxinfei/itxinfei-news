<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：粉丝年龄分布柱状图 + 占比表格
-->
<template>
  <div class="chart-content">
    <header class="chart-title">头条粉丝</header>
    <div class="chart">
      <div ref="chartRef" class="chart-box" :style="{ height: height, width: width }" />
      <el-table :data="fansAgePerc">
        <el-table-column prop="age" label="年龄" />
        <el-table-column prop="perc" label="粉丝占比" />
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { useChart, type EChartsOption } from '@/utils/echarts'

interface AgePerc {
  age: string
  perc: string
}

const props = defineProps<{
  width?: string
  height?: string
  ageRangeValue?: number[]
  ageRangeKey?: string[]
  fansAgePerc?: AgePerc[]
}>()

const chartRef = ref<HTMLElement | null>(null)
const { setOptions } = useChart(chartRef)

function buildOption(): EChartsOption {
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
        data: props.ageRangeKey ?? [],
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
        data: props.ageRangeValue ?? []
      }
    ]
  }
}

function render(): void {
  setOptions(buildOption())
}

onMounted(render)

// 年龄分布数据变化时重绘
watch(
  () => [props.ageRangeValue, props.ageRangeKey],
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
    align-items: flex-start;

    .chart-box {
      box-sizing: border-box;
    }

    .el-table {
      border-left: var(--border-width) solid var(--line);
      margin: var(--space-2) var(--space-5) 0 var(--space-6);
    }
  }
}
</style>
