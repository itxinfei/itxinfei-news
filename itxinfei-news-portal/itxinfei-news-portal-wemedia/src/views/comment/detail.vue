<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：评论详情页（文章评论列表 + 回复 / 点赞 / 推荐置顶 + 加载更多）
-->
<template>
  <div class="comment-container">
    <header class="page-header">
      <a href="javascript:;" @click="goBack">返回全部图文</a>
    </header>
    <div class="detail-wrap">
      <h1>{{ artTitle }}</h1>
      <span>{{ artPubdate }}</span>
    </div>
    <div class="comments-list">
      <div v-for="(item, index) in commentList" :key="item.com_id ?? index" class="comment-item">
        <div class="comment-article">
          <img
            class="head-img"
            :src="item.aut_photo ? item.aut_photo : defaultAvatar"
            alt="评论者头像"
          />
          <div class="comment-info">
            <div class="comment-info-first">
              <span class="comment-info-title">{{ item.aut_name }}</span>
              <span class="comment-info-date">{{ item.pubdate }}</span>
            </div>
            <div class="comment-info-second">{{ item.content }}</div>
            <div class="comment-info-third">
              <div class="op-block">
                <img class="admire" :src="admireIcon" alt="点赞" />
                <span class="admire-count">{{ item.like_count }}</span>
              </div>
              <div class="op-block">
                <img class="reply" :src="replyIcon" alt="回复" />
                <span class="reply-count">{{ item.reply_count }}</span>
              </div>
            </div>
          </div>
          <div class="comment-operate" @click="commentOperate(item, $event)">
            <a href="javascript:void(0)" data-type="top">{{ item.is_top ? '取消推荐' : '推荐' }}</a>
            <a href="javascript:void(0)" data-type="reply">回复</a>
            <a href="javascript:void(0)" data-type="admire">
              {{ item.is_liking ? '取消点赞' : '点赞' }}
            </a>
          </div>
        </div>
        <div v-if="item.showReply" class="reply-content">
          <div class="reply-editor">
            <div class="reply-editor-content">
              <img class="head-img" :src="defaultAvatar" alt="我的头像" />
              <el-input
                v-model="replyContent"
                type="textarea"
                class="textarea-content"
                :rows="3"
                placeholder="请输入内容"
              />
            </div>
            <div class="btn-group">
              <el-button size="small" @click="cancelReply(item)">取消</el-button>
              <el-button size="small" type="primary" @click="okReply(item)">回复</el-button>
            </div>
          </div>
          <div
            v-for="(reply, rindex) in item.replyList ?? []"
            :key="rindex"
            class="comment-article reply-list"
          >
            <img
              class="head-img"
              :src="reply.aut_photo ? reply.aut_photo : defaultAvatar"
              alt="回复者头像"
            />
            <div class="comment-info">
              <div class="comment-info-first">
                <span class="comment-info-title">{{ reply.aut_name }}</span>
                <span class="comment-info-date">{{ reply.pubdate }}</span>
              </div>
              <div class="comment-info-second">{{ reply.content }}</div>
            </div>
          </div>
          <div
            class="replylist-last-more"
            :class="item.last_id !== item.end_id ? '' : 'nomore'"
            @click="loadMoreReply(item)"
          >
            {{ item.last_id !== item.end_id ? '加载更多' : '没有了' }}
          </div>
        </div>
      </div>
      <div
        class="replylist-last-more"
        :class="showLoadMore ? '' : 'nomore'"
        @click="loadMoreComments"
      >
        {{ showLoadMore ? '加载更多' : '没有了' }}
      </div>
      <el-empty v-if="!commentList.length && !loading" description="暂无评论" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import {
  getCommentList,
  admireComment,
  cancleAdmire,
  changeTop,
  addComments
} from '@/api/comments'
import type { CommentItem } from '@/types/api'
import avatarImg from '@/assets/avatar.jpg'
import admireImg from '@/assets/admire.png'
import replyImg from '@/assets/reply.png'

const route = useRoute()
const router = useRouter()

const defaultAvatar = avatarImg
const admireIcon = admireImg
const replyIcon = replyImg

const loading = ref(false)
const replyContent = ref<string | null>(null) // 当前的回复内容
const artTitle = ref<string | null>(null) // 文章标题
const artPubdate = ref<string | null>(null) // 文章时间
const commentList = ref<CommentItem[]>([]) // 评论列表
const endId = ref<string | number | null>(null) // 结束ID
const lastId = ref<string | number | null>(null) // 当页的结束ID，作为下次请求参数

// 最后一页的 id 不等于最后的 id 时，说明还有下一页
const showLoadMore = computed(() => endId.value !== null && lastId.value !== null && endId.value !== lastId.value)

onMounted(() => {
  const { articleId } = route.query
  if (!articleId) {
    router.replace({ path: '/comment/list' }) // 不存在 id 回到列表页
    return
  }
  loadComments({ source: String(articleId), type: 'a' }) // 首次查询文章评论
})

/** 拉取评论列表 */
async function loadComments(params: Record<string, unknown>): Promise<void> {
  loading.value = true
  try {
    const result = await getCommentList(params)
    artTitle.value = result.art_title
    artPubdate.value = result.art_pubdate
    lastId.value = result.last_id
    endId.value = result.end_id
    // 偏移量不为空时，将本次结果与之前的结果合并
    commentList.value = params.offset
      ? commentList.value.concat(result.results ?? [])
      : (result.results ?? [])
  } finally {
    loading.value = false
  }
}

/** 取消回复 */
function cancelReply(item: CommentItem): void {
  item.showReply = false
}

/** 提交回复内容 */
async function okReply(item: CommentItem): Promise<void> {
  if (!replyContent.value) {
    ElMessage({ type: 'warning', message: '回复内容不能为空' })
    return
  }
  const { articleId } = route.query
  const result = await addComments({
    target: item.com_id,
    content: replyContent.value,
    art_id: articleId
  })
  if (result) {
    replyContent.value = null
    item.reply_count = item.reply_count + 1
    // 不想重新拉取整体数量，只重新拉取当前评论的回复内容
    const newComments = await getCommentList({ type: 'c', source: item.com_id })
    item.replyList = newComments.results ?? []
    item.last_id = newComments.last_id
    item.end_id = newComments.end_id
  }
}

/** 推荐 / 回复 / 点赞 */
async function commentOperate(item: CommentItem, event: MouseEvent): Promise<void> {
  const { articleId } = route.query
  const target = (event.currentTarget as HTMLElement).closest('[data-type]') as HTMLElement | null
  const operateType = target?.dataset.type
  if (operateType === 'top') {
    // 推荐置顶
    await changeTop(item.com_id, !item.is_top)
    ElMessage({ message: '操作成功', type: 'success' })
    loadComments({ source: String(articleId), type: 'a' })
  } else if (operateType === 'reply') {
    // 先关掉其他回复框，再打开当前回复框
    commentList.value.forEach((row) => {
      row.showReply = false
    })
    item.showReply = true
    replyContent.value = null
    // 回复数大于零且数据项中没有回复评论时，才拉取新回复数据
    if (item.reply_count && (!item.replyList || !item.replyList.length)) {
      const result = await getCommentList({ type: 'c', source: item.com_id })
      item.replyList = item.replyList ? item.replyList.concat(result.results ?? []) : (result.results ?? [])
      item.last_id = result.last_id
      item.end_id = result.end_id
    }
  } else if (operateType === 'admire') {
    // 点赞或取消点赞，按状态判断
    if (item.is_liking) {
      await cancleAdmire(item.com_id)
    } else {
      await admireComment({ target: item.com_id })
    }
    ElMessage({ message: '操作成功', type: 'success' })
    loadComments({ source: String(articleId), type: 'a' })
  }
}

/** 加载更多评论 */
async function loadMoreComments(): Promise<void> {
  if (showLoadMore.value) {
    const { articleId } = route.query
    loadComments({ source: String(articleId), type: 'a', offset: lastId.value })
  }
}

/** 加载更多回复 */
async function loadMoreReply(item: CommentItem): Promise<void> {
  if (item.last_id !== item.end_id) {
    const newComments = await getCommentList({ type: 'c', source: item.com_id, offset: item.last_id })
    item.replyList = (item.replyList ?? []).concat(newComments.results ?? [])
    item.last_id = newComments.last_id
    item.end_id = newComments.end_id
  }
}

/** 返回评论列表 */
function goBack(): void {
  router.push('/comment/list')
}
</script>

<style lang="scss" scoped>
.comment-container {
  background-color: var(--surface-card);
  text-align: left;
  border: var(--border-width) solid var(--line);
  border-radius: var(--radius-lg);

  .page-header {
    border-bottom: var(--border-width) dashed var(--line-strong);
    margin: 0 var(--space-1);
    padding: 0 var(--space-2);
    font-size: var(--font-small);
    height: var(--space-6);
    line-height: var(--space-6);
    color: var(--text-title);

    a {
      color: var(--state-info);
    }
  }

  .detail-wrap {
    padding: var(--space-6);

    h1 {
      font-weight: normal;
      padding: 0;
      margin: 0;
      margin-bottom: var(--space-1);
      font-size: var(--font-block);

      & + span {
        font-size: var(--font-small);
        color: var(--text-caption);
      }
    }
  }

  .comments-list {
    margin: var(--space-6) auto;
    width: 95%;
    border: var(--border-width) solid var(--line-strong);
    box-sizing: border-box;

    .replylist-last-more {
      text-align: center;
      height: var(--space-5);
      line-height: var(--space-5);
      cursor: pointer;

      &.nomore {
        color: var(--line-strong);
        cursor: default;
      }
    }

    .comment-item {
      display: flex;
      flex-direction: column;

      .reply-content {
        background: var(--surface-muted);

        .reply-editor {
          display: flex;
          flex-direction: column;
          margin-left: var(--space-6);
          margin-top: var(--space-6);

          .btn-group {
            display: flex;
            flex-direction: row-reverse;
            margin-top: var(--space-2);

            .el-button {
              margin-right: var(--space-4);
            }
          }

          .reply-editor-content {
            display: flex;
            flex-direction: row;

            .head-img {
              width: var(--space-5);
              height: var(--space-5);
              border-radius: 50%;
            }

            .textarea-content {
              width: 90%;
              margin-left: var(--space-4);
            }
          }
        }
      }

      .comment-article {
        display: flex;
        flex-direction: row;
        padding: var(--space-5) var(--space-5);
        width: 100%;
        min-height: calc(var(--space-6) * 4);
        border-bottom: var(--border-width) solid var(--line-strong);
        position: relative;

        .head-img {
          width: var(--avatar-lg);
          height: var(--avatar-lg);
          border-radius: 50%;
        }

        &.reply-list {
          border-bottom: none;
          padding: var(--space-2) var(--space-6);
          min-height: calc(var(--space-6) * 2);
          background: var(--surface-muted);
          box-sizing: border-box;

          .head-img {
            width: var(--space-5);
            height: var(--space-5);
          }
        }

        .comment-info {
          display: flex;
          flex-grow: 1;
          flex-direction: column;
          justify-content: space-between;
          height: var(--avatar-lg);
          margin-left: var(--space-4);

          .comment-info-first {
            width: 100%;
            display: flex;
            flex-direction: row;
            justify-content: space-between;

            .comment-info-title {
              color: var(--text-title);
            }

            .comment-info-date {
              font-size: var(--font-caption);
              color: var(--line-strong);
            }
          }

          .comment-info-second {
            font-size: var(--font-small);
            margin-top: var(--space-6);
            word-break: break-all;
          }
        }

        .comment-info-third {
          margin-top: var(--space-5);
          display: flex;

          .op-block {
            margin-left: var(--space-2);
            display: flex;
            align-items: center;
          }

          .admire,
          .reply {
            width: var(--space-3);
            height: var(--space-3);
            margin-left: var(--space-2);
          }
        }

        .comment-operate {
          position: absolute;
          right: var(--space-5);
          bottom: var(--space-5);

          a {
            color: var(--state-info);
            padding: 0 var(--space-2);
            font-size: var(--font-small);
          }
        }
      }
    }
  }
}
</style>
