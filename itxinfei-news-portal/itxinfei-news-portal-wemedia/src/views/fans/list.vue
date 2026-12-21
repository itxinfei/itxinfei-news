<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：粉丝列表页（头像 + 关注/取消关注 + 分页）
-->
<template>
  <div class="fans-container">
    <header class="page-header">粉丝列表</header>
    <div class="tab-bar">
      <router-link to="/fans/index">粉丝概况</router-link>
      <router-link to="/fans/info">粉丝画像</router-link>
      <router-link to="/fans/list" class="active">粉丝列表</router-link>
    </div>
    <fans-list
      :fan-list="fansList"
      :total="total"
      :page-size="params.size"
      :change-page="getFollowers"
      :follow-operate="followOperate"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import FansList from './components/list/List.vue'
import { getFollowers as getFollowersApi, getFollowersAvatar, changeFollowState } from '@/api/fans'
import type { FansItem } from '@/types/api'

const fansList = ref<FansItem[]>([])
const total = ref(0)
const params = reactive({
  page: 1,
  size: 10
})

onMounted(() => {
  getFollowers() // 拉取粉丝列表
})

/** 拉取粉丝列表（含逐条头像） */
async function getFollowers(newParams?: Record<string, unknown>): Promise<void> {
  const result = await getFollowersApi({ ...params, ...newParams })
  const datas: FansItem[] = result.data ?? []
  // 逐条获取粉丝头像
  for (let i = 0; i < datas.length; i++) {
    const avatarRes = await getFollowersAvatar({ id: datas[i].fans_id })
    datas[i].photo = avatarRes
  }
  total.value = result.total ?? 0
  fansList.value = datas
}

/** 关注 / 取消关注 */
async function followOperate(data: { fans_id: string | number; switch_state: boolean }): Promise<void> {
  const result = await changeFollowState(data)
  if (data.switch_state) {
    if (result.code === 0) {
      ElMessage({ type: 'success', message: '关注成功!' })
    } else {
      ElMessage({ type: 'error', message: result.error_message || '操作失败' })
    }
  } else {
    ElMessage({ type: 'success', message: '取消关注成功!' })
  }
  getFollowers()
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
}
</style>
