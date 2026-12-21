<template>
  <div ref="chartEl" class="chart" :style="{ height: getHeight() }" />
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：大屏地图热点图（echarts 世界地图）
 */
import { ref, watch, onMounted } from 'vue'
import * as echarts from 'echarts'
import type { EChartsOption } from 'echarts'
import { useEcharts } from '@/composables/useEcharts'

const props = defineProps<{
  width: number
  value: { name?: string; value?: [number, number] } | null
}>()

const chartEl = ref<HTMLElement | null>(null)
const { chart, setOption } = useEcharts(chartEl)
const maps: { name: string; value: [number, number] }[] = []

function getHeight(): string {
  return (props.width / 2800) * 270 + 'px'
}

function reDraw(): void {
  const option = {
    backgroundColor: 'transparent',
    geo: {
      map: 'world',
      silent: true,
      label: { emphasis: { show: true, areaColor: '#39c6da' } },
      itemStyle: {
        normal: { borderWidth: 0.3, color: '#39c6da', borderColor: '#ffffff' },
        emphasis: { borderWidth: 0.3, color: '#fe4f3c', borderColor: '#ffffff' }
      },
      left: 3,
      right: 3,
      top: 0,
      zoom: 1,
      roam: false
    },
    series: [
      {
        type: 'effectScatter',
        coordinateSystem: 'geo',
        symbolSize: 20,
        symbol: 'pin',
        data: maps,
        showEffectOn: 'render',
        rippleEffect: { brushType: 'stroke' },
        hoverAnimation: true,
        itemStyle: {
          normal: { color: '#fff', shadowBlur: 30, shadowColor: '#fe4f3c' }
        }
      }
    ]
  } as unknown as EChartsOption
  setOption(option)
}

watch(
  () => props.value,
  (val) => {
    if (val && val.value) {
      if (maps.length > 50) {
        maps.splice(0, 10)
      }
      maps.push({ name: val.name || '', value: val.value })
      reDraw()
    }
  },
  { deep: true }
)

onMounted(() => {
  // 确保地图已注册
  reDraw()
})

defineExpose({ chart })
</script>

<style scoped>
.chart {
  margin: var(--space-3) 0 0;
}
</style>
