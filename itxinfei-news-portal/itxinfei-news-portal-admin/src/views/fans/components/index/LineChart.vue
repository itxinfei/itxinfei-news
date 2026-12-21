<template>
  <div class="chart-content">
    <div ref="chartEl" class="chart-box" />
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：折线图，父组件通过 ref 调用 setOptions 更新数据
 */
import { ref, onMounted } from 'vue'
import type { EChartsOption } from 'echarts'
import { useEcharts } from '@/composables/useEcharts'

const props = withDefaults(
  defineProps<{
    height?: string
  }>(),
  { height: '350px' }
)

const chartEl = ref<HTMLElement | null>(null)
const { setOption } = useEcharts(chartEl)

/** 供父组件调用更新图表 */
function setOptions(option: EChartsOption): void {
  setOption(option)
}

onMounted(() => {
  const defaultOption: EChartsOption = {
    xAxis: { type: 'category', boundaryGap: false, data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
    yAxis: { type: 'value' },
    series: [{ data: [820, 932, 901, 934, 1290, 1330, 1320], type: 'line', areaStyle: {} }]
  }
  setOption(defaultOption)
})

defineExpose({ setOptions })
</script>

<style lang="scss" scoped>
.chart-content {
  padding: 0 var(--space-6);
}

.chart-box {
  height: v-bind('props.height');
  width: 100%;
}
</style>
