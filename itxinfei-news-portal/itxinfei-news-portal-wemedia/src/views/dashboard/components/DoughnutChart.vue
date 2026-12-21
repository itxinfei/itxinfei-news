<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：工作台图文数据环形图（echarts v5）
-->
<template>
  <section class="chart">
    <header class="header">
      <span>图文数据</span>
    </header>
    <div ref="chartRef" class="chart-box" :style="{ height: height, width: width }" />
    <el-row class="legend">
      <el-col :span="8">
        <div class="legend-num">23</div>
        <span class="legend-label legend-first">平均阅读进度</span>
      </el-col>
      <el-col :span="8">
        <div class="legend-num">283</div>
        <span class="legend-label legend-second">跳出率</span>
      </el-col>
      <el-col :span="8">
        <div class="legend-num">123</div>
        <span class="legend-label legend-third">平均阅读速度</span>
      </el-col>
    </el-row>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useChart, type EChartsOption } from '@/utils/echarts'

const props = withDefaults(
  defineProps<{
    width?: string
    height?: string
  }>(),
  {
    width: '100%',
    height: '230px'
  }
)

const chartRef = ref<HTMLElement | null>(null)
const { setOptions } = useChart(chartRef)

const option: EChartsOption = {
  color: ['#ED4040', '#ffab2e', '#27ba9b'],
  tooltip: {
    trigger: 'item',
    formatter: '{a} <br/>{b}: {c} ({d}%)'
  },
  series: [
    {
      name: '图文数据',
      type: 'pie',
      radius: ['50%', '70%'],
      avoidLabelOverlap: false,
      label: {
        show: false,
        position: 'center'
      },
      labelLine: {
        show: false
      },
      data: [
        { value: 335, name: '平均阅读进度' },
        { value: 310, name: '跳出率' },
        { value: 234, name: '平均阅读速度' }
      ]
    }
  ]
}

// 图表容器挂载后再渲染，避免在 init 前调用 setOption 丢失
onMounted(() => {
  setOptions(option)
})
</script>

<style lang="scss" scoped>
.chart {
  background-color: var(--surface-card);
  border: var(--border-width) solid var(--line);
  border-radius: var(--radius-lg);
  margin-top: var(--space-3);

  .header {
    display: flex;
    justify-content: space-between;
    color: var(--text-title);
    font-size: var(--font-small);
    height: var(--space-5);
    line-height: var(--space-5);
    padding: 0 var(--space-4);
    background-color: var(--fill-hover);
    border-bottom: var(--border-width) solid var(--line);
  }

  .chart-box {
    box-sizing: border-box;
  }

  .legend {
    border: var(--border-width) solid var(--line);
    margin: 0 var(--space-3) var(--space-3) var(--space-3);

    .el-col {
      padding: var(--space-2) 0;
      border-right: var(--border-width) solid var(--line);

      &:last-child {
        border: none;
      }

      .legend-num {
        color: var(--text-body);
      }

      .legend-label {
        position: relative;
        display: block;
        color: var(--text-caption);
        font-size: var(--font-caption);
        padding-left: var(--space-5);

        &:before {
          content: '';
          position: absolute;
          width: var(--space-2);
          height: var(--space-2);
          border-radius: 50%;
          left: 0;
          top: var(--space-1);
        }
      }

      .legend-first:before {
        background-color: var(--brand);
      }

      .legend-second:before {
        background-color: var(--state-warning);
      }

      .legend-third:before {
        background-color: var(--state-success);
      }
    }
  }
}
</style>
