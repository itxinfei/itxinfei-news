<template>
  <div class="pwapper" :style="{ height: getHeight() }">
    <div ref="chartEl" class="chart" />
    <div ref="textEl" class="textCenter" :style="{ top: getTextHeight(), fontSize: getFontSize(), color: color }">{{ value }}</div>
    <div class="text">{{ type }}</div>
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：大屏数值环形图，中心显示数值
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
const textEl = ref<HTMLElement | null>(null)
const { setOption } = useEcharts(chartEl)
const chaged = ref(false)

function getFontSize(): string {
  return (props.width / 2800) * 32 + 'px'
}

function getHeight(): string {
  return (props.width / 2800) * 235 + 'px'
}

function getTextHeight(): string {
  return ((props.width / 2800) * 165) / 2 + 'px'
}

function chageOption(): void {
  const option: EChartsOption = {
    backgroundColor: 'transparent',
    series: [
      {
        type: 'pie',
        radius: ['78%', '85%'],
        avoidLabelOverlap: false,
        label: { position: 'inner' },
        labelLine: { show: false },
        data: [{ value: 100, itemStyle: { color: props.color } }]
      }
    ]
  }
  setOption(option)
}

watch(
  () => props.value,
  () => {
    chaged.value = true
  }
)

// 数值变化时重绘（替代 jquery textillate 动画）
watch(chaged, (val) => {
  if (val && textEl.value) {
    textEl.value.textContent = String(props.value)
    chaged.value = false
  }
})
</script>

<style scoped>
.pwapper {
  position: relative;
}

.chart {
  margin: 0 0;
  height: 87%;
}

.textCenter {
  position: absolute;
  font-weight: bold;
  font-size: var(--font-xl);
  align-items: center;
  vertical-align: middle;
  color: var(--state-success);
  height: 100%;
  width: 100%;
  background-color: transparent;
  display: flex;
  justify-content: center;
}

.text {
  color: var(--screen-text);
  font-size: var(--font-xs);
  font-family: var(--font-sans);
}
</style>
