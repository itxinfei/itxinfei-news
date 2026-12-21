<template>
  <div class="triangled" :style="{ height: getHeightPx() }" :title="title">
    <div class="text" :style="{ top: top - 25 + 'px' }">{{ title }}:{{ value }} %</div>
    <div ref="spirographsEl" class="spirographs" :style="{ height: getHeightPx() }" />
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：大屏三角图（d3）
 */
import { ref, onMounted } from 'vue'
import * as d3 from 'd3'
import D3To from './data/d3ToTriangle'

const props = defineProps<{
  width: number
  color: string
  value: number
  title: string
}>()

const spirographsEl = ref<HTMLElement | null>(null)
const top = ref(0)

function getHeightPx(): string {
  return getHeight() + 'px'
}

function getHeight(): number {
  return (props.width / 2800) * 300
}

function init(): void {
  const height = getHeight()
  const width = spirographsEl.value?.offsetWidth || 400
  top.value = height * (1 - props.value / 110)
  const svg = d3.select(spirographsEl.value as HTMLElement).append('svg').attr('width', width).attr('height', height)
  D3To.init(svg as never, width, height, props.color, top.value, 10, 0, 10)
}

onMounted(() => {
  init()
})
</script>

<style scoped>
.triangled {
  overflow: hidden;
  position: relative;
  width: 100%;
}

.spirographs {
  background: transparent;
  width: 100%;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 998;
}

.text {
  z-index: 999;
  position: absolute;
  width: 100%;
  font-size: var(--font-xs);
  background-color: transparent;
}
</style>
