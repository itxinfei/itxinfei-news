<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：内容列表结果（文章卡片列表 + 状态标签 + 上下架/修改/删除操作 + 分页）
-->
<template>
  <section class="result">
    <header class="result-header">共找到{{ total }}条符合条件的内容</header>
    <ul class="result-container">
      <li v-for="(item, index) in articleList" :key="item.id ?? index" class="articles-item">
        <img class="article-img" :src="getImage(item)" :alt="item.title" />
        <dl class="article-content">
          <dt>
            <a href="javascript:;" @click="noAction">{{ item.title }}</a>
            <div class="operate-group" @click="operateBtn(item.id, $event)">
              <el-icon v-if="item.status === '9' && item.enable === '0'" data-type="up" title="上架">
                <Upload />
              </el-icon>
              <span v-if="item.status === '9' && item.enable === '0'" data-type="up">上架</span>
              <el-icon v-if="item.status === '9' && item.enable === '1'" data-type="down" title="下架">
                <Download />
              </el-icon>
              <span v-if="item.status === '9' && item.enable === '1'" data-type="down">下架</span>
              <el-icon v-if="item.status !== '9'" data-type="modify" title="修改">
                <EditPen />
              </el-icon>
              <span v-if="item.status !== '9'" data-type="modify">修改</span>
              <el-icon v-if="item.status !== '9'" data-type="del" title="删除">
                <Delete />
              </el-icon>
              <span v-if="item.status !== '9'" data-type="del">删除</span>
            </div>
          </dt>
          <dd class="tags-row">
            <el-tag v-if="item.status === '0'" class="tag-draft" effect="plain">草稿</el-tag>
            <el-tag v-if="item.status === '1'" class="tag-audit" effect="plain">待审核</el-tag>
            <el-tag v-if="item.status === '3'" class="tag-audit" effect="plain">待人工审核</el-tag>
            <el-tag v-if="item.status === '4'" class="tag-publish" effect="plain">待发布</el-tag>
            <el-tag v-if="item.status === '8'" class="tag-publish" effect="plain">待发布</el-tag>
            <el-tag v-if="item.status === '9'" class="tag-publish" effect="plain">已发表</el-tag>
            <el-tag v-if="item.status === '2'" class="tag-unaudit" effect="plain">
              未通过审核:{{ item.reason }}
            </el-tag>
            <el-tag v-if="item.status === '100'" class="tag-delete" effect="plain">已删除</el-tag>
            <template v-if="item.status === '9'">
              <el-tag v-if="item.enable === '0'" class="tag-draft" effect="plain">下架</el-tag>
              <el-tag v-if="item.enable === '1'" class="tag-audit" effect="plain">上架</el-tag>
            </template>
          </dd>
          <dd class="time">{{ dateFormat(item.publish_time) }}</dd>
        </dl>
      </li>
    </ul>
    <el-empty v-if="!articleList.length" description="暂无符合条件的内容" />
    <div class="pagination">
      <el-pagination
        layout="total, prev, pager, next"
        :page-size="pageSize"
        :total="total"
        v-model:current-page="listPage.currentPage"
        @current-change="pageChange"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Upload, Download, EditPen, Delete } from '@element-plus/icons-vue'
import DateUtil from '@/utils/date'
import type { ArticleItem } from '@/types/api'
import avatarImg from '@/assets/avatar.jpg'

const props = defineProps<{
  host: string
  articleList: ArticleItem[]
  pageSize: number
  total: number
  changePage?: (params: Record<string, unknown>) => void
  deleteArticlesById?: (id: string | number) => void
  upOrDown?: (id: string | number, enable: number) => void
}>()

const router = useRouter()
const listPage = reactive({ currentPage: 1 })

function noAction(): void {
  alert('该功能暂未实现')
}

/** 文章封面：有图取第一张，无图用默认图 */
function getImage(item: ArticleItem): string {
  if (item.images) {
    const temp = item.images.split(',')
    if (temp.length > 0) {
      return props.host + temp[0]
    }
  }
  return avatarImg
}

/** 页码变化时调用上层查询方法 */
function pageChange(newPage: number): void {
  props.changePage?.({ page: newPage })
}

/** 查询条件变化时由上层触发重置 */
function resetPage(): void {
  listPage.currentPage = 1
}

/** 时间格式化 */
function dateFormat(time?: string | number): string {
  if (time === undefined || time === null || time === '') {
    return ''
  }
  return DateUtil.format13HH(Number(time))
}

/** 操作按钮：上架 / 下架 / 修改 / 删除 */
function operateBtn(id: string | number, event: MouseEvent): void {
  // 图标内部是 svg，取最近的带 data-type 的元素，避免点到内部节点丢失操作类型
  const target = (event.currentTarget as HTMLElement).closest('[data-type]') as HTMLElement | null
  const type = target?.dataset.type
  switch (type) {
    case 'modify':
      router.push({ path: '/article/publish', query: { articleId: id } })
      break
    case 'down':
      props.upOrDown?.(id, 0)
      break
    case 'up':
      props.upOrDown?.(id, 1)
      break
    case 'del':
      ElMessageBox.confirm('此操作将永久删除该文章, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          props.deleteArticlesById?.(id)
        })
        .catch(() => {
          ElMessage({
            type: 'info',
            message: '已取消删除'
          })
        })
      break
    default:
      break
  }
}

defineExpose({ resetPage })
</script>

<style lang="scss" scoped>
.result {
  background-color: var(--surface-card);
  text-align: left;
  border: var(--border-width) solid var(--line);
  border-radius: var(--radius-lg);
  margin-top: var(--space-3);

  .result-header {
    border-bottom: var(--border-width) dashed var(--line-strong);
    margin: 0 var(--space-1);
    padding: 0 var(--space-2);
    font-size: var(--font-small);
    height: var(--space-6);
    line-height: var(--space-6);
    color: var(--text-title);
  }

  li {
    overflow: hidden;
    padding: var(--space-4) var(--space-2);
    margin: 0 var(--space-3);
    border-bottom: var(--border-width) solid var(--surface-muted);

    &:first-child {
      border-top: var(--border-width) solid var(--surface-muted);
    }
  }

  .article-img {
    float: left;
    width: var(--cover-w);
    height: var(--cover-h);
    object-fit: cover;
  }

  .article-content {
    margin-left: calc(var(--cover-w) + var(--space-4));
    text-align: left;

    dt {
      color: var(--text-title);
      font-size: var(--font-small);
      margin: 0 0 var(--space-2);

      .operate-group {
        float: right;
        display: flex;
        align-items: center;

        .el-icon {
          margin-left: var(--space-4);
          font-size: var(--font-caption);
          cursor: pointer;
        }

        span {
          margin-left: var(--space-1);
          font-size: var(--font-caption);
          cursor: pointer;
        }
      }
    }

    .tags-row {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-1);
    }

    .tag-draft {
      color: var(--state-warning);
      border-color: var(--state-warning);
      background: var(--surface-card);
    }

    .tag-delete {
      color: var(--state-danger);
      border-color: var(--state-danger);
      background: var(--surface-card);
    }

    .tag-audit {
      color: var(--state-success);
      border-color: var(--state-success);
      background: var(--surface-card);
    }

    .tag-unaudit {
      color: var(--state-danger);
      border: none;
    }

    .time {
      margin-bottom: var(--space-2);
      font-size: var(--font-caption);
      margin-top: var(--space-1);
    }

    dd {
      font-size: var(--font-caption);
      margin: var(--space-1) 0;
      color: var(--text-caption);
    }
  }
}

.pagination {
  .el-pagination {
    justify-content: center;
    margin: var(--space-5) 0;
  }
}
</style>
