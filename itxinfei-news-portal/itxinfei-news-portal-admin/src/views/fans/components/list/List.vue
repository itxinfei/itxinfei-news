<template>
  <div>
    <ul class="list">
      <li v-for="item in fanList" :key="item.id">
        <img class="article-img" :src="item.photo || defaultAvatar" alt="头像" />
        <div class="fan-name">{{ item.fans_name }}</div>
        <el-button v-if="!item.is_follow" type="primary" @click="followFan(item.fans_id)">关注</el-button>
        <el-button v-else type="warning" @click="cancleFollowFan(item.fans_id)">取消关注</el-button>
      </li>
    </ul>
    <div class="pagination">
      <el-pagination
        layout="total, prev, pager, next"
        :current-page="listPage.currentPage"
        :page-size="pageSize"
        :total="total"
        @current-change="pageChange"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：粉丝列表，关注/取消关注
 */
import { reactive } from 'vue'
import defaultAvatar from '@/assets/avatar.jpg'

interface FanRow {
  id?: string | number
  fans_id?: string | number
  fans_name?: string
  photo?: string
  is_follow?: boolean
}

const props = defineProps<{
  fanList: FanRow[]
  total: number
  pageSize: number
  changePage?: (param: { page: number }) => void
  followOperate?: (data: { fans_id: string | number; switch_state: boolean }) => void
}>()

const listPage = reactive({ currentPage: 1 })

function pageChange(newPage: number): void {
  listPage.currentPage = newPage
  props.changePage?.({ page: newPage })
}

function cancleFollowFan(fanId?: string | number): void {
  if (fanId !== undefined) {
    props.followOperate?.({ fans_id: fanId, switch_state: false })
  }
}

function followFan(fanId?: string | number): void {
  if (fanId !== undefined) {
    props.followOperate?.({ fans_id: fanId, switch_state: true })
  }
}
</script>

<style lang="scss" scoped>
.list {
  overflow: hidden;
  padding: var(--space-3);

  li {
    border: 1px solid var(--line);
    width: 17%;
    float: left;
    margin: var(--space-2) var(--space-2);
    text-align: center;
    padding: var(--space-4) 0;

    img {
      border-radius: 50%;
      width: 70px;
      height: 70px;
      object-fit: cover;
    }

    .fan-name {
      font-size: var(--font-base);
      color: var(--text-body);
      margin: var(--space-2) 0;
    }
  }
}

.pagination {
  text-align: center;
  padding: var(--space-4);
}
</style>
