<template>
  <div class="wcore" :style="{ height: getHeightPx() }">
    <div ref="spirographsEl" class="spirographs" :style="{ height: getHeightPx() }" />
    <div class="text" :style="{ height: getHeightPx(), lineHeight: getHeightPx() }">
      <span ref="textEl">{{ displayValue }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：大屏中心螺旋图（d3），中心显示数值
 */
import { ref, watch, onMounted } from 'vue'
import * as d3 from 'd3'
import D3To from './data/d3ToCore'

const props = defineProps<{
  width: number
  value: number
}>()

const spirographsEl = ref<HTMLElement | null>(null)
const textEl = ref<HTMLElement | null>(null)
const chaged = ref(false)
const displayValue = ref('WELCOME-TO-ITXINFEI-SCREEN')

function getValue(): string {
  const p = Math.floor(Math.random() * 1000) % 5
  if (p === 0) {
    return 'WELCOME-TO-ITXINFEI-SCREEN'
  }
  return (props.value || 0).toString().replace(/(\d)(?=(?:\d{3})+$)/g, '$1,')
}

function getHeightPx(): string {
  return getHeight() + 'px'
}

function getHeight(): number {
  return 255
}

function init(): void {
  const height = getHeight()
  const width = (spirographsEl.value?.offsetWidth || 400) * 0.9
  const svg = d3.select(spirographsEl.value as HTMLElement).append('svg').attr('width', width).attr('height', height)
  D3To.init(svg as never, width, height)
  D3To.draw()
}

watch(
  () => props.value,
  () => {
    chaged.value = true
  }
)

watch(chaged, (val) => {
  if (val && textEl.value) {
    displayValue.value = getValue()
    chaged.value = false
  }
})

onMounted(() => {
  init()
})
</script>

<style scoped>
.wcore {
  overflow: hidden;
  position: relative;
  margin: var(--space-4) 0 var(--space-3);
  width: 100%;
}

.spirographs {
  width: 100%;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 998;
}

.text {
  z-index: 999;
  position: absolute;
  align-items: center;
  vertical-align: middle;
  height: 100%;
  width: 100%;
  background-color: transparent;
  font-family: var(--font-sans);
}

.text span {
  animation: pulse 3s infinite ease-in-out;
  display: inline-block;
  font-weight: bold;
  font-size: var(--font-xl);
  font-family: var(--font-sans);
}

@keyframes pulse {
  50% {
    transform: scale(1.05);
    transform-origin: 50% 70%;
  }
}
</style>
