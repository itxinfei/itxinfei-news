<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：粉丝概况页（时间维度切换 + 统计汇总 + 折线明细 + 转化率环形图）
-->
<template>
  <div class="fans-container">
    <div class="detail-container">
      <header class="page-header">详情分析</header>
      <div class="filter">
        <el-radio-group v-model="parms.type" @change="loadDataByButton">
          <el-radio-button value="0">今日</el-radio-button>
          <el-radio-button value="1">本周</el-radio-button>
          <el-radio-button value="7">近7天</el-radio-button>
          <el-radio-button value="30">近30天</el-radio-button>
        </el-radio-group>
        <el-date-picker
          v-model="parms.time"
          type="datetimerange"
          range-separator="-"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :disabled-date="disabledDate"
          format="yyyy-MM-dd HH:mm:ss"
          placeholder="选择日期"
          @change="loadDataByTimeRange"
        />
      </div>
      <statist :article="all.article" :likes="all.likes" :collection="all.collection" />
      <line-chart ref="lineChartRef" />
      <div class="chart">
        <template v-for="(item, key) in pie" :key="key">
          <doughnut-chart v-if="item.title !== '发文量-转化率'" :data="item" />
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import Statist from './components/index/Statist.vue'
import LineChart from './components/index/LineChart.vue'
import DoughnutChart from './components/index/DoughnutChart.vue'
import { getFansStatistics as getFansStatisticsApi } from '@/api/fans'
import DateUtil from '@/utils/date'
import type { EChartsOption } from '@/utils/echarts'

interface PieEntry {
  title: string
  legend: string[]
  data: { value: number; name: string }[]
}

const parms = reactive({
  type: '0',
  time: null as [Date, Date] | null,
  stime: '' as number | string,
  etime: '' as number | string
})
const all = reactive({ article: 0, likes: 0, collection: 0, forward: 0, comment: 0, read_count: 0 })
const pie = ref<Record<string, PieEntry>>({})
const lineChartRef = ref<InstanceType<typeof LineChart> | null>(null)

const lineInfo = [
  { name: '发文量', type: 'article' },
  { name: '阅读量', type: 'read_count' },
  { name: '点赞量', type: 'likes' },
  { name: '评论量', type: 'comment' },
  { name: '收藏量', type: 'collection' },
  { name: '转发量', type: 'follow' },
  { name: '不喜欢', type: 'unlikes' }
]

onMounted(() => {
  getFansStatistics()
})

/** 禁止选择未来日期 */
function disabledDate(time: Date): boolean {
  return time.getTime() > Date.now()
}

/** 按时间范围加载 */
function loadDataByTimeRange(e: [Date, Date] | null): void {
  if (!e) {
    return
  }
  parms.type = '-1'
  parms.stime = e[0].getTime()
  parms.etime = e[1].getTime()
  getFansStatistics()
}

/** 按快捷按钮加载（本周走周区间，其余走近 N 天） */
function loadDataByButton(e: string): void {
  if (e === '1') {
    // 本周
    parms.stime = DateUtil.getWeekSTime()
    parms.etime = DateUtil.getWeekETime()
  } else {
    parms.stime = DateUtil.getNearTime(Number(e))
    parms.etime = DateUtil.getNearTime(0)
  }
  getFansStatistics()
}

/** 拉取粉丝统计数据 */
async function getFansStatistics(): Promise<void> {
  const result = await getFansStatisticsApi(parms)
  const rows = result.data ?? []
  all.article = 0
  all.likes = 0
  all.collection = 0
  all.forward = 0
  all.comment = 0
  all.read_count = 0
  const chats: Record<string, Record<string, number>> = {}
  for (let i = 0; i < rows.length; i++) {
    const tmp = rows[i] as unknown as Record<string, number>
    const time = DateUtil.format13(Number(tmp.created_time))
    const data = chats[time] ?? {}
    for (let j = 0; j < lineInfo.length; j++) {
      const k = lineInfo[j].type
      all[k as keyof typeof all] = (all[k as keyof typeof all] as number) + tmp[k]
      const val = data[k] ?? 0
      data[k] = val + tmp[k]
    }
    chats[time] = data
  }
  parseToLine(chats)
}

/** 汇总为折线图 option 与饼图数据 */
function parseToLine(chats: Record<string, Record<string, number>>): void {
  // 排序
  const name: string[] = []
  for (const k in chats) {
    name.push(k)
  }
  name.sort()
  const series: Record<string, number[]> = {} // 折线图数据
  const pieData: Record<string, PieEntry> = {} // 饼图数据
  for (let i = 0; i < name.length; i++) {
    for (let j = 0; j < lineInfo.length; j++) {
      const k = lineInfo[j].type
      series[k] = series[k] ?? []
      series[k].push(chats[name[i]][k])
      pieData[k] = pieData[k] ?? { title: '', legend: [], data: [] }
      pieData[k].title = lineInfo[j].name + '-转化率'
      pieData[k].legend.push(name[i])
      pieData[k].data.push({ value: chats[name[i]][k], name: name[i] })
    }
  }
  const data: Partial<EChartsOption>[] = []
  const legend: string[] = []
  for (let i = 0; i < lineInfo.length; i++) {
    data.push({
      name: lineInfo[i].name,
      type: 'line',
      areaStyle: {},
      data: series[lineInfo[i].type]
    })
    legend.push(lineInfo[i].name)
  }
  const lineOption: EChartsOption = {
    title: { text: '明细数据' },
    tooltip: { trigger: 'axis' },
    legend: { data: legend },
    xAxis: { type: 'category', boundaryGap: false, data: name },
    yAxis: { type: 'value' },
    series: data as EChartsOption['series']
  }
  pie.value = pieData
  lineChartRef.value?.setOptions(lineOption)
}
</script>

<style lang="scss" scoped>
.fans-container {
  background-color: var(--surface-card);
  text-align: left;
  border: var(--border-width) solid var(--line);
  border-radius: var(--radius-lg);

  .page-header {
    color: var(--text-title);
    font-size: var(--font-small);
    height: var(--space-6);
    line-height: var(--space-6);
    padding: 0 var(--space-4);
    background-color: var(--fill-hover);
    border-bottom: var(--border-width) solid var(--line);
  }

  .filter {
    font-size: var(--font-small);
    padding: var(--space-5) 0 var(--space-5) var(--space-5);

    .el-date-editor {
      margin-left: var(--space-5);
    }
  }

  .chart {
    padding: 0 var(--space-5);
    overflow: hidden;
    margin-bottom: var(--space-6);
  }
}
</style>
