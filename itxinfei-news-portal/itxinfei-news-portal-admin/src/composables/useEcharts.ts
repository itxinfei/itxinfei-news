/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：echarts 初始化/销毁/自适应复用逻辑
 */

import { onMounted, onBeforeUnmount, ref, watch, type Ref } from 'vue'
import * as echarts from 'echarts'
import type { EChartsOption } from 'echarts'

export function useEcharts(elRef: Ref<HTMLElement | null>) {
  const chart = ref<echarts.ECharts | null>(null)

  function init(): void {
    if (!elRef.value) return
    chart.value = echarts.init(elRef.value)
  }

  function setOption(option: EChartsOption): void {
    chart.value?.setOption(option)
  }

  function resize(): void {
    chart.value?.resize()
  }

  onMounted(() => {
    init()
    window.addEventListener('resize', resize)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('resize', resize)
    chart.value?.dispose()
    chart.value = null
  })

  return { chart, init, setOption, resize }
}

/** 监听数据变化自动重绘 */
export function watchOption(setOption: (option: EChartsOption) => void, source: Ref<unknown>, build: () => EChartsOption) {
  watch(source, () => setOption(build()), { deep: true })
}
