<template>
  <div class="ccwapper" :style="{ height: getHeight() }">
    <div class="left-chart">
      <div ref="chartEl" class="chart" />
    </div>
    <div class="right-chart">
      <div class="title">{{ tip }} ：</div>
      <div ref="textEl" class="numer">{{ value }}</div>
    </div>
    <div class="bar">
      <div /><div /><div /><div /><div />
    </div>
    <div class="bar active">
      <div v-for="i in percentage" :key="i" :style="{ borderColor: color }" />
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：大屏中心进度饼图，带底部刻度条
 */
import { ref, watch } from 'vue'
import type { EChartsOption } from 'echarts'
import { useEcharts } from '@/composables/useEcharts'

const props = defineProps<{
  width: number
  value: number
  color: string
  tip: string
  max: number
}>()

const chartEl = ref<HTMLElement | null>(null)
const textEl = ref<HTMLElement | null>(null)
const { setOption } = useEcharts(chartEl)
const percentage = ref(2)

function getHeight(): string {
  return (props.width / 2800) * 300 + 'px'
}

function chageOption(): void {
  let val = parseInt(((props.value * 100) / props.max).toString())
  percentage.value = Math.ceil(val / 20)
  if (val > 100) val = 100
  const option: EChartsOption = {
    backgroundColor: 'transparent',
    series: [
      {
        type: 'pie',
        radius: ['0%', '65%'],
        label: { position: 'inner' },
        labelLine: { show: false },
        data: [
          { value: 100 - val, itemStyle: { color: 'transparent' } },
          { value: 3, itemStyle: { color: props.color } },
          { value: val - 3, itemStyle: { color: 'transparent' } }
        ]
      },
      {
        type: 'pie',
        radius: ['78%', '85%'],
        avoidLabelOverlap: false,
        label: { position: 'inner' },
        labelLine: { show: false },
        data: [
          { value: 100 - val, itemStyle: { color: '#262a35' } },
          { value: val, itemStyle: { color: props.color } }
        ]
      }
    ]
  }
  setOption(option)
}

watch(
  () => props.value,
  () => {
    chageOption()
  },
  { immediate: true }
)
</script>

<style scoped>
.ccwapper {
  overflow: hidden;
  position: relative;
  width: 100%;
  margin-bottom: var(--space-3);
}

.chart {
  margin: 0 0;
  height: 100%;
  width: 100%;
}

.bar {
  position: absolute;
  bottom: 0;
  width: 100%;
  background: transparent;
}

.bar div {
  float: left;
  width: 17%;
  height: 1px;
  border: 5px solid #102331;
  margin: 0 3px;
}

.active div {
  border: 5px solid var(--screen-accent-cyan);
}

.left-chart {
  float: left;
  width: 50%;
  height: 95%;
}

.right-chart {
  float: left;
}

.title {
  color: #43464b;
  font-size: var(--font-xs);
  margin-top: 30px;
  line-height: 30px;
  text-align: left;
  font-weight: bold;
  font-family: var(--font-sans);
}

.numer {
  font-size: var(--font-md);
  font-weight: bold;
  color: var(--screen-accent-cyan);
}
</style>
