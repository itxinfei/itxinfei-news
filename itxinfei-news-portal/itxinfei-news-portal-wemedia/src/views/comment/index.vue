<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：评论管理列表（文章维度评论开关状态 + 分页 + 跳评论详情）
-->
<template>
  <div class="comment-container">
    <el-table
      ref="multipleTable"
      v-loading="loading"
      :data="commentData"
      tooltip-effect="dark"
      class="comment-table"
      :header-cell-style="{ backgroundColor: 'var(--fill-hover)' }"
      @selection-change="handleSelectionChange"
    >
      <el-table-column label="标题" prop="title" />
      <el-table-column
        label="评论状态"
        prop="comment_status"
        align="center"
        width="120"
      >
        <template #default="scope">
          {{ scope.row.comment_status ? '正常' : '关闭' }}
        </template>
      </el-table-column>
      <el-table-column
        prop="total_comment_count"
        label="总评论数"
        align="center"
        width="120"
      />
      <el-table-column
        prop="fans_comment_count"
        label="粉丝评论数"
        align="center"
        width="120"
      />
      <el-table-column label="操作" width="300">
        <template #default="scope">
          <el-button type="text" size="small" @click="modifyComment(scope.row)">修改</el-button>
          <el-button type="text" size="small" @click="closeOrOpenComment(scope.row)">
            {{ scope.row.comment_status ? '关闭评论' : '打开评论' }}
          </el-button>
        </template>
      </el-table-column>
      <template #empty>
        <el-empty description="暂无评论数据" />
      </template>
    </el-table>
    <div class="pagination">
      <el-pagination
        layout="total, prev, pager, next, jumper"
        :page-size="commentPage.pageSize"
        :total="commentPage.total"
        v-model:current-page="commentPage.currentPage"
        @current-change="pageChange"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { closeOrOpenComment as closeOrOpenCommentApi } from '@/api/comments'
import { searchArticle as searchArticleApi } from '@/api/content'
import type { ArticleItem } from '@/types/api'

interface CommentRow extends ArticleItem {
  comment_status?: number | boolean
  total_comment_count?: number
  fans_comment_count?: number
}

const router = useRouter()

const multipleTable = ref()
const commentData = ref<CommentRow[]>([])
const loading = ref(false)
const multipleSelection = ref<CommentRow[]>([])
const commentPage = reactive({
  pageSize: 10, // 每页条数
  currentPage: 1, // 当前页码
  total: 0 // 总记录数
})

onMounted(() => {
  // 初始化之后加载数据，页码从第一页开始
  pageChange(1)
})

/** 勾选变化 */
function handleSelectionChange(val: CommentRow[]): void {
  multipleSelection.value = val
}

/** 拉取文章（评论维度）列表 */
async function getArticleList(params: Record<string, unknown>): Promise<void> {
  loading.value = true
  try {
    const result = await searchArticleApi(params)
    commentPage.total = result.total ?? 0
    commentData.value = (result.data ?? []) as CommentRow[]
  } finally {
    loading.value = false
  }
}

/** 页码变化 */
function pageChange(newPage: number): void {
  commentPage.currentPage = newPage
  getArticleList({ page: newPage, size: commentPage.pageSize })
}

/** 修改评论：跳评论详情 */
function modifyComment(row: CommentRow): void {
  if (row.id) {
    router.push({ path: '/comment/detail?articleId=' + row.id })
  } else {
    ElMessage({ message: '当前文章不可查看评论', type: 'warning' })
  }
}

/** 关闭或打开评论 */
async function closeOrOpenComment(row: CommentRow): Promise<void> {
  const message = !row.comment_status
    ? '此操作将开启评论，是否进行此操作?'
    : '关闭评论将清除所有评论，读者也不能再进行评论，是否进行此操作?'
  await ElMessageBox.confirm(message, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
  await closeOrOpenCommentApi({ article_id: row.id }, { allow_comment: !row.comment_status })
  ElMessage({ type: 'success', message: '操作成功' })
  getArticleList({ page: commentPage.currentPage, per_page: commentPage.pageSize })
}
</script>

<style lang="scss" scoped>
.comment-container {
  background-color: var(--surface-card);
  border: var(--border-width) solid var(--line);
  border-radius: var(--radius-lg);
  padding: var(--space-4);
  box-sizing: border-box;

  .comment-table {
    width: 100%;
  }

  .pagination {
    margin: var(--space-6) 0;

    .el-pagination {
      justify-content: center;
    }
  }
}
</style>
