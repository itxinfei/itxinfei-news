<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：粉丝概况占比环形图（数据变化时重绘，图例超过 13 项截断）
-->
<template>
  <section class="chart">
    <div class="box">
      <div ref="chartRef" class="doughnut" :style="{ height: height, width: width }" />
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { useChart, type EChartsOption } from '@/utils/echarts'

interface PieEntry {
  title: string
  legend: string[]
  data: { value: number; name: string }[]
}

const props = withDefaults(
  defineProps<{
    width?: string
    height?: string
    data: PieEntry
  }>(),
  {
    width: '100%',
    height: '380px'
  }
)

const chartRef = ref<HTMLElement | null>(null)
const { setOptions } = useChart(chartRef)

function buildOption(entry: PieEntry): EChartsOption {
  const legend = [...entry.legend]
  if (legend.length > 13) {
    // 图例过多时截断，避免环形图拥挤
    legend.splice(0, 14)
  }
  return {
    title: { text: entry.title },
    tooltip: { trigger: 'item', formatter: '{a} <br/>{b}: {c} ({d}%)' },
    legend: { y: 'bottom', data: legend },
    color: ['#ED4040', '#ffab2e', '#27ba9b', '#0398ff', '#9b8cff', '#30b08f', '#f5a623', '#4ab7bd'],
    series: [
      {
        name: entry.title,
        type: 'pie',
        radius: ['50%', '70%'],
        roseType: 'radius',
        avoidLabelOverlap: true,
        label: {
          show: false,
          position: 'center'
        },
        labelLine: {
          show: false
        },
        data: entry.data
      }
    ]
  }
}

function render(): void {
  if (props.data) {
    setOptions(buildOption(props.data))
  }
}

onMounted(render)

// 数据变化时重绘
watch(
  () => props.data,
  () => {
    render()
  },
  { deep: true }
)
</script>

<style lang="scss" scoped>
.chart {
  margin-top: var(--space-3);
  width: 50%;
  float: left;
  font-size: var(--font-small);

  .box {
    background-color: var(--fill-hover);
    overflow: hidden;

    .doughnut {
      float: left;
      box-sizing: border-box;
    }
  }
}
</style>
