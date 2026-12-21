<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：工作台粉丝数据雷达图（echarts v5，色板直接写在 option 中替代旧 macarons 主题）
-->
<template>
  <section class="chart">
    <header class="header">
      <span>粉丝数据</span>
    </header>
    <div ref="chartRef" class="chart-box" :style="{ height: height, width: width }" />
    <el-row class="legend">
      <el-col :span="8">
        <div class="legend-num">23</div>
        <span class="legend-label legend-first">新增粉丝</span>
      </el-col>
      <el-col :span="8">
        <div class="legend-num">283</div>
        <span class="legend-label legend-second">活跃粉丝</span>
      </el-col>
      <el-col :span="8">
        <div class="legend-num">123</div>
        <span class="legend-label legend-third">总粉丝数</span>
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

const animationDuration = 3000

const option: EChartsOption = {
  color: ['#ED4040', '#ffab2e', '#27ba9b'],
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      // 坐标轴指示器，坐标轴触发有效
      type: 'shadow' // 默认为直线，可选为：'line' | 'shadow'
    }
  },
  radar: {
    radius: '66%',
    indicator: [
      { name: '引用', max: 10000 },
      { name: '产量', max: 20000 },
      { name: '贡献', max: 20000 },
      { name: '热度', max: 20000 },
      { name: '口碑', max: 20000 }
    ]
  },
  series: [
    {
      type: 'radar',
      symbolSize: 0,
      data: [
        {
          value: [5000, 7000, 12000, 11000, 15000, 14000],
          name: 'Allocated Budget'
        },
        {
          value: [4000, 9000, 15000, 15000, 13000, 11000],
          name: 'Expected Spending'
        },
        {
          value: [5500, 11000, 12000, 15000, 12000, 12000],
          name: 'Actual Spending'
        }
      ],
      animationDuration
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
