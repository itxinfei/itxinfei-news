<template>
  <div ref="processEl" class="wtitle" :style="{ height: getHeight() }">
    <div class="text-body">
      <div ref="textEl" class="text">{{ value }}</div>
      <div class="info">
        <div class="word-up">Total</div>
        <div class="word-down">Rate : {{ getRate() }} %</div>
      </div>
    </div>
    <div class="area bottomL" />
    <div :style="{ width: getProcess() }" class="area bottomH" />
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：大屏进度比率条
 */
import { ref, watch } from 'vue'

const props = defineProps<{
  width: number
  value: number
  yesValue: number
}>()

const processEl = ref<HTMLElement | null>(null)
const textEl = ref<HTMLElement | null>(null)
const chaged = ref(false)

function getHeight(): string {
  return '65px'
}

function getRate(): number {
  return Number(((props.value * 100) / props.yesValue).toFixed(2))
}

function getProcess(): string {
  return getRate() + '%'
}

watch(
  () => props.value,
  () => {
    chaged.value = true
  }
)

watch(chaged, (val) => {
  if (val && textEl.value) {
    textEl.value.textContent = String(props.value)
    chaged.value = false
  }
})
</script>

<style scoped>
.wtitle {
  overflow: hidden;
  position: relative;
  margin: var(--space-5) 0 0;
  width: 100%;
  height: 65px;
}

.area {
  height: 1px;
  width: 100%;
  border: 2px solid var(--screen-line);
  position: absolute;
}

.bottomL {
  bottom: 1px;
  left: 3px;
  border-color: #0d2833;
}

.bottomH {
  bottom: 1px;
  left: 3px;
  border-color: var(--screen-accent-red);
  width: 60%;
}

.text-body {
  height: 100%;
}

.text {
  width: 58%;
  float: left;
  line-height: 36px;
  font-size: var(--font-lg);
  font-weight: bold;
  color: var(--screen-text);
  text-align: right;
  font-family: var(--font-sans);
}

.info {
  float: right;
  width: 38%;
  text-align: left;
  height: 100%;
}

.word-up {
  font-weight: bold;
  font-size: var(--font-sm);
  margin-top: 3px;
}

.word-down {
  color: var(--screen-text-dim);
  font-style: italic;
  font-size: var(--font-xs);
  margin-top: 5px;
}
</style>
