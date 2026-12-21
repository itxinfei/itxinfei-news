<template>
  <div ref="consoleEl" class="console" :style="{ height: getHeight() }">
    <template v-for="(a, i) in texts" :key="i">
      <div v-if="a === '\n'" class="br" />
      <div v-else-if="a === '\t'" class="tab" />
      <div v-else-if="typeof a !== 'string'" :style="a.s">{{ a.t }}</div>
      <div v-else>{{ a }}</div>
    </template>
    <div ref="posEl" class="pos" />
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：大屏控制台，打字机效果输出日志
 */
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import DateUtil from '@/utils/date'

interface StyledText {
  s: Record<string, string>
  t: string
}

const props = defineProps<{
  width: number
  value: { s: Record<string, string>; t: string }
}>()

const consoleEl = ref<HTMLElement | null>(null)
const posEl = ref<HTMLElement | null>(null)
const texts = ref<(string | StyledText)[]>([])
const letter = ref<(string | StyledText)[]>([])
const count = ref(0)
let timer: ReturnType<typeof setInterval> | null = null

function getHeight(): string {
  return (props.width / 2800) * 380 + 'px'
}

function addText(text: string | (string | StyledText)[]): void {
  if (typeof text === 'string') {
    letter.value = letter.value.concat(text.split(''))
  } else {
    letter.value = letter.value.concat(text)
  }
}

function print(): void {
  if (letter.value.length > 0) {
    const num = 1 + Math.floor(letter.value.length / 20)
    for (let i = 0; i < num; i++) {
      const tmp = letter.value.shift()
      if (tmp !== undefined) {
        texts.value.push(tmp)
      }
    }
  }
  if (consoleEl.value) {
    consoleEl.value.scrollTop = consoleEl.value.scrollHeight
  }
  count.value++
  if (count.value % 50 === 0) {
    addText('\n现在时间是：' + DateUtil.format13HH(Date.now()))
  }
  if (texts.value.length > 1000) {
    count.value -= 200
    texts.value.splice(0, 200)
  }
}

watch(
  () => props.value.t,
  (val) => {
    const tmp = val.split('')
    const style = props.value.s
    if (Object.keys(style).length > 0) {
      const arrs: (string | StyledText)[] = []
      for (let i = 0; i < tmp.length; i++) {
        if (tmp[i] === '\n' || tmp[i] === '\t') {
          arrs.push(tmp[i])
        } else {
          arrs.push({ s: style, t: tmp[i] })
        }
      }
      addText(arrs)
    } else {
      addText(val)
    }
  }
)

onMounted(() => {
  timer = setInterval(print, 30)
  addText('====================================\n\t\t\t\t欢迎使用心飞大屏程序\n====================================\n')
})

onBeforeUnmount(() => {
  if (timer) {
    clearInterval(timer)
  }
})
</script>

<style scoped>
.console {
  padding: var(--space-2);
  margin-top: var(--space-4);
  overflow-y: auto;
  overflow-x: hidden;
  position: relative;
  width: 100%;
  border-top-left-radius: 30px;
  border-bottom-right-radius: 30px;
  box-shadow: inset 0 0 8px #102331;
  font-family: var(--font-sans);
}

.console div {
  float: left;
  color: var(--screen-accent-green);
  padding: 1px;
  font-weight: normal;
  font-size: var(--font-xs);
}

.tab {
  width: 20px;
}

.br {
  padding: 0;
  margin: 0;
  width: 0;
  height: 0;
  display: block;
  clear: left;
}

.pos {
  width: 8px;
  height: 12px;
  border-bottom: 2px solid var(--screen-accent-green);
  animation: fade 600ms infinite;
}

@keyframes fade {
  from {
    opacity: 1;
  }
  50% {
    opacity: 0.2;
  }
  to {
    opacity: 1;
  }
}
</style>
