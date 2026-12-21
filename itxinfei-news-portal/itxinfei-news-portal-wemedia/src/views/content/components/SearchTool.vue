<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：内容列表筛选工具（文章状态 / 频道 / 时间范围，条件变化时重置页码为 1）
-->
<template>
  <section class="filter">
    <header class="filter-header">全部图文</header>
    <div class="filter-container">
      <el-form>
        <el-form-item label="文章状态：" label-width="110px">
          <a
            v-for="item in stateList"
            :key="item.value"
            href="javascript:;"
            :class="['state-label', item.value === selectState.value ? 'active' : '']"
            @click="changeState(item)"
          >{{ item.label }}</a>
        </el-form-item>
        <el-form-item label="频道列表：" label-width="110px">
          <el-select v-model="channelId" @change="queryData">
            <el-option
              v-for="item in channelList"
              :key="item.id"
              :label="item.name"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="时间选择:" label-width="110px">
          <el-date-picker
            v-model="dateRange"
            type="datetimerange"
            range-separator="-"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            format="yyyy-MM-dd"
            value-format="yyyy-MM-dd"
            placeholder="选择日期"
            @change="queryData"
          />
        </el-form-item>
      </el-form>
    </div>
  </section>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import type { ChannelItem } from '@/types/api'

const props = defineProps<{
  /** 查询条件变化时回调，参数为合并后的查询条件 */
  changePage?: (params: Record<string, unknown>) => void
  channelList: ChannelItem[]
}>()

interface StateOption {
  label: string
  value: number
}

const stateList: StateOption[] = [
  { label: '全部', value: 5 },
  { label: '草稿', value: 0 },
  { label: '待审核', value: 1 },
  { label: '审核通过', value: 2 },
  { label: '审核失败', value: 3 }
]

const selectState = reactive<StateOption>({ label: '全部', value: 5 })
const channelId = ref<string | number | null>(null)
const dateRange = ref<string[] | null>(null)

/**
 * 查询数据：条件一旦变化，页码必须重置为 1，
 * 因为查询条件变化后应该从第一页开始
 */
function queryData(): void {
  const params: Record<string, unknown> = {
    resetPage: true, // 是否需要重置分页器的标记
    channel_id: channelId.value,
    status: selectState.value === 5 ? null : selectState.value,
    page: 1,
    begin_pubdate: dateRange.value && dateRange.value.length ? dateRange.value[0] : null,
    end_pubdate: dateRange.value && dateRange.value.length > 1 ? dateRange.value[1] : null
  }
  props.changePage?.(params)
}

/** 切换文章状态 */
function changeState(state: StateOption): void {
  selectState.label = state.label
  selectState.value = state.value
  queryData()
}
</script>

<style lang="scss" scoped>
.filter {
  background-color: var(--surface-card);
  text-align: left;
  border: var(--border-width) solid var(--line);
  border-radius: var(--radius-lg);

  .filter-header {
    border-bottom: var(--border-width) dashed var(--line-strong);
    margin: 0 var(--space-1);
    padding: 0 var(--space-2);
    font-size: var(--font-small);
    height: var(--space-6);
    line-height: var(--space-6);
    color: var(--text-title);
  }

  .filter-container {
    overflow: hidden;

    .el-form {
      padding: var(--space-5) var(--space-5) 0;
      overflow: hidden;

      .el-form-item {
        margin: var(--space-5) 0;
      }
    }
  }

  .state-label {
    float: left;
    padding-right: var(--space-5);
    font-size: var(--font-small);
    color: var(--text-title);

    &.active {
      color: var(--state-info);
    }

    &:hover {
      color: var(--state-info);
    }
  }
}
</style>
