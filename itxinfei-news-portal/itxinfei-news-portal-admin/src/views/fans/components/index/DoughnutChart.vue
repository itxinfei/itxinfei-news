<template>
  <section class="chart">
    <div class="box">
      <div ref="chartEl" class="doughnut" />
    </div>
  </section>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：环形图，依据 data 渲染转化率饼图
 */
import { ref, watch } from 'vue'
import type { EChartsOption } from 'echarts'
import { useEcharts } from '@/composables/useEcharts'

interface DoughnutData {
  btitle?: string
  legend: string[]
  data: { value: number; name: string }[]
}

const props = withDefaults(
  defineProps<{
    height?: string
    data?: DoughnutData
  }>(),
  { height: '380px', data: () => ({ legend: [], data: [] }) }
)

const chartEl = ref<HTMLElement | null>(null)
const { setOption } = useEcharts(chartEl)

function buildOption(): EChartsOption {
  const temp = props.data.legend
  const legend = temp.length > 13 ? temp.slice(0, 14) : temp
  return {
    title: { text: props.data.btitle || '' },
    tooltip: { trigger: 'item', formatter: '{a} <br/>{b}: {c} ({d}%)' },
    legend: { bottom: 0, data: legend },
    series: [
      {
        name: props.data.btitle || '',
        type: 'pie',
        radius: ['50%', '70%'],
        roseType: 'radius',
        avoidLabelOverlap: true,
        label: { show: false, position: 'center' },
        labelLine: { show: false },
        data: props.data.data
      }
    ]
  }
}

watch(
  () => props.data,
  () => setOption(buildOption()),
  { deep: true, immediate: true }
)
</script>

<style lang="scss" scoped>
.chart {
  margin-top: var(--space-2);
  width: 50%;
  float: left;
  font-size: var(--font-base);

  .box {
    background-color: var(--surface-hover);
    overflow: hidden;

    .doughnut {
      float: left;
      height: v-bind('props.height');
      width: 100%;
    }
  }
}
</style>
