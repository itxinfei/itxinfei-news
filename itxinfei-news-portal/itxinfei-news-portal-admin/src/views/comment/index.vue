<template>
  <div class="comment-container">
    <el-table
      ref="tableRef"
      :data="commentData"
      tooltip-effect="dark"
      style="width: 100%"
      :header-cell-style="{ backgroundColor: 'var(--surface-hover)' }"
      @selection-change="handleSelectionChange"
    >
      <el-table-column label="标题" prop="title" />
      <el-table-column label="评论状态" prop="comment_status" align="center" width="120">
        <template #default="scope">{{ scope.row.comment_status ? '正常' : '关闭' }}</template>
      </el-table-column>
      <el-table-column prop="total_comment_count" label="总评论数" align="center" width="120" />
      <el-table-column prop="fans_comment_count" label="粉丝评论数" align="center" width="120" />
      <el-table-column label="操作" width="300">
        <template #default="scope">
          <el-button type="text" size="small" @click="modifyComment(scope.row)">修改</el-button>
          <el-button type="text" size="small" @click="closeOrOpenComment(scope.row)">
            {{ scope.row.comment_status ? '关闭评论' : '打开评论' }}
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <div class="pagination">
      <el-pagination
        layout="total, prev, pager, next, jumper"
        :page-size="commentPage.pageSize"
        :current-page="commentPage.currentPage"
        :total="commentPage.total"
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
 * 描述：评论管理列表，关闭/打开评论
 */
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox, type TableInstance } from 'element-plus'
import { closeOrOpenComment, getCommentList } from '@/api/comments'
import { searchArticle } from '@/api/content'

interface CommentRow {
  id?: string | number
  title?: string
  comment_status?: boolean
  total_comment_count?: number
  fans_comment_count?: number
}

const router = useRouter()
const tableRef = ref<TableInstance>()
const commentData = ref<CommentRow[]>([])
const multipleSelection = ref<CommentRow[]>([])
const commentPage = reactive({ pageSize: 10, currentPage: 1, total: 0 })

function handleSelectionChange(val: CommentRow[]): void {
  multipleSelection.value = val
}

async function getArticleList(params: Record<string, unknown>): Promise<void> {
  const result = await searchArticle(params)
  commentPage.total = (result.total as number) || 0
  commentData.value = (result.data as unknown as CommentRow[]) || []
}

function pageChange(newPage: number): void {
  commentPage.currentPage = newPage
  getArticleList({ page: newPage, size: commentPage.pageSize })
}

function modifyComment(row: CommentRow): void {
  if (row.id) {
    router.push({ path: '/comment/detail?articleId=' + row.id })
  } else {
    ElMessage({ message: '当前文章不可查看评论', type: 'warning' })
  }
}

async function closeOrOpenCommentItem(row: CommentRow): Promise<void> {
  const message = !row.comment_status
    ? '此操作将开启评论，是否进行此操作?'
    : '关闭评论将清除所有评论，读者也不能再进行评论，是否进行此操作?'
  try {
    await ElMessageBox.confirm(message, '提示', { confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning' })
  } catch {
    return
  }
  await closeOrOpenComment({ article_id: row.id }, { allow_comment: !row.comment_status })
  ElMessage({ type: 'success', message: '操作成功' })
  getArticleList({ page: commentPage.currentPage, size: commentPage.pageSize })
}

onMounted(() => {
  pageChange(1)
})
</script>

<style lang="scss" scoped>
.comment-container {
  background-color: var(--surface-card);
  border: 1px solid var(--line);

  .pagination {
    margin: var(--space-8) 0;
  }
}
</style>
