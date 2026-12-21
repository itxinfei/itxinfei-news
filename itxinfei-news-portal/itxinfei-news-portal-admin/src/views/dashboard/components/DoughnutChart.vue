<template>
  <section class="chart">
    <header class="header">图文数据</header>
    <div ref="chartEl" class="chart-box" />
    <el-row class="legend">
      <el-col :span="8">
        <div class="num">23</div>
        <span>平均阅读进度</span>
      </el-col>
      <el-col :span="8">
        <div class="num">283</div>
        <span>跳出率</span>
      </el-col>
      <el-col :span="8">
        <div class="num">123</div>
        <span>平均阅读速度</span>
      </el-col>
    </el-row>
  </section>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：图文数据环形图
 */
import { ref, onMounted } from 'vue'
import type { EChartsOption } from 'echarts'
import { useEcharts } from '@/composables/useEcharts'

const chartEl = ref<HTMLElement | null>(null)
const { setOption } = useEcharts(chartEl)

onMounted(() => {
  const option: EChartsOption = {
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
        label: { show: false, position: 'center' },
        labelLine: { show: false },
        data: [
          { value: 335, name: '平均阅读进度' },
          { value: 310, name: '跳出率' },
          { value: 234, name: '平均阅读速度' }
        ]
      }
    ]
  }
  setOption(option)
})
</script>

<style lang="scss" scoped>
.chart {
  background-color: var(--surface-card);
  border: 1px solid var(--line);
  margin-top: var(--space-2);

  .header {
    display: flex;
    justify-content: space-between;
    color: var(--text-title);
    font-size: var(--font-base);
    height: 40px;
    line-height: 40px;
    padding: 0 var(--space-3);
    background-color: var(--surface-hover);
    border-bottom: 1px solid var(--line);
  }

  .chart-box {
    height: 230px;
    width: 100%;
  }

  .legend {
    border: 1px solid var(--line);
    margin: 0 var(--space-2) var(--space-2) var(--space-2);

    .el-col {
      padding: var(--space-2) 0;
      border-right: 1px solid var(--line);

      .num {
        color: var(--text-title);
      }

      span {
        color: var(--text-caption);
        font-size: var(--font-xs);
      }

      &:last-child {
        border: none;
      }
    }
  }
}
</style>
