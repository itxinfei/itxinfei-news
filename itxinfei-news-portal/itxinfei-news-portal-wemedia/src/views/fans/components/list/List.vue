<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：粉丝列表卡片网格（头像 + 名称 + 关注/取消关注 + 分页）
-->
<template>
  <div class="fans-list-view">
    <ul class="list">
      <li v-for="item in fanList" :key="item.fans_id ?? item.id">
        <img class="article-img" :src="item.photo ? item.photo : defaultAvatar" alt="粉丝头像" />
        <div class="fans-name">{{ item.fans_name }}</div>
        <el-button v-if="!item.is_follow" type="primary" @click="followFan(item.fans_id)">关注</el-button>
        <el-button v-else type="warning" @click="cancleFollowFan(item.fans_id)">取消关注</el-button>
      </li>
    </ul>
    <el-empty v-if="!fanList.length" description="暂无粉丝" />
    <div class="pagination">
      <el-pagination
        layout="total, prev, pager, next"
        :page-size="pageSize"
        :total="total"
        v-model:current-page="listPage.currentPage"
        @current-change="pageChange"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import avatarImg from '@/assets/avatar.jpg'
import type { FansItem } from '@/types/api'

const props = defineProps<{
  fanList: FansItem[]
  total: number
  pageSize: number
  changePage?: (params: Record<string, unknown>) => void
  followOperate?: (data: { fans_id: string | number; switch_state: boolean }) => void
}>()

const defaultAvatar = avatarImg
const listPage = reactive({ currentPage: 1 })

/** 页码变化，调用上层查询方法 */
function pageChange(newPage: number): void {
  props.changePage?.({ page: newPage })
}

/** 取消关注 */
function cancleFollowFan(fanId: string | number): void {
  props.followOperate?.({ fans_id: fanId, switch_state: false })
}

/** 关注 */
function followFan(fanId: string | number): void {
  props.followOperate?.({ fans_id: fanId, switch_state: true })
}
</script>

<style lang="scss" scoped>
.fans-list-view {
  padding: var(--space-4);
}

.list {
  overflow: hidden;
  padding: var(--space-4);

  li {
    border: var(--border-width) solid var(--line);
    width: 17%;
    float: left;
    margin: var(--space-2) var(--space-1) var(--space-2) calc(var(--space-3) * 0.5);
    text-align: center;
    padding: var(--space-5) 0;
    box-sizing: border-box;

    img {
      border-radius: 50%;
      width: var(--fans-avatar);
      height: var(--fans-avatar);
    }

    .fans-name {
      font-size: var(--font-small);
      color: var(--text-body);
      margin: var(--space-2) 0;
      word-break: break-all;
    }
  }
}

.pagination {
  .el-pagination {
    justify-content: center;
  }
}
</style>
