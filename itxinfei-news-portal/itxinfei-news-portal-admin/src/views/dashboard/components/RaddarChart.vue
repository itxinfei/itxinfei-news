<template>
  <section class="chart">
    <header class="header">粉丝数据</header>
    <div ref="chartEl" class="chart-box" />
    <el-row class="legend">
      <el-col :span="8">
        <div class="num">23</div>
        <span>新增粉丝</span>
      </el-col>
      <el-col :span="8">
        <div class="num">283</div>
        <span>活跃粉丝</span>
      </el-col>
      <el-col :span="8">
        <div class="num">123</div>
        <span>总粉丝数</span>
      </el-col>
    </el-row>
  </section>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：粉丝数据雷达图
 */
import { ref, onMounted } from 'vue'
import type { EChartsOption } from 'echarts'
import { useEcharts } from '@/composables/useEcharts'

const chartEl = ref<HTMLElement | null>(null)
const { setOption } = useEcharts(chartEl)

const animationDuration = 3000

onMounted(() => {
  const option: EChartsOption = {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' }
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
          { value: [5000, 7000, 12000, 11000, 15000, 14000], name: 'Allocated Budget' },
          { value: [4000, 9000, 15000, 15000, 13000, 11000], name: 'Expected Spending' },
          { value: [5500, 11000, 12000, 15000, 12000, 12000], name: 'Actual Spending' }
        ],
        animationDuration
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
