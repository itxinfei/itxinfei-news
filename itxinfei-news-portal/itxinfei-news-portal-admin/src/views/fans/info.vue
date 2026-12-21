<template>
  <div class="fans-container">
    <header>粉丝列表</header>
    <div class="tabBar">
      <router-link to="/fans/index">粉丝概况</router-link>
      <router-link to="/fans/info" class="active">粉丝画像</router-link>
      <router-link to="/fans/list">粉丝列表</router-link>
    </div>
    <div class="tabView">
      <Progress name="粉丝性别分布" :percentage="manPercent" :legend="['男', '女']" />
      <CategoryChart
        :age-range-key="ageRangeKey"
        :age-range-value="ageRangeValue"
        :width="width"
        :height="height"
        :fans-age-perc="fansAgePerc"
      />
      <Progress name="粉丝终端分布" :percentage="iosPercent" :legend="['Android', 'IOS']" />
      <CategoryChartBig :chart-data="readData" />
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：粉丝画像，性别/年龄/终端/阅读分布
 */
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import Progress from './components/info/Progress.vue'
import CategoryChart from './components/info/CategoryChart.vue'
import CategoryChartBig from './components/info/CategoryChartBig.vue'
import { getFollowersPortrait } from '@/api/fans'

const gender = reactive({ male: 0, female: 0 })
const mobile = reactive({ android: 0, ios: 0 })
const ageRangeValue = ref<number[]>([])
const ageRangeKey = ref<string[]>([])
const fansAgePerc = ref<{ age: string; perc: string }[]>([])
const readData = reactive<{ key: string[]; value: number[] }>({ key: [], value: [] })
const width = '75%'
const height = '350px'

const manPercent = computed(() => {
  if (gender.male + gender.female > 0) {
    return Math.round((gender.male / (gender.male + gender.female)) * 100)
  }
  return 50
})

const iosPercent = computed(() => {
  if (mobile.android + mobile.ios > 0) {
    return Math.round((mobile.android / (mobile.android + mobile.ios)) * 100)
  }
  return 50
})

async function getFansPortrait(): Promise<void> {
  const result = await getFollowersPortrait()
  if (Number(result.code) === 0) {
    const portraits = result.data as unknown as { name: string; value: number }[]
    const ageItems: { name: string; value: number }[] = []
    const readItems: { name: string; value: number }[] = []
    let totalFans = 0
    portraits.forEach((item) => {
      const key = item.name.split(':')[1]
      const value = Number(item.value)
      if (item.name.startsWith('sex')) {
        if (key === 'male') gender.male = value
        else gender.female = value
      }
      if (item.name.startsWith('mobile')) {
        if (key === 'android') mobile.android = value
        else mobile.ios = value
      }
      if (item.name.startsWith('age')) {
        ageItems.push(item)
        totalFans += value
      }
      if (item.name.startsWith('read')) {
        readItems.push(item)
      }
    })
    setAges(ageItems, totalFans)
    statisticRead(readItems)
  } else {
    ElMessage({ type: 'error', message: (result.error_message as string) || '加载失败' })
  }
}

function setAges(ageItems: { name: string; value: number }[], total: number): void {
  ageItems.sort((a, b) => (a.name > b.name ? 1 : a.name < b.name ? -1 : 0))
  ageItems.forEach((item) => {
    const key = item.name.split(':')[1]
    const value = Number(item.value)
    ageRangeKey.value.push(`${key}%`)
    ageRangeValue.value.push(value)
    const perc = Math.round((value / total) * 100)
    fansAgePerc.value.push({ age: key, perc: `${perc}%` })
  })
}

function statisticRead(readItems: { name: string; value: number }[]): void {
  readItems.sort((a, b) => (a.name > b.name ? 1 : a.name < b.name ? -1 : 0))
  readItems.forEach((item) => {
    const key = item.name.split(':')[1]
    readData.key.push(key)
    readData.value.push(Number(item.value))
  })
}

onMounted(() => {
  getFansPortrait()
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

  .tabBar {
    font-size: var(--font-base);
    padding: 0 var(--space-3);
    height: 55px;
    line-height: 55px;
    border-bottom: 1px dashed var(--line-strong);

    a {
      margin-right: var(--space-6);
      color: var(--text-title);

      &.active {
        color: var(--brand);
      }
    }
  }

  .tabView {
    padding: 0 var(--space-6);
  }
}
</style>
