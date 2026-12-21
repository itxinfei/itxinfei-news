<template>
  <div class="comment-container">
    <header><a @click="goBack">返回全部图文</a></header>
    <div class="detail-wrap">
      <h1>{{ artTitle }}</h1>
      <span>{{ artPubdate }}</span>
    </div>
    <div class="comments-list">
      <div v-for="(item, index) in commentList" :key="index" class="comment-item">
        <div class="comment-article">
          <img class="head-img" :src="item.aut_photo || defaultAvatar" alt="头像" />
          <div class="comment-info">
            <div class="comment-info-first">
              <span class="comment-info-title">{{ item.aut_name }}</span>
              <span class="comment-info-date">{{ item.pubdate }}</span>
            </div>
            <div class="comment-info-second">{{ item.content }}</div>
            <div class="comment-info-third">
              <div>
                <img class="admire" :src="admireIcon" alt="点赞" />
                <span class="admire-count">{{ item.like_count }}</span>
              </div>
              <div>
                <img class="reply" :src="replyIcon" alt="回复" />
                <span class="reply-count">{{ item.reply_count }}</span>
              </div>
            </div>
          </div>
          <div class="comment-operate" @click="commentOperate(item, $event)">
            <a data-type="top" href="javascript:void(0)">{{ item.is_top ? '取消推荐' : '推荐' }}</a>
            <a data-type="reply" href="javascript:void(0)">回复</a>
            <a data-type="admire" href="javascript:void(0)">{{ item.is_liking ? '取消点赞' : '点赞' }}</a>
          </div>
        </div>
        <div v-if="item.showReply" class="reply-content">
          <div class="replt-editor">
            <div class="replt-editor-content">
              <img class="head-img" :src="defaultAvatar" alt="头像" />
              <el-input v-model="replyContent" type="textarea" :rows="3" class="textareaContent" placeholder="请输入内容" />
            </div>
            <div class="btn-group">
              <el-button size="small" @click="cancelReply(item)">取消</el-button>
              <el-button size="small" type="primary" @click="okReply(item)">回复</el-button>
            </div>
          </div>
          <div v-for="(reply, rindex) in item.replyList" :key="rindex" class="comment-article replylist">
            <img class="head-img" :src="reply.aut_photo || defaultAvatar" alt="头像" />
            <div class="comment-info">
              <div class="comment-info-first">
                <span class="comment-info-title">{{ reply.aut_name }}</span>
                <span class="comment-info-date">{{ reply.pubdate }}</span>
              </div>
              <div class="comment-info-second">{{ reply.content }}</div>
            </div>
          </div>
          <div :class="['replylist-last-more', item.last_id !== item.end_id ? '' : 'nomore']" @click="loadMoreReply(item)">
            {{ item.last_id !== item.end_id ? '加载更多' : '没有了' }}
          </div>
        </div>
      </div>
      <div :class="['replylist-last-more', showLoadMore ? '' : 'nomore']" @click="loadMoreComments">
        {{ showLoadMore ? '加载更多' : '没有了' }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：评论详情，推荐/回复/点赞评论
 */
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getCommentList, admireComment, cancleAdmire, changeTop, addComments } from '@/api/comments'
import defaultAvatar from '@/assets/avatar.jpg'
import admireIcon from '@/assets/admire.png'
import replyIcon from '@/assets/reply.png'

interface ReplyItem {
  aut_name?: string
  pubdate?: string
  content?: string
  aut_photo?: string
}

interface CommentItem {
  com_id?: string | number
  aut_name?: string
  pubdate?: string
  content?: string
  aut_photo?: string
  like_count?: number
  reply_count?: number
  is_top?: boolean
  is_liking?: boolean
  showReply?: boolean
  replyList?: ReplyItem[]
  last_id?: string | number
  end_id?: string | number
}

const route = useRoute()
const router = useRouter()

const replyContent = ref<string | null>(null)
const artTitle = ref<string | null>(null)
const artPubdate = ref<string | null>(null)
const commentList = ref<CommentItem[]>([])
const endId = ref<string | number | null>(null)
const lastId = ref<string | number | null>(null)

const showLoadMore = computed(() => endId.value !== lastId.value)

async function loadComments(params: Record<string, unknown>): Promise<void> {
  const result = await getCommentList(params)
  const data = result as unknown as Record<string, unknown>
  artTitle.value = (data.art_title as string) || null
  artPubdate.value = (data.art_pubdate as string) || null
  lastId.value = (data.last_id as string | number) ?? null
  endId.value = (data.end_id as string | number) ?? null
  const results = (data.results as CommentItem[]) || []
  commentList.value = params.offset ? [...commentList.value, ...results] : results
}

function cancelReply(item: CommentItem): void {
  item.showReply = false
}

async function okReply(item: CommentItem): Promise<void> {
  if (!replyContent.value) {
    ElMessage({ type: 'warning', message: '回复内容不能为空' })
    return
  }
  const articleId = route.query.articleId as string
  await addComments({ target: item.com_id, content: replyContent.value, art_id: articleId })
  replyContent.value = null
  item.reply_count = (item.reply_count || 0) + 1
  const newComments = await getCommentList({ type: 'c', source: item.com_id })
  const data = newComments as unknown as Record<string, unknown>
  item.last_id = (data.last_id as string | number) ?? item.last_id
  item.end_id = (data.end_id as string | number) ?? item.end_id
  item.replyList = (data.results as ReplyItem[]) || []
}

async function commentOperate(item: CommentItem, event: MouseEvent): Promise<void> {
  const target = event.currentTarget as HTMLElement
  const operatetype = target.dataset.type
  const articleId = route.query.articleId as string
  if (operatetype === 'top') {
    await changeTop(item.com_id as string | number, !item.is_top)
    ElMessage({ message: '操作成功', type: 'success' })
    loadComments({ source: articleId, type: 'a' })
  } else if (operatetype === 'reply') {
    commentList.value.forEach((it) => {
      if (it.showReply) it.showReply = false
    })
    item.showReply = true
    replyContent.value = null
    if (item.reply_count && (!item.replyList || !item.replyList.length)) {
      const result = await getCommentList({ type: 'c', source: item.com_id })
      const data = result as unknown as Record<string, unknown>
      item.last_id = (data.last_id as string | number) ?? item.last_id
      item.end_id = (data.end_id as string | number) ?? item.end_id
      const replyList = (data.results as ReplyItem[]) || []
      item.replyList = item.replyList ? [...item.replyList, ...replyList] : replyList
    }
  } else if (operatetype === 'admire') {
    if (item.is_liking) {
      await cancleAdmire(item.com_id as string | number)
    } else {
      await admireComment({ target: item.com_id })
    }
    ElMessage({ message: '操作成功', type: 'success' })
    loadComments({ source: articleId, type: 'a' })
  }
}

async function loadMoreComments(): Promise<void> {
  if (showLoadMore.value) {
    const articleId = route.query.articleId as string
    loadComments({ source: articleId, type: 'a', offset: lastId.value })
  }
}

async function loadMoreReply(item: CommentItem): Promise<void> {
  if (item.last_id !== item.end_id) {
    const newComments = await getCommentList({ type: 'c', source: item.com_id, offset: item.last_id })
    const data = newComments as unknown as Record<string, unknown>
    item.last_id = (data.last_id as string | number) ?? item.last_id
    item.end_id = (data.end_id as string | number) ?? item.end_id
    const replyList = (data.results as ReplyItem[]) || []
    item.replyList = [...(item.replyList || []), ...replyList]
  }
}

function goBack(): void {
  router.replace({ path: '/comment/list' })
}

onMounted(() => {
  const articleId = route.query.articleId as string
  if (!articleId) {
    router.replace({ path: '/comment/list' })
    return
  }
  loadComments({ source: articleId, type: 'a' })
})
</script>

<style lang="scss" scoped>
.comment-container {
  background-color: var(--surface-card);
  text-align: left;
  border: 1px solid var(--line);

  header {
    border-bottom: 1px dashed var(--line-strong);
    margin: 0 var(--space-1);
    padding: 0 var(--space-2);
    font-size: var(--font-base);
    height: 55px;
    line-height: 55px;
    color: var(--text-title);

    a {
      color: var(--brand);
      cursor: pointer;
    }
  }

  .detail-wrap {
    padding: var(--space-6);

    h1 {
      font-weight: normal;
      padding: 0;
      margin: 0;
      margin-bottom: var(--space-1);

      & + span {
        font-size: var(--font-base);
        color: var(--text-caption);
      }
    }
  }

  .comments-list {
    margin: var(--space-6) auto;
    width: 95%;
    border: 1px solid var(--line-strong);

    .replylist-last-more {
      text-align: center;
      height: 40px;
      line-height: 40px;
      cursor: pointer;

      &.nomore {
        color: var(--line-strong);
      }
    }

    .comment-item {
      display: flex;
      flex-direction: column;

      .reply-content {
        background: var(--surface-hover);

        .replt-editor {
          display: flex;
          flex-direction: column;
          margin-left: var(--space-8);
          margin-top: var(--space-8);

          .btn-group {
            display: flex;
            flex-direction: row-reverse;
            margin-top: var(--space-2);

            .el-button {
              margin-right: var(--space-4);
            }
          }

          .replt-editor-content {
            display: flex;
            flex-direction: row;

            .head-img {
              width: 40px;
              height: 40px;
              border-radius: 50%;
            }

            .textareaContent {
              width: 90%;
              margin-left: var(--space-4);
            }
          }
        }
      }

      .comment-article {
        display: flex;
        flex-direction: row;
        padding: var(--space-4) var(--space-4);
        width: 100%;
        min-height: 150px;
        border-bottom: 1px solid var(--line-strong);
        position: relative;

        .head-img {
          width: 50px;
          height: 50px;
          border-radius: 50%;
        }

        &.replylist {
          border-bottom: none;
          padding: var(--space-2) var(--space-8);
          min-height: 80px;
          background: var(--surface-hover);
          box-sizing: border-box;

          .head-img {
            width: 40px;
            height: 40px;
          }
        }

        .comment-info {
          display: flex;
          flex-grow: 1;
          flex-direction: column;
          justify-content: space-between;
          height: 50px;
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
              font-size: var(--font-xs);
              color: var(--line-strong);
            }
          }

          .comment-info-second {
            font-size: var(--font-sm);
            margin-top: var(--space-8);
          }
        }

        .comment-info-third {
          margin-top: var(--space-4);
          display: flex;

          .admire,
          .reply {
            width: 15px;
            height: 15px;
            margin-left: var(--space-2);
          }
        }

        .comment-operate {
          position: absolute;
          right: var(--space-8);
          bottom: var(--space-4);

          a {
            color: var(--brand);
            padding: 0 var(--space-2);
            font-size: var(--font-sm);
          }
        }
      }
    }
  }
}
</style>
