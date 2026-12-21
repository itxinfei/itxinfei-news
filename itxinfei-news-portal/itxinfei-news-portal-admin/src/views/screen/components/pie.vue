<template>
  <div class="pwapper" :style="{ height: getHeight() }">
    <div ref="chartEl" class="chart" />
    <div class="text">{{ type }} - {{ value }} %</div>
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：大屏占比饼图（环形）
 */
import { ref, watch } from 'vue'
import type { EChartsOption } from 'echarts'
import { useEcharts } from '@/composables/useEcharts'

const props = defineProps<{
  width: number
  value: number
  color: string
  type: string
}>()

const chartEl = ref<HTMLElement | null>(null)
const { setOption } = useEcharts(chartEl)

function getHeight(): string {
  return (props.width / 2800) * 230 + 'px'
}

function chageOption(): void {
  const option: EChartsOption = {
    backgroundColor: 'transparent',
    series: [
      {
        type: 'pie',
        radius: ['0%', '65%'],
        label: { position: 'inner' },
        labelLine: { show: false },
        data: [
          { value: props.value, itemStyle: { color: props.color } },
          { value: 100 - props.value, itemStyle: { color: 'transparent' } }
        ]
      },
      {
        type: 'pie',
        radius: ['78%', '85%'],
        avoidLabelOverlap: false,
        label: { position: 'inner' },
        labelLine: { show: false },
        data: [{ value: 100, itemStyle: { color: '#262a35' } }]
      }
    ]
  }
  setOption(option)
}

watch(
  () => props.value,
  () => chageOption(),
  { immediate: true }
)
</script>

<style scoped>
.pwapper {
  padding-bottom: var(--space-3);
}

.chart {
  margin: 0 0;
  height: 90%;
}

.text {
  color: var(--screen-text);
  font-size: var(--font-xs);
  font-family: var(--font-sans);
}
</style>
