/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：ECharts 组合式封装（init / setOption / 自适应 resize / dispose，echarts v5）
 */
import * as echarts from 'echarts'
import { onBeforeUnmount, onMounted, shallowRef, type Ref } from 'vue'

/** echarts.setOption 入参（v5 全量类型，直接透传） */
export type EChartsOption = echarts.EChartsCoreOption

/**
 * 图表通用逻辑：模板里放一个带 ref 的容器，把 ref 传给本组合式函数即可。
 * 返回 chart 实例（shallowRef，避免大对象深度响应式）与 setOptions 方法。
 * 监听侧边栏宽度过渡结束事件，折叠侧边栏时图表自适应（与原工程行为一致）。
 */
export function useChart(chartRef: Ref<HTMLElement | null>) {
  const chart = shallowRef<echarts.ECharts | null>(null)

  function setOptions(option: EChartsOption): void {
    chart.value?.setOption(option, true)
  }

  function resize(): void {
    chart.value?.resize()
  }

  function sidebarResizeHandler(event: Event): void {
    const e = event as TransitionEvent
    if (e.propertyName === 'width') {
      resize()
    }
  }

  onMounted(() => {
    if (chartRef.value) {
      chart.value = echarts.init(chartRef.value)
    }
    window.addEventListener('resize', resize)
    const sidebarElm = document.getElementsByClassName('sidebar-container')[0]
    sidebarElm && sidebarElm.addEventListener('transitionend', sidebarResizeHandler)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('resize', resize)
    const sidebarElm = document.getElementsByClassName('sidebar-container')[0]
    sidebarElm && sidebarElm.removeEventListener('transitionend', sidebarResizeHandler)
    chart.value?.dispose()
    chart.value = null
  })

  return { chart, setOptions, resize }
}

/** echarts 实例类型导出，供组件内部声明使用 */
export type ChartInstance = echarts.ECharts

/** ref 类型助手，模板里 const chartRef = ref<HTMLElement | null>(null) 时使用 */
export type ChartRef = Ref<HTMLElement | null>
