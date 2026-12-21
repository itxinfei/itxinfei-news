<template>
  <div class="fans-container">
    <div class="detail-container">
      <header>详情分析</header>
      <div class="filter">
        <el-radio-group v-model="parms.type" @change="loadDataByButton">
          <el-radio-button value="0">今日</el-radio-button>
          <el-radio-button value="1">本周</el-radio-button>
          <el-radio-button value="7">近7天</el-radio-button>
          <el-radio-button value="30">近30天</el-radio-button>
        </el-radio-group>
        <el-date-picker
          v-model="timeRange"
          type="datetimerange"
          range-separator="-"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          format="yyyy-MM-dd HH:mm:ss"
          :picker-options="pickerOptions"
          @change="loadDataByTimeRange"
        />
      </div>
      <Statist :article="all.article" :likes="all.likes" :collection="all.collection" />
      <LineChart ref="lineChartRef" />
      <div class="chart">
        <DoughnutChart v-for="item in pieList" :key="item.btitle" :data="item" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：网站统计，按时间维度统计图文与粉丝数据
 */
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import Statist from './components/index/Statist.vue'
import LineChart from './components/index/LineChart.vue'
import DoughnutChart from './components/index/DoughnutChart.vue'
import { getFansStatistics } from '@/api/fans'
import DateUtil from '@/utils/date'
import type { EChartsOption } from 'echarts'

const parms = reactive({ type: '0', stime: 0, etime: 0 })
const all = reactive({ article: 0, likes: 0, collection: 0, forward: 0, comment: 0, read_count: 0 })

interface PieData {
  btitle?: string
  legend: string[]
  data: { value: number; name: string }[]
}
const pieList = ref<PieData[]>([])
const lineChartRef = ref<InstanceType<typeof LineChart>>()
const timeRange = ref<[Date, Date] | null>(null)

const pickerOptions = {
  disabledDate(time: Date) {
    return time.getTime() > Date.now()
  }
}

const lineInfo = [
  { name: '发文量', type: 'article' },
  { name: '阅读量', type: 'read_count' },
  { name: '点赞量', type: 'likes' },
  { name: '评论量', type: 'comment' },
  { name: '收藏量', type: 'collection' },
  { name: '转发量', type: 'follow' },
  { name: '不喜欢', type: 'unlikes' }
]

function loadDataByTimeRange(e: [Date, Date] | null): void {
  if (!e) return
  parms.type = '-1'
  parms.stime = e[0].getTime()
  parms.etime = e[1].getTime()
  loadStatistics()
}

function loadDataByButton(e: string): void {
  if (e === '1') {
    parms.stime = DateUtil.getWeekSTime()
    parms.etime = DateUtil.getWeekETime()
  } else {
    parms.stime = DateUtil.getNearTime(0)
    parms.etime = DateUtil.getNearTime(Number(e))
  }
  loadStatistics()
}

async function loadStatistics(): Promise<void> {
  const result = await getFansStatistics({ ...parms })
  const rawData = result.data as unknown as Record<string, number>[]
  const chats: Record<string, Record<string, number>> = {}
  for (let i = 0; i < rawData.length; i++) {
    const tmp = rawData[i]
    const time = DateUtil.format13(tmp.created_time as number)
    const rowData = chats[time] || {}
    for (let j = 0; j < lineInfo.length; j++) {
      const k = lineInfo[j].type
      all[k as keyof typeof all] = (all[k as keyof typeof all] as number) + (tmp[k] as number)
      const val = rowData[k] || 0
      rowData[k] = val + (tmp[k] as number)
    }
    chats[time] = rowData
  }
  parseToLine(chats)
}

function parseToLine(chats: Record<string, Record<string, number>>): void {
  const name = Object.keys(chats).sort()
  const series: Record<string, number[]> = {}
  const pie: Record<string, PieData> = {}

  for (let i = 0; i < name.length; i++) {
    for (let j = 0; j < lineInfo.length; j++) {
      const k = lineInfo[j].type
      series[k] = series[k] || []
      series[k].push(chats[name[i]][k])
      pie[k] = pie[k] || { legend: [], data: [] }
      pie[k].btitle = lineInfo[j].name + '-转化率'
      pie[k].legend.push(name[i])
      pie[k].data.push({
        value: Number(((chats[name[i]][k] / chats[name[i]]['article']) || 0).toFixed(2)),
        name: name[i]
      })
    }
  }

  const seriesData: Record<string, unknown>[] = []
  const legend: string[] = []
  for (let i = 0; i < lineInfo.length; i++) {
    seriesData.push({
      name: lineInfo[i].name,
      type: 'line',
      stack: '总量',
      areaStyle: {},
      data: series[lineInfo[i].type]
    })
    legend.push(lineInfo[i].name)
  }

  const lineOption = {
    title: { text: '明细数据' },
    tooltip: { trigger: 'axis' },
    legend: { data: legend },
    grid: { left: '2%', right: '2%', bottom: '2%', containLabel: true },
    xAxis: { type: 'category', boundaryGap: false, data: name },
    yAxis: { type: 'value' },
    series: seriesData
  } as unknown as EChartsOption
  pieList.value = Object.values(pie)
  lineChartRef.value?.setOptions(lineOption)
}

onMounted(() => {
  loadStatistics()
})
</script>

<style lang="scss" scoped>
.fans-container {
  background-color: var(--surface-card);
  text-align: left;
  border: 1px solid var(--line);

  header {
    color: var(--text-title);
    font-size: var(--font-base);
    height: 55px;
    line-height: 55px;
    padding: 0 var(--space-3);
    background-color: var(--surface-hover);
    border-bottom: 1px solid var(--line);
  }

  .filter {
    font-size: var(--font-base);
    padding: var(--space-4) 0 var(--space-4) var(--space-4);

    .el-date-editor {
      margin-left: var(--space-4);
    }
  }

  .chart {
    padding: 0 var(--space-4);
    overflow: hidden;
    margin-bottom: var(--space-6);
  }
}
</style>
