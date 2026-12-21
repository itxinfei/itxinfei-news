<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：明细折线 / 柱状图（父组件通过 ref 调 setOptions 更新数据）
-->
<template>
  <div class="chart-content">
    <div ref="chartRef" class="chart-box" :style="{ height: height, width: width }" />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useChart, type EChartsOption } from '@/utils/echarts'

const props = withDefaults(
  defineProps<{
    width?: string
    height?: string
  }>(),
  {
    width: '100%',
    height: '350px'
  }
)

const chartRef = ref<HTMLElement | null>(null)
const { setOptions } = useChart(chartRef)

/** 默认示例数据，父组件未下发 option 时展示 */
const defaultOption: EChartsOption = {
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  },
  yAxis: {
    type: 'value'
  },
  series: [
    {
      data: [820, 932, 901, 934, 1290, 1330, 1320],
      type: 'line',
      areaStyle: {}
    }
  ]
}

onMounted(() => {
  setOptions(defaultOption)
})

defineExpose({ setOptions })
</script>

<style lang="scss" scoped>
.chart-content {
  padding: 0 var(--space-6);

  .chart-box {
    box-sizing: border-box;
  }
}
</style>
