<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：粉丝画像页（性别 / 终端进度 + 年龄分布 + 近七日阅读量）
-->
<template>
  <div class="fans-container">
    <header class="page-header">粉丝画像</header>
    <div class="tab-bar">
      <router-link to="/fans/index">粉丝概况</router-link>
      <router-link to="/fans/info" class="active">粉丝画像</router-link>
      <router-link to="/fans/list">粉丝列表</router-link>
    </div>
    <div class="tab-view">
      <progress-panel name="粉丝性别分布" :percentage="manPercent" :legend="['男', '女']" />
      <category-chart
        :age-range-key="ageRangeKey"
        :age-range-value="ageRangeValue"
        :width="width"
        :height="height"
        :fans-age-perc="fansAgePerc"
      />
      <progress-panel name="粉丝终端分布" :percentage="iosPercent" :legend="['Android', 'IOS']" />
      <category-chart-big :chart-data="readData" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import ProgressPanel from './components/info/Progress.vue'
import CategoryChart from './components/info/CategoryChart.vue'
import CategoryChartBig from './components/info/CategoryChartBig.vue'
import { getFollowersPortrait } from '@/api/fans'
import type { PortraitItem } from '@/types/api'

interface AgePerc {
  age: string
  perc: string
}

const gender = ref({ male: 0, female: 0 })
const mobile = ref({ android: 0, ios: 0 })
const ageRangeValue = ref<number[]>([])
const ageRangeKey = ref<string[]>([])
const width = ref('75%')
const height = ref('350px')
const fansAgePerc = ref<AgePerc[]>([])
const readData = ref<{ key: string[]; value: number[] }>({ key: [], value: [] })

onMounted(() => {
  getFansPortrait()
})

/** 男粉丝占比（无数据时兜底 50） */
const manPercent = computed(() => {
  if ((gender.value.male + gender.value.female) > 0) {
    return Math.round((gender.value.male / (gender.value.male + gender.value.female)) * 100)
  }
  // 目前没有粉丝数据，男+女为 0，模拟数据 50
  return 50
})

/** IOS 占比（无数据时兜底 50） */
const iosPercent = computed(() => {
  if ((mobile.value.android + mobile.value.ios) > 0) {
    return Math.round((mobile.value.android / (mobile.value.android + mobile.value.ios)) * 100)
  }
  return 50
})

/** 拉取粉丝画像统计 */
async function getFansPortrait(): Promise<void> {
  const result = await getFollowersPortrait()
  if (result.code === 0) {
    const portraits: PortraitItem[] = result.data ?? []
    const ageItems: PortraitItem[] = []
    const readItems: PortraitItem[] = []
    let totalFans = 0
    portraits.forEach((item) => {
      const key = item.name.split(':')[1] ?? ''
      const value = Number(item.value)
      // 提取性别
      if (item.name.startsWith('sex')) {
        gender.value[key as keyof typeof gender.value] = value
      }
      // 提取手机
      if (item.name.startsWith('mobile')) {
        mobile.value[key as keyof typeof mobile.value] = value
      }
      // 年龄分布
      if (item.name.startsWith('age')) {
        ageItems.push(item)
        totalFans += value
      }
      // 阅读统计
      if (item.name.startsWith('read')) {
        readItems.push(item)
      }
    })
    setAges(ageItems, totalFans)
    statisticRead(readItems)
  } else {
    ElMessage({ type: 'error', message: result.error_message || '拉取失败' })
  }
}

/** 年龄项排序并计算占比 */
function setAges(ageItems: PortraitItem[], total: number): void {
  ageItems.sort((a, b) => {
    if (a.name > b.name) return 1
    if (a.name < b.name) return -1
    return 0
  })
  ageItems.forEach((item) => {
    const key = item.name.split(':')[1] ?? ''
    const value = Number(item.value)
    ageRangeKey.value.push(`${key}岁`)
    ageRangeValue.value.push(Number(value))
    const perc = Math.round((value / total) * 100)
    fansAgePerc.value.push({ age: key, perc: `${perc}%` })
  })
}

/** 阅读统计项排序并汇总 */
function statisticRead(readItems: PortraitItem[]): void {
  readItems.sort((a, b) => {
    if (a.name > b.name) return 1
    if (a.name < b.name) return -1
    return 0
  })
  readItems.forEach((item) => {
    const key = item.name.split(':')[1] ?? ''
    const value = Number(item.value)
    readData.value.key.push(key)
    readData.value.value.push(value)
  })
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

  .tab-bar {
    font-size: var(--font-small);
    padding: 0 var(--space-4);
    height: var(--space-6);
    line-height: var(--space-6);
    border-bottom: var(--border-width) dashed var(--line-strong);

    a {
      margin-right: var(--space-6);
      color: var(--text-title);

      &.active {
        color: var(--state-info);
      }
    }
  }

  .tab-view {
    padding: 0 var(--space-6);
  }
}
</style>
